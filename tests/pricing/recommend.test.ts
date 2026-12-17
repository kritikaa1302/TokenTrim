import { describe, it, expect } from "vitest";
import { recommendModels, type ModelCandidate } from "../../src/lib/pricing/recommend";

const candidates: ModelCandidate[] = [
  {
    pricing: {
      provider: "Provider A",
      modelId: "frontier-model",
      modelName: "Frontier Model",
      inputPricePerMillion: 10,
      outputPricePerMillion: 20,
      pricingSource: "Test fixture",
      lastVerified: "2026-12-17",
    },
    qualityTier: "frontier",
    supportedTaskTypes: ["Chat", "Code generation"],
  },
  {
    pricing: {
      provider: "Provider B",
      modelId: "balanced-model",
      modelName: "Balanced Model",
      inputPricePerMillion: 2,
      outputPricePerMillion: 5,
      pricingSource: "Test fixture",
      lastVerified: "2026-12-17",
    },
    qualityTier: "balanced",
    supportedTaskTypes: ["Chat", "Code generation"],
  },
  {
    pricing: {
      provider: "Provider C",
      modelId: "budget-model",
      modelName: "Budget Model",
      inputPricePerMillion: 0.5,
      outputPricePerMillion: 1,
      pricingSource: "Test fixture",
      lastVerified: "2026-12-17",
    },
    qualityTier: "budget",
    supportedTaskTypes: ["Chat"],
  },
];

const workload = {
  id: "recommendation-test",
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  repeatedPrefixShare: 0,
  batchEligibleShare: 0,
  taskType: "Chat",
  quality: "Good enough is fine" as const,
};

describe("recommendModels", () => {
  it("returns recommendations from cheapest to most expensive", () => {
    const results = recommendModels(workload, candidates);

    expect(results.map((item) => item.modelId)).toEqual([
      "balanced-model",
      "frontier-model",
    ]);
  });

  it("only recommends frontier models when required", () => {
    const results = recommendModels(
      { ...workload, quality: "Must stay frontier" },
      candidates
    );

    expect(results.map((item) => item.modelId)).toEqual([
      "frontier-model",
    ]);
  });

  it("includes budget models when cheapest that works is selected", () => {
    const results = recommendModels(
      { ...workload, quality: "Cheapest that works" },
      candidates
    );

    expect(results.map((item) => item.modelId)).toEqual([
      "budget-model",
      "balanced-model",
      "frontier-model",
    ]);
  });

  it("does not recommend models that do not support the task", () => {
    const results = recommendModels(
      { ...workload, taskType: "Summarisation" },
      candidates
    );

    expect(results).toHaveLength(0);
  });
});