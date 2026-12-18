
import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RateLimitOptions = {
  limit: number;
  windowSeconds: number;
  route: string;
};

export async function enforceRateLimit(
  request: NextRequest,
  options: RateLimitOptions
) {
  const secret = process.env.RATE_LIMIT_SECRET;

  if (!secret) {
    console.error("RATE_LIMIT_SECRET is not configured.");
    return NextResponse.json(
      { error: "Server security configuration error." },
      { status: 500 }
    );
  }

  // Prefer the platform-provided client IP header.
  // Fall back to the last forwarded address.
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    request.headers.get("x-real-ip") ||
    forwarded?.split(",").map((value) => value.trim()).filter(Boolean).at(-1) ||
    "unknown";

  const keyHash = createHash("sha256")
    .update(`${secret}:${options.route}:${ip}`)
    .digest("hex");

  try {
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase.rpc("consume_rate_limit", {
      p_key_hash: keyHash,
      p_limit: options.limit,
      p_window_seconds: options.windowSeconds,
    });

    if (error) {
      console.error("Rate limit check failed:", error.message);

      // Fail closed: don't accept requests if the limiter is unavailable.
      return NextResponse.json(
        { error: "Request temporarily unavailable. Please try again." },
        { status: 503 }
      );
    }

    if (data !== true) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(options.windowSeconds) },
        }
      );
    }

    return null;
  } catch (error) {
    console.error("Rate limiter error:", error);

    return NextResponse.json(
      { error: "Request temporarily unavailable. Please try again." },
      { status: 503 }
    );
  }
}
