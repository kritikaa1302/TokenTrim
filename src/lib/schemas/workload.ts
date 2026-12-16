
import { z } from "zod";

export const workloadSchema = z.object({
  id: z.string().min(1, "Workload ID is required"),

  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google",
    "Mistral",
    "DeepSeek",
    "Groq",
  ]),

  model: z.string().min(1, "Please select a model"),

  requestsPerMonth: z.coerce
    .number()
    .finite()
    .min(0, "Requests cannot be negative"),

  inputTokens: z.coerce
    .number()
    .finite()
    .min(0, "Input tokens cannot be negative"),

  outputTokens: z.coerce
    .number()
    .finite()
    .min(0, "Output tokens cannot be negative"),

  taskType: z.enum([
    "Chat",
    "Classification / Extraction",
    "Summarisation",
    "Code generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ]),

  quality: z.enum([
    "Must stay frontier",
    "Good enough is fine",
    "Cheapest that works",
  ]),

  repeatedPrefixShare: z.coerce
    .number()
    .finite()
    .min(0)
    .max(100, "Prefix share cannot exceed 100%"),

  batchEligibleShare: z.coerce
    .number()
    .finite()
    .min(0)
    .max(100, "Batch share cannot exceed 100%"),
});

export const workloadListSchema = z
  .array(workloadSchema)
  .min(1, "Add at least one workload");

export type ValidatedWorkload = z.infer<typeof workloadSchema>;
