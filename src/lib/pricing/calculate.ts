import type { ModelPricing } from "./types";

export type WorkloadInput = {
  id: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
};

export function calculateBaselineCost(
  workload: WorkloadInput,
  pricing: ModelPricing
): number {
  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  return Number((inputCost + outputCost).toFixed(6));
}
export function calculateCostWithCaching(
  workload: WorkloadInput & { repeatedPrefixShare: number },
  pricing: ModelPricing
): number {
  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const cachedShare = workload.repeatedPrefixShare / 100;

  // Only apply a caching discount when the provider
  // has a verified cached-input price.
  const cachedInputTokens = totalInputTokens * cachedShare;
  const regularInputTokens = totalInputTokens - cachedInputTokens;

  const cachedInputPrice =
    pricing.cachedInputPricePerMillion ??
    pricing.inputPricePerMillion;

  const regularInputCost =
    (regularInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const cachedInputCost =
    (cachedInputTokens / 1_000_000) *
    cachedInputPrice;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  return Number(
    (regularInputCost + cachedInputCost + outputCost).toFixed(6)
  );
}
export function calculateCostWithBatch(
  workload: WorkloadInput & { batchEligibleShare: number },
  pricing: ModelPricing
): number {
  const batchShare = workload.batchEligibleShare / 100;

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const batchInputTokens = totalInputTokens * batchShare;
  const regularInputTokens = totalInputTokens - batchInputTokens;

  const batchOutputTokens = totalOutputTokens * batchShare;
  const regularOutputTokens = totalOutputTokens - batchOutputTokens;

  // If batch pricing is unavailable, use regular pricing.
  const batchInputPrice =
    pricing.batchInputPricePerMillion ??
    pricing.inputPricePerMillion;

  const batchOutputPrice =
    pricing.batchOutputPricePerMillion ??
    pricing.outputPricePerMillion;

  const regularInputCost =
    (regularInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const batchInputCost =
    (batchInputTokens / 1_000_000) *
    batchInputPrice;

  const regularOutputCost =
    (regularOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  const batchOutputCost =
    (batchOutputTokens / 1_000_000) *
    batchOutputPrice;

  return Number(
    (
      regularInputCost +
      batchInputCost +
      regularOutputCost +
      batchOutputCost
    ).toFixed(6)
  );
}