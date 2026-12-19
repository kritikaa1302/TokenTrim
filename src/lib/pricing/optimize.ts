
import type { ModelPricing } from "./types";
import { calculateBaselineCost } from "./calculate";
import { applyMeterlineDiscount } from "./meterline";

export type OptimizableWorkload = {
  id: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
};

export type CombinedCostResult = {
  baselineCost: number;
  optimizedCost: number;
  meterlineCost: number;
  savings: number;
  savingsPercentage: number;
};

export function calculateCombinedCost(
  workload: OptimizableWorkload,
  pricing: ModelPricing
): CombinedCostResult {
  // Validate workload quantities.
  const quantities = [
    workload.requestsPerMonth,
    workload.inputTokens,
    workload.outputTokens,
  ];

  if (
    quantities.some(
      (value) => !Number.isFinite(value) || value < 0
    )
  ) {
    throw new Error("Workload quantities must be finite and non-negative.");
  }

  // Validate optimization percentages.
  const percentages = [
    workload.repeatedPrefixShare,
    workload.batchEligibleShare,
  ];

  if (
    percentages.some(
      (value) => !Number.isFinite(value) || value < 0 || value > 100
    )
  ) {
    throw new Error("Optimization percentages must be between 0 and 100.");
  }

  const baselineCost = calculateBaselineCost(workload, pricing);

  // Respect explicit provider capability flags.
  // Fall back to the presence of discounted prices for older catalogue entries.
  const supportsCaching =
    pricing.supportsPromptCaching ??
    pricing.cachedInputPricePerMillion !== undefined;

  const supportsBatch =
    pricing.supportsBatch ??
    (
      pricing.batchInputPricePerMillion !== undefined ||
      pricing.batchOutputPricePerMillion !== undefined
    );

  // Unsupported optimization features are not applied.
  const batchShare = supportsBatch
    ? workload.batchEligibleShare / 100
    : 0;

  const cacheShare = supportsCaching
    ? workload.repeatedPrefixShare / 100
    : 0;

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  // Allocate batch-eligible traffic first.
  const batchInputTokens = totalInputTokens * batchShare;
  const regularInputTokens = totalInputTokens - batchInputTokens;

  const batchOutputTokens = totalOutputTokens * batchShare;
  const regularOutputTokens = totalOutputTokens - batchOutputTokens;

  // Apply caching only to non-batch input tokens.
  // This prevents stacking batch and caching discounts.
  const cachedInputTokens = regularInputTokens * cacheShare;
  const uncachedInputTokens = regularInputTokens - cachedInputTokens;

  const uncachedInputCost =
    (uncachedInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const cachedInputCost =
    (cachedInputTokens / 1_000_000) *
    (pricing.cachedInputPricePerMillion ??
      pricing.inputPricePerMillion);

  const batchInputCost =
    (batchInputTokens / 1_000_000) *
    (pricing.batchInputPricePerMillion ??
      pricing.inputPricePerMillion);

  const regularOutputCost =
    (regularOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  const batchOutputCost =
    (batchOutputTokens / 1_000_000) *
    (pricing.batchOutputPricePerMillion ??
      pricing.outputPricePerMillion);

  const optimizedCost = Number(
    (
      uncachedInputCost +
      cachedInputCost +
      batchInputCost +
      regularOutputCost +
      batchOutputCost
    ).toFixed(6)
  );

  // Meterline remains a separate pricing alternative.
  const meterlineCost = applyMeterlineDiscount(baselineCost);

  const savings = Number(
    (baselineCost - optimizedCost).toFixed(6)
  );

  const savingsPercentage =
    baselineCost > 0
      ? Number(((savings / baselineCost) * 100).toFixed(2))
      : 0;

  return {
    baselineCost,
    optimizedCost,
    meterlineCost,
    savings,
    savingsPercentage,
  };
}
