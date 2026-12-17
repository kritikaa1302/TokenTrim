import { describe, it, expect } from "vitest";
import {
  calculateBaselineCost,
  calculateCostWithCaching,
  calculateCostWithBatch,
} from "../../src/lib/pricing/calculate";
import type { ModelPricing } from "../../src/lib/pricing/types";

const pricing: ModelPricing = {
  provider: "TestProvider",
  modelId: "test-model",
  modelName: "Test Model",
  inputPricePerMillion: 1,
  outputPricePerMillion: 5,
  pricingSource: "Test fixture",
  lastVerified: "2026-12-17",
};

describe("calculateBaselineCost", () => {
  it("calculates monthly input and output costs correctly", () => {
    const workload = {
      id: "test-1",
      requestsPerMonth: 10_000,
      inputTokens: 1_000,
      outputTokens: 500,
    };

    expect(calculateBaselineCost(workload, pricing)).toBe(35);
  });

  it("returns zero when there are no requests", () => {
    const workload = {
      id: "test-2",
      requestsPerMonth: 0,
      inputTokens: 1_000,
      outputTokens: 500,
    };

    expect(calculateBaselineCost(workload, pricing)).toBe(0);
  });

  it("handles zero output tokens", () => {
    const workload = {
      id: "test-3",
      requestsPerMonth: 10_000,
      inputTokens: 1_000,
      outputTokens: 0,
    };

    expect(calculateBaselineCost(workload, pricing)).toBe(10);
    
  });
  it("calculates cost with cached input tokens", () => {
  const workload = {
    id: "cache-test",
    requestsPerMonth: 10_000,
    inputTokens: 1_000,
    outputTokens: 500,
    repeatedPrefixShare: 50,
  };

  const cachedPricing = {
    ...pricing,
    cachedInputPricePerMillion: 0.5,
  };

  // 5M regular input tokens = $5
  // 5M cached input tokens = $2.50
  // 5M output tokens = $25
  expect(
    calculateCostWithCaching(workload, cachedPricing)
  ).toBe(32.5);
});

it("uses regular input pricing when caching is unavailable", () => {
  const workload = {
    id: "no-cache-test",
    requestsPerMonth: 10_000,
    inputTokens: 1_000,
    outputTokens: 500,
    repeatedPrefixShare: 50,
  };

  expect(
    calculateCostWithCaching(workload, pricing)
  ).toBe(35);
});

it("does not apply caching when repeated prefix share is zero", () => {
  const workload = {
    id: "zero-cache-test",
    requestsPerMonth: 10_000,
    inputTokens: 1_000,
    outputTokens: 500,
    repeatedPrefixShare: 0,
  };

  const cachedPricing = {
    ...pricing,
    cachedInputPricePerMillion: 0.5,
  };

  expect(
    calculateCostWithCaching(workload, cachedPricing)
  ).toBe(35);
});
it("calculates cost with batch-eligible requests", () => {
  const workload = {
    id: "batch-test",
    requestsPerMonth: 10_000,
    inputTokens: 1_000,
    outputTokens: 500,
    batchEligibleShare: 50,
  };

  const batchPricing = {
    ...pricing,
    batchInputPricePerMillion: 0.5,
    batchOutputPricePerMillion: 2.5,
  };

  // 5M regular input tokens = $5
  // 5M batch input tokens = $2.50
  // 2.5M regular output tokens = $12.50
  // 2.5M batch output tokens = $6.25
  expect(calculateCostWithBatch(workload, batchPricing)).toBe(26.25);
});

it("uses regular pricing when batch pricing is unavailable", () => {
  const workload = {
    id: "no-batch-test",
    requestsPerMonth: 10_000,
    inputTokens: 1_000,
    outputTokens: 500,
    batchEligibleShare: 50,
  };

  expect(calculateCostWithBatch(workload, pricing)).toBe(35);
});

it("does not apply batch pricing when batch eligibility is zero", () => {
  const workload = {
    id: "zero-batch-test",
    requestsPerMonth: 10_000,
    inputTokens: 1_000,
    outputTokens: 500,
    batchEligibleShare: 0,
  };

  const batchPricing = {
    ...pricing,
    batchInputPricePerMillion: 0.5,
    batchOutputPricePerMillion: 2.5,
  };

  expect(calculateCostWithBatch(workload, batchPricing)).toBe(35);
});
});