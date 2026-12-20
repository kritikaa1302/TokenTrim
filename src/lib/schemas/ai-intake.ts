
import { z } from "zod";
import { workloadListSchema } from "./workload";

const intakeResponseSchema = z.object({
  workloads: z.array(
    z.object({
      id: z.string().min(1),
      provider: z.string().min(1),
      model: z.string().min(1),
      requestsPerMonth: z.number().finite().min(0),
      inputTokens: z.number().finite().min(0),
      outputTokens: z.number().finite().min(0),
      taskType: z.string(),
      quality: z.string(),
      repeatedPrefixShare: z.number().finite().min(0).max(100),
      batchEligibleShare: z.number().finite().min(0).max(100),
      inferredFields: z.array(z.string()),
    })
  ).min(1),
});

export function validateAiIntakeResponse(responseText: string) {
  let responseData: unknown;

  try {
    responseData = JSON.parse(responseText);
  } catch {
    return { success: false as const, reason: "invalid_json" };
  }

  const parsed = intakeResponseSchema.safeParse(responseData);

  if (!parsed.success) {
    return { success: false as const, reason: "invalid_structure" };
  }

  const validation = workloadListSchema.safeParse(
    parsed.data.workloads
  );

  if (!validation.success) {
    return { success: false as const, reason: "invalid_workloads" };
  }

  return {
    success: true as const,
    data: { workloads: parsed.data.workloads },
  };
}
