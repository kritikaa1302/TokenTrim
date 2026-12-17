import { describe, it, expect } from "vitest";
import { summarizeWorkloads } from "../../src/lib/pricing/summary";
import type { ModelComparison } from "../../src/lib/pricing/compare";

const comparisons: ModelComparison[] = [
  {
    currentModel: "Current Model A",
    currentMonthlyCost: 100,
    recommendations: [
      {
        provider: "Provider A",
        modelId: "model-a",
        modelName: "Cheaper Model A",
        qualityTier: "balanced",
        monthlyCost: 60,
        monthlySavings: 40,
        savingsPercentage: 40,
      },
    ],
  },
  {
    currentModel: "Current Model B",
    currentMonthlyCost: 200,
    recommendations: [
      {
        provider: "Provider B",
        modelId: "model-b",
        modelName: "Cheaper Model B",
        qualityTier: "balanced",
        monthlyCost: 150,
        monthlySavings: 50,
        savingsPercentage: 25,
      },
    ],
  },
];

describe("summarizeWorkloads", () => {
  it("calculates total monthly spending", () => {
    const result = summarizeWorkloads(comparisons);

    expect(result.totalCurrentMonthlyCost).toBe(300);
    expect(result.totalOptimizedMonthlyCost).toBe(210);
  });

  it("calculates monthly and annual savings", () => {
    const result = summarizeWorkloads(comparisons);

    expect(result.totalMonthlySavings).toBe(90);
    expect(result.totalAnnualSavings).toBe(1080);
    expect(result.totalSavingsPercentage).toBe(30);
  });

  it("uses current cost when no eligible recommendation exists", () => {
    const result = summarizeWorkloads([
      {
        currentModel: "Current Model",
        currentMonthlyCost: 100,
        recommendations: [],
      },
    ]);

    expect(result.totalOptimizedMonthlyCost).toBe(100);
    expect(result.totalMonthlySavings).toBe(0);
  });

  it("handles an empty workload list", () => {
    const result = summarizeWorkloads([]);

    expect(result.totalCurrentMonthlyCost).toBe(0);
    expect(result.totalOptimizedMonthlyCost).toBe(0);
    expect(result.totalMonthlySavings).toBe(0);
    expect(result.totalAnnualSavings).toBe(0);
  });
});