
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RouteContext = {
  params: Promise<{ shareId: string }>;
};

const reportSchema = z.object({
  generatedAt: z.string().optional(),
  summary: z.object({
    totalCurrentMonthlyCost: z.number(),
    totalOptimizedMonthlyCost: z.number(),
    totalMonthlySavings: z.number(),
    totalAnnualSavings: z.number(),
    totalSavingsPercentage: z.number(),
    totalCurrentOptimizedMonthlyCost: z.number().optional(),
    totalOptimizationSavings: z.number().optional(),
    totalModelSwitchingSavings: z.number().optional(),
    totalMeterlineMonthlyCost: z.number().optional(),
    totalMeterlineMonthlySavings: z.number(),
    totalMeterlineAnnualSavings: z.number(),
  }),
  comparisons: z.array(
    z.object({
      workloadId: z.string(),
      currentOptimizedCost: z.number(),
      comparison: z.object({
        currentModel: z.string(),
        currentMonthlyCost: z.number(),
        currentOptimizedCost: z.number(),
        currentMeterlineCost: z.number().optional(),
        recommendations: z.array(
          z.object({
            provider: z.string(),
            modelId: z.string(),
            modelName: z.string(),
            qualityTier: z.string(),
            monthlyCost: z.number(),
            monthlySavings: z.number(),
            savingsPercentage: z.number(),
            reason: z.array(z.string()),
          })
        ),
      }),
    })
  ),
});

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { shareId } = await params;

    if (!/^[a-f0-9]{24}$/.test(shareId)) {
      return NextResponse.json(
        { error: "Invalid report ID." },
        { status: 400 }
      );
    }

    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("audit_reports")
      .select("report_data, created_at")
      .eq("share_id", shareId)
      .maybeSingle();

    if (error) {
      console.error("Report retrieval failed:", error.message);
      return NextResponse.json(
        { error: "Could not retrieve report." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    const parsed = reportSchema.safeParse(data.report_data);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Stored report has an invalid format." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      report: parsed.data,
      createdAt: data.created_at,
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
