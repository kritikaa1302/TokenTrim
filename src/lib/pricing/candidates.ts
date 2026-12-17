
import { models } from "@/lib/data/models";
import { modelPricing } from "./catalog";
import type { ModelCandidate } from "./recommend";
import type { ModelTier } from "@/lib/data/models";

const tierMapping: Record<ModelTier, ModelCandidate["qualityTier"]> = {
  flagship: "frontier",
  "mid-tier": "balanced",
  smallest: "budget",
};

// Only include task types each model has been verified to support.
// Start conservatively; expand after checking provider documentation.
const supportedTasks: Record<string, string[]> = {
  "openai/gpt-oss-safeguard-20b": [
    "Classification / Extraction",
  ],
};

const generalTaskTypes = [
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
          supportedTasks[model.id] ?? generalTaskTypes,
      },
    ];
  }
);
