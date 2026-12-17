import { describe, it, expect } from "vitest";
import { applyMeterlineDiscount } from "../../src/lib/pricing/meterline";

describe("applyMeterlineDiscount", () => {
  it("applies a 20% discount correctly", () => {
    expect(applyMeterlineDiscount(100)).toBe(80);
  });

  it("returns zero when the original cost is zero", () => {
    expect(applyMeterlineDiscount(0)).toBe(0);
  });

  it("handles decimal costs", () => {
    expect(applyMeterlineDiscount(35)).toBe(28);
  });

  it("rejects negative costs", () => {
    expect(() => applyMeterlineDiscount(-100)).toThrow();
  });

  it("rejects invalid numeric values", () => {
    expect(() => applyMeterlineDiscount(Number.NaN)).toThrow();
  });
});