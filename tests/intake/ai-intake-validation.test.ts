
import { describe, it, expect } from "vitest";
import { validateAiIntakeResponse } from "../../src/lib/schemas/ai-intake";
import { models } from "../../src/lib/data/models";

const validModel = models[0];

const validWorkload = {
  id: "test-workload-1",
  provider: validModel.provider,
  model: validModel.id,
  requestsPerMonth: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "Chat",
  quality: "Good enough is fine",
  repeatedPrefixShare: 30,
  batchEligibleShare: 20,
  inferredFields: [],
};

describe("AI-generated response validation", () => {
  it("rejects malformed JSON returned by the AI", () => {
    const result = validateAiIntakeResponse(
      '{"workloads": [invalid json}'
    );

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(result.reason).toBe("invalid_json");
    }
  });

  it("rejects valid JSON containing an invalid workload", () => {
    const invalidWorkload = {
      ...validWorkload,
      model: "non-existent-model",
    };

    const result = validateAiIntakeResponse(
      JSON.stringify({ workloads: [invalidWorkload] })
    );

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(result.reason).toBe("invalid_workloads");
    }
  });

  it("accepts a valid AI-generated workload", () => {
    const result = validateAiIntakeResponse(
      JSON.stringify({ workloads: [validWorkload] })
    );

    expect(result.success).toBe(true);
  });
});
