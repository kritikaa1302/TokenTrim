import type { ModelPricing } from "./types";

export const modelPricing: ModelPricing[] = [
  // OPENAI — Standard API prices, USD per 1M tokens
  {
    provider: "OpenAI",
    modelId: "gpt-6.3-astra",
    modelName: "GPT-6.3 Astra",
    inputPricePerMillion: 8,
    outputPricePerMillion: 40,
    cachedInputPricePerMillion: 0.4,
    batchInputPricePerMillion: 4,
    batchOutputPricePerMillion: 20,
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "OpenAI",
    modelId: "gpt-6.2-sol",
    modelName: "GPT-6.2 Sol",
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    cachedInputPricePerMillion: 0.1,
    batchInputPricePerMillion: 1,
    batchOutputPricePerMillion: 5,
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "OpenAI",
    modelId: "gpt-6-luna",
    modelName: "GPT-6 Luna",
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    cachedInputPricePerMillion: 0.01,
    batchInputPricePerMillion: 0.05,
    batchOutputPricePerMillion: 0.25,
    pricingSource: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },

  // ANTHROPIC — Claude API standard pricing
  {
    provider: "Anthropic",
    modelId: "claude-opus-5-5",
    modelName: "Claude Opus 5.5",
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    cachedInputPricePerMillion: 0.2,
    batchInputPricePerMillion: 2,
    batchOutputPricePerMillion: 10,
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Anthropic",
    modelId: "claude-sonnet-5-5",
    modelName: "Claude Sonnet 5.5",
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    cachedInputPricePerMillion: 0.1,
    batchInputPricePerMillion: 1,
    batchOutputPricePerMillion: 5,
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Anthropic",
    modelId: "claude-haiku-5-5",
    modelName: "Claude Haiku 5.5",
 inputPricePerMillion: 0.1,
outputPricePerMillion: 0.5,
cachedInputPricePerMillion: 0.01,
batchInputPricePerMillion: 0.05,
batchOutputPricePerMillion: 0.25,
    pricingSource: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-17",
    pricingNotes: "Base rates for prompts up to 100K tokens. Higher rates apply to longer prompts.",
  },

  // GOOGLE GEMINI — Global Standard PayGo
  {
    provider: "Google",
    modelId: "gemini-3.1-pro-preview",
    modelName: "Gemini 3.1 Pro Preview",
inputPricePerMillion: 2,
outputPricePerMillion: 12,
cachedInputPricePerMillion: 0.2,
batchInputPricePerMillion: 1,
batchOutputPricePerMillion: 6,
    pricingSource: "https://cloud.google.com/model-garden/pricing",
    lastVerified: "2026-12-17",
    pricingNotes: "Rates for prompts up to 200K input tokens. Higher rates apply above this threshold.",
  },
  {
    provider: "Google",
    modelId: "gemini-3.8-flash",
    modelName: "Gemini 3.8 Flash",
 inputPricePerMillion: 0.75,
outputPricePerMillion: 3.75,
cachedInputPricePerMillion: 0.075,
batchInputPricePerMillion: 0.375,
batchOutputPricePerMillion: 1.875,
    pricingSource: "https://cloud.google.com/model-garden/pricing",
    lastVerified: "2026-12-17",
    pricingNotes: "Promotional rates listed through December 31, 2026. Recheck from January 1, 2027.",
  },
  {
    provider: "Google",
    modelId: "gemini-3.5-flash-lite",
    modelName: "Gemini 3.5 Flash-Lite",
    inputPricePerMillion: 0.3,
    outputPricePerMillion: 2.5,
    cachedInputPricePerMillion: 0.03,
    pricingSource: "https://cloud.google.com/model-garden/pricing",
    lastVerified: "2026-12-17",
  },

  // MISTRAL — Standard pricing
  {
    provider: "Mistral",
    modelId: "mistral-large-latest",
    modelName: "Mistral Large 4",
    inputPricePerMillion: 0.7,
    outputPricePerMillion: 2.1,
    cachedInputPricePerMillion: 0.07,
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Mistral",
    modelId: "mistral-small-latest",
    modelName: "Mistral Small 4",
    inputPricePerMillion: 0.15,
    outputPricePerMillion: 0.6,
    cachedInputPricePerMillion: 0.015,
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Mistral",
    modelId: "ministral-3-3b",
    modelName: "Ministral 3 3B",
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.1,
    pricingSource: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-17",
  },

  // DEEPSEEK — Peak rates for conservative estimates
  {
    provider: "DeepSeek",
    modelId: "deepseek-v4-pro",
    modelName: "DeepSeek V4 Pro",
    inputPricePerMillion: 1.32,
    outputPricePerMillion: 3.96,
    cachedInputPricePerMillion: 0.044,
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-17",
    pricingNotes: "Peak rates used. Off-peak rates are lower and vary by UTC schedule.",
  },
{
  provider: "DeepSeek",
  modelId: "deepseek-flash",
  modelName: "DeepSeek V4.1 Flash",
  inputPricePerMillion: 0.15,
  outputPricePerMillion: 0.60,
  cachedInputPricePerMillion: 0.003,
  pricingSource: "https://api-docs.deepseek.com/quick_start/pricing/",
  lastVerified: "2026-12-17",
  pricingNotes:
    "Off-peak rates. Peak rates are double. No batch discount assumed.",
},

  // GROQ — Hosted GPT-OSS models
  {
    provider: "Groq",
    modelId: "openai/gpt-oss-120b",
    modelName: "GPT-OSS 120B",
    inputPricePerMillion: 0.33,
    outputPricePerMillion: 0.71,
    cachedInputPricePerMillion: 0.17,
    pricingSource: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-17",
  },
  {
    provider: "Groq",
    modelId: "openai/gpt-oss-20b",
    modelName: "GPT-OSS 20B",
    inputPricePerMillion: 0.17,
    outputPricePerMillion: 0.36,
    cachedInputPricePerMillion: 0.09,
    pricingSource: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-17",
  },

{
  provider: "Groq",
  modelId: "openai/gpt-oss-safeguard-20b",
  modelName: "GPT-OSS Safeguard 20B",
  inputPricePerMillion: 0.17,
  outputPricePerMillion: 0.36,
cachedInputPricePerMillion: 0.09,
  pricingSource: "https://console.groq.com/docs/models",
  lastVerified: "2026-12-18",
  pricingNotes: "Safeguard model. Cached input pricing assumes the documented 50% prompt caching discount.",
},

];

export function getPricingByModelId(modelId: string) {
  return modelPricing.find((item) => item.modelId === modelId);
}

export function getPricingByProvider(provider: string) {
  return modelPricing.filter((item) => item.provider === provider);
}