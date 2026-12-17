
import type { ModelPricing } from "./types";
import {
  calculateCombinedCost,
  type OptimizableWorkload,
} from "./optimize";

export type QualityTier = "budget" | "balanced" | "frontier";

export type ModelCandidate = {
  pricing: ModelPricing;
  qualityTier: QualityTier;
  supportedTaskTypes: string[];
};

export type RecommendationWorkload = OptimizableWorkload & {
  taskType: string;
  quality: "Must stay frontier" | "Good enough is fine" | "Cheapest that works";
};

export type ModelRecommendation = {
  provider: string;
  modelId: string;
  modelName: string;
  qualityTier: QualityTier;
  monthlyCost: number;
  meterlineCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  reason: string[];
  costLabel: "Cheaper" | "Same cost" | "More expensive";
};

const tierRank: Record<QualityTier, number> = {
  budget: 1,
  balanced: 2,
  frontier: 3,
};

const minimumTier: Record<RecommendationWorkload["quality"], number> = {
  "Must stay frontier": tierRank.frontier,
  "Good enough is fine": tierRank.balanced,
  "Cheapest that works": tierRank.budget,
};

const qualityDescriptions: Record<QualityTier, string> = {
  budget: "Budget-tier model",
  balanced: "Balanced-tier model",
  frontier: "Frontier-tier model",
};

export function recommendModels(
  workload: RecommendationWorkload,
  candidates: ModelCandidate[],
  currentPricing?: ModelPricing
): ModelRecommendation[] {
  const currentCost = currentPricing
    ? calculateCombinedCost(workload, currentPricing).optimizedCost
    : null;

  const eligibleCandidates = candidates.filter((candidate) => {
    const meetsQualityRequirement =
      tierRank[candidate.qualityTier] >= minimumTier[workload.quality];

    const supportsTask =
      candidate.supportedTaskTypes.includes(workload.taskType);

    return (
      meetsQualityRequirement &&
      supportsTask &&
      candidate.pricing.modelId !== currentPricing?.modelId
    );
  });

  return eligibleCandidates
    .map((candidate) => {
      const result = calculateCombinedCost(workload, candidate.pricing);

      const monthlySavings =
        currentCost !== null
          ? Number((currentCost - result.optimizedCost).toFixed(6))
          : 0;

      const savingsPercentage =
        currentCost !== null && currentCost > 0
          ? Number(((monthlySavings / currentCost) * 100).toFixed(2))
          : 0;

const costLabel: ModelRecommendation["costLabel"] =
  currentCost === null
    ? "Same cost"
    : monthlySavings > 0.000001
      ? "Cheaper"
      : monthlySavings < -0.000001
        ? "More expensive"
        : "Same cost";

      const reason = [
        qualityDescriptions[candidate.qualityTier],
        `Supports ${workload.taskType.toLowerCase()} workloads`,
        currentCost === null
          ? "Eligible based on the selected quality and task requirements"
          : costLabel === "Cheaper"
            ? `Estimated ${savingsPercentage}% lower cost than your current optimized model`
            : costLabel === "More expensive"
              ? "Costs more than your current optimized model"
              : "Estimated to cost approximately the same as your current optimized model",
      ];

      return {
        provider: candidate.pricing.provider,
        modelId: candidate.pricing.modelId,
        modelName: candidate.pricing.modelName,
        qualityTier: candidate.qualityTier,
        monthlyCost: result.optimizedCost,
        meterlineCost: result.meterlineCost,
        monthlySavings,
        savingsPercentage,
        reason,
        costLabel,
      };
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost);
}
