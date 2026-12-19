
import { models } from "@/lib/data/models";
import { modelPricing } from "./catalog";
import type { ModelCandidate } from "./recommend";
import type { ModelTier } from "@/lib/data/models";

const tierMapping: Record<ModelTier, ModelCandidate["qualityTier"]> = {
  flagship: "frontier",
  "mid-tier": "balanced",
  smallest: "budget",
};

// Explicitly restricted model capabilities.
// GPT-OSS Safeguard is specialized for safety classification.
const verifiedTaskTypes: Record<string, string[]> = {
  "openai/gpt-oss-safeguard-20b": [
    "Classification / Extraction",
  ],
};

// Provisional task assumptions for general-purpose models.
// These are not independent benchmark results.
const provisionalTaskTypes = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
  "Code generation",
  "RAG / Q&A",
  "Agentic / Multi-step",
];

export const modelCandidates: ModelCandidate[] = models.flatMap(
  (model) => {
    const pricing = modelPricing.find(
      (item) => item.modelId === model.id
    );

    if (!pricing) return [];

    return [
      {
        pricing,
        qualityTier: tierMapping[model.tier],
        supportedTaskTypes:
          verifiedTaskTypes[model.id] ?? provisionalTaskTypes,
      },
    ];
  }
);
