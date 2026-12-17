
import type { ModelPricing } from "./types";
import { calculateBaselineCost } from "./calculate";
import { calculateCombinedCost } from "./optimize";
import {
  recommendModels,
  type ModelCandidate,
  type RecommendationWorkload,
} from "./recommend";

export type ComparisonRecommendation = {
  provider: string;
  modelId: string;
  modelName: string;
  qualityTier: "budget" | "balanced" | "frontier";
  monthlyCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  reason: string[];
  costLabel: "Cheaper" | "Same cost" | "More expensive";
};

export type ModelComparison = {
  currentModel: string;
  currentMonthlyCost: number;
  currentOptimizedCost: number;
  currentMeterlineCost: number;
  recommendations: ComparisonRecommendation[];
};

export function compareModels(
  workload: RecommendationWorkload,
  currentPricing: ModelPricing,
  candidates: ModelCandidate[]
): ModelComparison {
  // Original cost without optimization.
  const currentMonthlyCost = calculateBaselineCost(
    workload,
    currentPricing
  );

  // Calculate optimization and Meterline scenarios separately.
  const currentCostResult = calculateCombinedCost(
    workload,
    currentPricing
  );

  const currentOptimizedCost = currentCostResult.optimizedCost;
  const currentMeterlineCost = currentCostResult.meterlineCost;

  // Compare alternative models against the optimized current model.
  const recommendations = recommendModels(
    workload,
    candidates,
    currentPricing
  ).map((candidate) => {
    const monthlySavings = Number(
      (currentOptimizedCost - candidate.monthlyCost).toFixed(6)
    );

    const savingsPercentage =
      currentOptimizedCost > 0
        ? Number(
            ((monthlySavings / currentOptimizedCost) * 100).toFixed(2)
          )
        : 0;

    return {
      provider: candidate.provider,
      modelId: candidate.modelId,
      modelName: candidate.modelName,
      qualityTier: candidate.qualityTier,
      monthlyCost: candidate.monthlyCost,
      monthlySavings,
      savingsPercentage,
      reason: candidate.reason,
      costLabel: candidate.costLabel,
    };
  });

  return {
    currentModel: currentPricing.modelName,
    currentMonthlyCost,
    currentOptimizedCost,
    currentMeterlineCost,
    recommendations,
  };
}
