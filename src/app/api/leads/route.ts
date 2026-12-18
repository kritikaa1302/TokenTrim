
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/lib/security/rate-limit";
const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional().default(""),
  monthlyAiSpend: z.number().finite().nonnegative().max(100_000_000),
});

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 5_000) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413 }
      );
    }
const rateLimitResponse = await enforceRateLimit(request, {
  limit: 5,
  windowSeconds: 60 * 60,
  route: "leads",
});

if (rateLimitResponse) return rateLimitResponse;
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide valid lead details." },
        { status: 400 }
      );
    }

    const { name, email, company, monthlyAiSpend } = parsed.data;

    const supabase = createSupabaseServerClient();

    const { error } = await supabase
      .from("leads")
      .insert({
        name,
        email,
        company: company || null,
        monthly_ai_spend: monthlyAiSpend,
      });

    if (error) {
      console.error("Lead submission failed:", error.message);

      return NextResponse.json(
        { error: "Could not submit your details." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Your details were submitted successfully!" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}
