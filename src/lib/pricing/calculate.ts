
import type { ModelPricing } from "./types";

export type WorkloadInput = {
  id: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
};

function validateWorkload(workload: WorkloadInput) {
  const values = [
    workload.requestsPerMonth,
    workload.inputTokens,
    workload.outputTokens,
  ];

  if (
    values.some(
      (value) => !Number.isFinite(value) || value < 0
    )
  ) {
    throw new Error(
      "Workload quantities must be finite and non-negative."
    );
  }
}

function validatePercentage(value: number) {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error("Percentage must be between 0 and 100.");
  }
}

export function calculateBaselineCost(
  workload: WorkloadInput,
  pricing: ModelPricing
): number {
  validateWorkload(workload);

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
  validateWorkload(workload);
  validatePercentage(workload.repeatedPrefixShare);

  const supportsCaching =
    pricing.supportsPromptCaching ??
    pricing.cachedInputPricePerMillion !== undefined;

  if (!supportsCaching || pricing.cachedInputPricePerMillion === undefined) {
    return calculateBaselineCost(workload, pricing);
  }

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const cachedShare = workload.repeatedPrefixShare / 100;

  const cachedInputTokens = totalInputTokens * cachedShare;
  const regularInputTokens = totalInputTokens - cachedInputTokens;

  const regularInputCost =
    (regularInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const cachedInputCost =
    (cachedInputTokens / 1_000_000) *
    pricing.cachedInputPricePerMillion;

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
  validateWorkload(workload);
  validatePercentage(workload.batchEligibleShare);

  const supportsBatch =
    pricing.supportsBatch ??
    (
      pricing.batchInputPricePerMillion !== undefined ||
      pricing.batchOutputPricePerMillion !== undefined
    );

  if (!supportsBatch) {
    return calculateBaselineCost(workload, pricing);
  }

  const batchShare = workload.batchEligibleShare / 100;

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const batchInputTokens = totalInputTokens * batchShare;
  const regularInputTokens = totalInputTokens - batchInputTokens;

  const batchOutputTokens = totalOutputTokens * batchShare;
  const regularOutputTokens = totalOutputTokens - batchOutputTokens;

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
