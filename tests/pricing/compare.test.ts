import { describe, it, expect } from "vitest";
import { compareModels } from "../../src/lib/pricing/compare";
import type { ModelPricing } from "../../src/lib/pricing/types";
import type { ModelCandidate } from "../../src/lib/pricing/recommend";

const currentPricing: ModelPricing = {
  provider: "Current Provider",
  modelId: "current-model",
  modelName: "Current Model",
  inputPricePerMillion: 10,
  outputPricePerMillion: 20,
  pricingSource: "Test fixture",
  lastVerified: "2026-12-17",
};

const candidates: ModelCandidate[] = [
  {
    pricing: {
      provider: "Cheaper Provider",
      modelId: "cheaper-model",
      modelName: "Cheaper Model",
      inputPricePerMillion: 1,
      outputPricePerMillion: 2,
      pricingSource: "Test fixture",
      lastVerified: "2026-12-17",
    },
    qualityTier: "balanced",
    supportedTaskTypes: ["Chat"],
  },
];

const workload = {
  id: "comparison-test",
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  repeatedPrefixShare: 0,
  batchEligibleShare: 0,
  taskType: "Chat",
  quality: "Good enough is fine" as const,
};

describe("compareModels", () => {
  it("calculates the current model's baseline cost", () => {
    const result = compareModels(
      workload,
      currentPricing,
      candidates
    );

    expect(result.currentMonthlyCost).toBe(200);
  });

  it("calculates savings against the current model", () => {
    const result = compareModels(
      workload,
      currentPricing,
      candidates
    );

    expect(result.recommendations[0].monthlyCost).toBe(20);
    expect(result.recommendations[0].monthlySavings).toBe(180);
    expect(result.recommendations[0].savingsPercentage).toBe(90);
  });

  it("returns no recommendations when no candidate meets the requirements", () => {
    const result = compareModels(
      { ...workload, quality: "Must stay frontier" },
      currentPricing,
      candidates
    );

    expect(result.recommendations).toHaveLength(0);
  });

  it("handles a zero-cost current workload without division errors", () => {
    const result = compareModels(
      { ...workload, requestsPerMonth: 0 },
      currentPricing,
      candidates
    );

    expect(result.currentMonthlyCost).toBe(0);
    expect(result.recommendations[0].savingsPercentage).toBe(0);
  });
});