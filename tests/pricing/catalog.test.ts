import { describe, it, expect } from "vitest";
import {
  modelPricing,
  getPricingByModelId,
  getPricingByProvider,
} from "../../src/lib/pricing/catalog";

import { models } from "../../src/lib/data/models";

describe("pricing catalogue", () => {
  it("contains pricing entries", () => {
    expect(modelPricing.length).toBeGreaterThan(0);
  });

  it("does not contain duplicate model IDs", () => {
    const ids = modelPricing.map((item) => item.modelId);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has valid non-negative prices", () => {
    for (const item of modelPricing) {
      expect(item.inputPricePerMillion).toBeGreaterThanOrEqual(0);
      expect(item.outputPricePerMillion).toBeGreaterThanOrEqual(0);
    }
  });

  it("has a source and verification date for every entry", () => {
    for (const item of modelPricing) {
      expect(item.pricingSource).toMatch(/^https:\/\//);
      expect(item.lastVerified).toBeTruthy();
    }
  });

it("maps catalogue entries to selectable models", () => {
  const selectableIds = new Set(models.map((model) => model.id));

  const missingIds = modelPricing
    .filter((item) => !selectableIds.has(item.modelId))
    .map((item) => item.modelId);

  expect(missingIds).toEqual([]);
});

  it("finds a model by its exact ID", () => {
    expect(getPricingByModelId("gpt-6.3-astra")?.inputPricePerMillion)
      .toBe(8);
  });
it("returns pricing entries by provider", () => {
  const groqPricing = getPricingByProvider("Groq");

  expect(groqPricing.length).toBeGreaterThanOrEqual(2);
  expect(groqPricing.every((item) => item.provider === "Groq")).toBe(true);
});
});