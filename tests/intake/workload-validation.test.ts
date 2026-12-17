
import { describe, it, expect } from "vitest";
import {
  workloadListSchema,
} from "../../src/lib/schemas/workload";
import { models } from "../../src/lib/data/models";

const validModel = models[0];

const differentProviderModel = models.find(
  (model) => model.provider !== validModel.provider
);

const createWorkload = (
  provider: string,
  model: string
) => ({
  id: "test-workload-1",
  provider,
  model,
  requestsPerMonth: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "Chat",
  quality: "Good enough is fine",
  repeatedPrefixShare: 30,
  batchEligibleShare: 20,
});

describe("Workload validation", () => {
  it("accepts a valid provider and model combination", () => {
    const result = workloadListSchema.safeParse([
      createWorkload(validModel.provider, validModel.id),
    ]);

    expect(result.success).toBe(true);
  });

  it("rejects a model belonging to a different provider", () => {
    if (!differentProviderModel) {
      throw new Error("Test requires at least two different providers.");
    }

    const result = workloadListSchema.safeParse([
      createWorkload(
        validModel.provider,
        differentProviderModel.id
      ),
    ]);

    expect(result.success).toBe(false);
  });

  it("rejects percentages greater than 100", () => {
    const workload = createWorkload(
      validModel.provider,
      validModel.id
    );

    workload.repeatedPrefixShare = 150;

    const result = workloadListSchema.safeParse([workload]);

    expect(result.success).toBe(false);
  });
});
