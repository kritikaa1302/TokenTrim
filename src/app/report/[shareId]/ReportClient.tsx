
"use client";

import { useEffect, useState } from "react";

type ReportClientProps = {
  shareId: string;
};

type Recommendation = {
  provider: string;
  modelId: string;
  modelName: string;
  qualityTier: string;
  monthlyCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  reason: string[];
};

type ReportData = {
  generatedAt?: string;
  summary: {
    totalCurrentMonthlyCost: number;
    totalOptimizedMonthlyCost: number;
    totalMonthlySavings: number;
    totalAnnualSavings: number;
    totalSavingsPercentage: number;
    totalMeterlineMonthlySavings: number;
    totalMeterlineAnnualSavings: number;
  };
  comparisons: {
    workloadId: string;
    currentOptimizedCost: number;
    comparison: {
      currentModel: string;
      currentMonthlyCost: number;
      currentOptimizedCost: number;
      currentMeterlineCost: number;
      recommendations: Recommendation[];
    };
  }[];
};

export default function ReportClient({
  shareId,
}: ReportClientProps) {
  const [report, setReport] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadReport() {
      try {
        const response = await fetch(`/api/reports/${shareId}`, {
          cache: "no-store",
        });

        const responseText = await response.text();

        let data: {
          report?: ReportData;
          error?: string;
        };

        try {
          data = responseText ? JSON.parse(responseText) : {};
        } catch {
          throw new Error(
            `Report API returned invalid JSON (HTTP ${response.status}).`
          );
        }

        if (!response.ok) {
          throw new Error(
            data.error || `Could not load report (${response.status}).`
          );
        }

        if (!data.report) {
          throw new Error("Report data is missing.");
        }

        if (!cancelled) {
          setReport(data.report);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

if (shareId) {
  loadReport();
}

    return () => {
      cancelled = true;
    };
  }, [shareId]);

  const money = (value: number) =>
    `$${Number(value || 0).toFixed(2)}`;

  if (loading) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50">
        <p className="text-slate-600">
          Loading your TokenTrim report...
        </p>
      </main>
    );
  }

  if (error || !report || !report.summary) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50 p-6">
        <div className="rounded-xl border bg-white p-8 text-center">
          <h1 className="text-2xl font-bold">Report unavailable</h1>
          <p className="mt-3 text-slate-500">
            {error || "Report data is missing."}
          </p>
        </div>
      </main>
    );
  }

  const summary = report.summary;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="font-bold tracking-wider text-blue-600">
            TOKENTRIM
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-950">
            AI Cost Optimization Report
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Report reference: {shareId}
          </p>

          {report.generatedAt && (
            <p className="mt-1 text-sm text-slate-500">
              Generated:{" "}
              {new Date(report.generatedAt).toLocaleString()}
            </p>
          )}
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Current monthly cost",
              value: summary.totalCurrentMonthlyCost,
            },
            {
              label: "Optimized monthly cost",
              value: summary.totalOptimizedMonthlyCost,
            },
            {
              label: "Monthly savings",
              value: summary.totalMonthlySavings,
            },
            {
              label: "Annual savings",
              value: summary.totalAnnualSavings,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border bg-white p-5"
            >
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-3 text-2xl font-bold text-slate-900">
                {money(item.value)}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-xl border bg-white p-6">
          <h2 className="text-xl font-semibold">
            Overall optimization savings
          </h2>

          <p className="mt-3 text-4xl font-bold text-green-700">
            {Number(summary.totalSavingsPercentage || 0).toFixed(2)}%
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Estimated savings compared with current monthly spending.
          </p>

          <div className="mt-5 border-t pt-4">
            <p className="font-medium">Meterline scenario</p>

            <p className="mt-2 text-sm text-slate-600">
              Monthly savings:{" "}
              <strong>
                {money(summary.totalMeterlineMonthlySavings)}
              </strong>
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Annual savings:{" "}
              <strong>
                {money(summary.totalMeterlineAnnualSavings)}
              </strong>
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Illustrative 20% committed-capacity discount scenario.
            </p>
          </div>
        </section>

        <section className="mt-8 space-y-5">
          <h2 className="text-xl font-bold text-slate-900">
            Workload comparisons
          </h2>

          {report.comparisons?.map((item, index) => {
            const comparison = item.comparison;
            const recommendations = comparison.recommendations || [];

            return (
              <article
                key={item.workloadId || index}
                className="rounded-xl border bg-white p-6"
              >
                <h3 className="text-lg font-semibold">
                  Workload {index + 1}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <p>
                    Current model:{" "}
                    <strong className="text-slate-900">
                      {comparison.currentModel}
                    </strong>
                  </p>

                  <p>
                    Current monthly cost:{" "}
                    <strong>
                      {money(comparison.currentMonthlyCost)}
                    </strong>
                  </p>

                  <p>
                    Current optimized cost:{" "}
                    <strong>
                      {money(item.currentOptimizedCost)}
                    </strong>
                  </p>
                </div>

                <h4 className="mt-6 font-semibold">
                  Top recommended alternatives
                </h4>

                {recommendations.length > 0 ? (
                  <div className="mt-3 space-y-3">
                    {recommendations.slice(0, 3).map((model) => (
                      <div
                        key={model.modelId}
                        className="rounded-lg bg-slate-50 p-4"
                      >
                        <div className="flex flex-wrap justify-between gap-2">
                          <div>
                            <p className="font-semibold">
                              {model.modelName}
                            </p>

                            <p className="text-sm text-slate-500">
                              {model.provider} · {model.qualityTier}
                            </p>
                          </div>

                          <p className="font-bold text-slate-900">
                            {money(model.monthlyCost)}/month
                          </p>
                        </div>

                        <p className="mt-2 text-sm font-medium text-green-700">
                          Estimated savings: {money(model.monthlySavings)}
                          {" "}(
                          {Number(model.savingsPercentage || 0).toFixed(2)}%)
                        </p>

                        <ul className="mt-3 space-y-1 text-xs text-slate-600">
                          {model.reason?.map((reason, i) => (
                            <li key={i}>• {reason}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">
                    No eligible alternatives found.
                  </p>
                )}
              </article>
            );
          })}
        </section>

        <footer className="mt-10 border-t pt-6 text-center text-xs text-slate-400">
          Generated with TokenTrim · Estimates depend on configured
          pricing assumptions.
        </footer>
      </div>
    </main>
  );
}
