
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/lib/security/rate-limit";

const reportSchema = z.object({
  generatedAt: z.string().datetime(),
  summary: z.record(z.string(), z.unknown()),
  comparisons: z.array(
    z.object({
      comparison: z.record(z.string(), z.unknown()),
      currentOptimizedCost: z.number().finite(),
      workloadId: z.string().max(100),
    }).strict()
  ).max(50),
}).strict();

export async function POST(request: NextRequest) {
  const rateLimitResponse = await enforceRateLimit(request, {
    limit: 10,
    windowSeconds: 60 * 60,
    route: "reports",
  });

  if (rateLimitResponse) return rateLimitResponse;

  try {
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 50_000) {
      return NextResponse.json(
        { error: "Report is too large." },
        { status: 413 }
      );
    }

    const body = await request.json();
    const parsed = reportSchema.safeParse(body.reportData);

    if (!parsed.success) {
      console.error("Report validation failed:", parsed.error.flatten());

      return NextResponse.json(
        { error: "Invalid report data." },
        { status: 400 }
      );
    }

    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("audit_reports")
      .insert({ report_data: parsed.data })
      .select("share_id")
      .single();

    if (error) {
      console.error("Report save failed:", error.message);

      return NextResponse.json(
        { error: "Could not save report." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { shareId: data.share_id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Report creation failed:", error);

    return NextResponse.json(
      { error: "Invalid request or server error." },
      { status: 400 }
    );
  }
}
