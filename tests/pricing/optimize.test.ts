
import { describe, it, expect } from "vitest";
import { calculateCombinedCost } from "../../src/lib/pricing/optimize";
import type { ModelPricing } from "../../src/lib/pricing/types";

const pricing: ModelPricing = {
  provider: "TestProvider",
  modelId: "test-model",
  modelName: "Test Model",
  inputPricePerMillion: 1,
  outputPricePerMillion: 5,
  cachedInputPricePerMillion: 0.5,
  batchInputPricePerMillion: 0.5,
  batchOutputPricePerMillion: 2.5,
  supportsPromptCaching: true,
  supportsBatch: true,
  pricingSource: "Test fixture",
  lastVerified: "2026-12-19",
};

const workload = {
  id: "combined-test",
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  repeatedPrefixShare: 50,
  batchEligibleShare: 50,
};

describe("calculateCombinedCost", () => {
  it("calculates baseline and combined optimization correctly", () => {
    const result = calculateCombinedCost(workload, pricing);

    expect(result.baselineCost).toBe(35);
    expect(result.optimizedCost).toBe(25);
    expect(result.savings).toBe(10);
    expect(result.savingsPercentage).toBe(28.57);
  });

  it("calculates Meterline as a separate discounted alternative", () => {
    const result = calculateCombinedCost(workload, pricing);

    expect(result.meterlineCost).toBe(28);
  });

  it("does not apply discounts when both shares are zero", () => {
    const result = calculateCombinedCost(
      {
        ...workload,
        repeatedPrefixShare: 0,
        batchEligibleShare: 0,
      },
      pricing
    );

    expect(result.optimizedCost).toBe(35);
    expect(result.savings).toBe(0);
  });

  it("does not apply caching when the model does not support it", () => {
    const result = calculateCombinedCost(workload, {
      ...pricing,
      supportsPromptCaching: false,
    });

    expect(result.optimizedCost).toBe(26.25);
  });

  it("does not apply batch discounts when the model does not support batch", () => {
    const result = calculateCombinedCost(workload, {
      ...pricing,
      supportsBatch: false,
    });

    expect(result.optimizedCost).toBe(32.5);
  });

  it("does not apply either discount when both features are unsupported", () => {
    const result = calculateCombinedCost(workload, {
      ...pricing,
      supportsPromptCaching: false,
      supportsBatch: false,
    });

    expect(result.optimizedCost).toBe(35);
    expect(result.savings).toBe(0);
  });

  it("does not stack caching and batch discounts on the same input tokens", () => {
    const result = calculateCombinedCost(workload, pricing);

    // 50% batch traffic is separated first.
    // Caching applies only to the remaining 50%.
    expect(result.optimizedCost).toBe(25);
  });

  it("rejects percentages greater than 100", () => {
    expect(() =>
      calculateCombinedCost(
        { ...workload, batchEligibleShare: 120 },
        pricing
      )
    ).toThrow();
  });

  it("rejects negative percentages", () => {
    expect(() =>
      calculateCombinedCost(
        { ...workload, repeatedPrefixShare: -10 },
        pricing
      )
    ).toThrow();
  });

  it("rejects negative workload quantities", () => {
    expect(() =>
      calculateCombinedCost(
        { ...workload, requestsPerMonth: -100 },
        pricing
      )
    ).toThrow();
  });

  it("rejects non-finite workload quantities", () => {
    expect(() =>
      calculateCombinedCost(
        { ...workload, inputTokens: Infinity },
        pricing
      )
    ).toThrow();
  });

  it("supports workloads with zero tokens", () => {
    const result = calculateCombinedCost(
      {
        ...workload,
        inputTokens: 0,
        outputTokens: 0,
      },
      pricing
    );

    expect(result.baselineCost).toBe(0);
    expect(result.optimizedCost).toBe(0);
    expect(result.savings).toBe(0);
    expect(result.savingsPercentage).toBe(0);
  });
});
