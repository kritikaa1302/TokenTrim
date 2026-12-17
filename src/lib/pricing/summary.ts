
import type { ModelComparison } from "./compare";

export type WorkloadSummary = {
  currentModel: string;
  currentMonthlyCost: number;
  currentOptimizedMonthlyCost: number;
  currentMeterlineCost: number;
  recommendedModel: string | null;
  optimizedMonthlyCost: number;
  optimizationSavings: number;
  modelSwitchingSavings: number;
  monthlySavings: number;
  savingsPercentage: number;
};

export type PricingSummary = {
  totalCurrentMonthlyCost: number;
  totalCurrentOptimizedMonthlyCost: number;
  totalOptimizedMonthlyCost: number;
  totalMeterlineMonthlyCost: number;
  totalOptimizationSavings: number;
  totalModelSwitchingSavings: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  totalSavingsPercentage: number;
  totalMeterlineMonthlySavings: number;
  totalMeterlineAnnualSavings: number;
  workloadSummaries: WorkloadSummary[];
};

export function summarizeWorkloads(
  comparisons: ModelComparison[]
): PricingSummary {
  const workloadSummaries = comparisons.map((comparison) => {
    const bestRecommendation = comparison.recommendations[0];

    const currentOptimizedMonthlyCost =
      comparison.currentOptimizedCost ??
      comparison.currentMonthlyCost;

    const currentMeterlineCost =
      comparison.currentMeterlineCost ??
      comparison.currentMonthlyCost;

    const optimizedMonthlyCost =
      bestRecommendation?.monthlyCost ??
      currentOptimizedMonthlyCost;

    const optimizationSavings =
      comparison.currentMonthlyCost -
      currentOptimizedMonthlyCost;

    const modelSwitchingSavings =
      currentOptimizedMonthlyCost -
      optimizedMonthlyCost;

    const monthlySavings =
      comparison.currentMonthlyCost -
      optimizedMonthlyCost;

    const savingsPercentage =
      comparison.currentMonthlyCost > 0
        ? (monthlySavings / comparison.currentMonthlyCost) * 100
        : 0;

    return {
      currentModel: comparison.currentModel,
      currentMonthlyCost: comparison.currentMonthlyCost,
      currentOptimizedMonthlyCost: Number(
        currentOptimizedMonthlyCost.toFixed(6)
      ),
      currentMeterlineCost: Number(
        currentMeterlineCost.toFixed(6)
      ),
      recommendedModel: bestRecommendation?.modelName ?? null,
      optimizedMonthlyCost: Number(
        optimizedMonthlyCost.toFixed(6)
      ),
      optimizationSavings: Number(
        optimizationSavings.toFixed(6)
      ),
      modelSwitchingSavings: Number(
        modelSwitchingSavings.toFixed(6)
      ),
      monthlySavings: Number(monthlySavings.toFixed(6)),
      savingsPercentage: Number(savingsPercentage.toFixed(2)),
    };
  });

  const totalCurrentMonthlyCost = workloadSummaries.reduce(
    (total, item) => total + item.currentMonthlyCost,
    0
  );

  const totalCurrentOptimizedMonthlyCost =
    workloadSummaries.reduce(
      (total, item) => total + item.currentOptimizedMonthlyCost,
      0
    );

  const totalOptimizedMonthlyCost = workloadSummaries.reduce(
    (total, item) => total + item.optimizedMonthlyCost,
    0
  );

  const totalMeterlineMonthlyCost = workloadSummaries.reduce(
    (total, item) => total + item.currentMeterlineCost,
    0
  );

  const totalOptimizationSavings =
    totalCurrentMonthlyCost - totalCurrentOptimizedMonthlyCost;

  const totalModelSwitchingSavings =
    totalCurrentOptimizedMonthlyCost - totalOptimizedMonthlyCost;

  const totalMonthlySavings =
    totalCurrentMonthlyCost - totalOptimizedMonthlyCost;

  const totalSavingsPercentage =
    totalCurrentMonthlyCost > 0
      ? (totalMonthlySavings / totalCurrentMonthlyCost) * 100
      : 0;

  const totalMeterlineMonthlySavings =
    totalCurrentMonthlyCost - totalMeterlineMonthlyCost;

  return {
    totalCurrentMonthlyCost: Number(
      totalCurrentMonthlyCost.toFixed(6)
    ),
    totalCurrentOptimizedMonthlyCost: Number(
      totalCurrentOptimizedMonthlyCost.toFixed(6)
    ),
    totalOptimizedMonthlyCost: Number(
      totalOptimizedMonthlyCost.toFixed(6)
    ),
    totalMeterlineMonthlyCost: Number(
      totalMeterlineMonthlyCost.toFixed(6)
    ),
    totalOptimizationSavings: Number(
      totalOptimizationSavings.toFixed(6)
    ),
    totalModelSwitchingSavings: Number(
      totalModelSwitchingSavings.toFixed(6)
    ),
    totalMonthlySavings: Number(totalMonthlySavings.toFixed(6)),
    totalAnnualSavings: Number(
      (totalMonthlySavings * 12).toFixed(2)
    ),
    totalSavingsPercentage: Number(
      totalSavingsPercentage.toFixed(2)
    ),
    totalMeterlineMonthlySavings: Number(
      totalMeterlineMonthlySavings.toFixed(6)
    ),
    totalMeterlineAnnualSavings: Number(
      (totalMeterlineMonthlySavings * 12).toFixed(2)
    ),
    workloadSummaries,
  };
}
