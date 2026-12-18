
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { enforceRateLimit } from "@/lib/security/rate-limit";
const reportSchema = z.object({
  reportData: z.record(z.string(), z.unknown()),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = reportSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid report data." },
        { status: 400 }
      );
    }
const rateLimitResponse = await enforceRateLimit(request, {
  limit: 10,
  windowSeconds: 60 * 60,
  route: "reports",
});

if (rateLimitResponse) return rateLimitResponse;
    const reportData = parsed.data.reportData;

    if (JSON.stringify(reportData).length > 50_000) {
      return NextResponse.json(
        { error: "Report is too large." },
        { status: 413 }
      );
    }

    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("audit_reports")
      .insert({ report_data: reportData })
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
  } catch {
    return NextResponse.json(
      { error: "Invalid request or server error." },
      { status: 400 }
    );
  }
}
