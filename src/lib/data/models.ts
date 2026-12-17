
export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Groq";

export type ModelTier = "flagship" | "mid-tier" | "smallest";

export interface Model {
  id: string;
  name: string;
  provider: Provider;
  tier: ModelTier;
  modelDocsUrl: string;
  pricingUrl: string;
}

export const providers: Provider[] = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
  "Groq",
];

export const models: Model[] = [
  // OpenAI
  {
    provider: "OpenAI",
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    tier: "flagship",
    modelDocsUrl: "https://developers.openai.com/api/docs/models",
    pricingUrl: "https://developers.openai.com/api/docs/pricing",
  },
  {
    provider: "OpenAI",
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    tier: "mid-tier",
    modelDocsUrl: "https://developers.openai.com/api/docs/models",
    pricingUrl: "https://developers.openai.com/api/docs/pricing",
  },
  {
    provider: "OpenAI",
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    tier: "smallest",
    modelDocsUrl: "https://developers.openai.com/api/docs/models",
    pricingUrl: "https://developers.openai.com/api/docs/pricing",
  },

  // Anthropic
  {
    provider: "Anthropic",
    id: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    tier: "flagship",
    modelDocsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    pricingUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
  },
  {
    provider: "Anthropic",
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    tier: "mid-tier",
    modelDocsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    pricingUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
  },
  {
    provider: "Anthropic",
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    tier: "smallest",
    modelDocsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    pricingUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
  },

  // Google Gemini
  {
    provider: "Google",
    id: "gemini-3.1-pro-preview",
    name: "Gemini 3.1 Pro Preview",
    tier: "flagship",
    modelDocsUrl: "https://ai.google.dev/gemini-api/docs/models",
    pricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
  },
  {
    provider: "Google",
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    tier: "mid-tier",
    modelDocsUrl: "https://ai.google.dev/gemini-api/docs/models",
    pricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
  },
  {
    provider: "Google",
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    tier: "smallest",
    modelDocsUrl: "https://ai.google.dev/gemini-api/docs/models",
    pricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
  },

  // Mistral
  {
    provider: "Mistral",
    id: "mistral-large-latest",
    name: "Mistral Large 4",
    tier: "flagship",
    modelDocsUrl: "https://docs.mistral.ai/models",
    pricingUrl: "https://docs.mistral.ai/inference/pricing",
  },
  {
    provider: "Mistral",
    id: "mistral-small-latest",
    name: "Mistral Small 4",
    tier: "mid-tier",
    modelDocsUrl: "https://docs.mistral.ai/models",
    pricingUrl: "https://docs.mistral.ai/inference/pricing",
  },
  {
    provider: "Mistral",
    id: "ministral-3-3b",
    name: "Ministral 3 3B",
    tier: "smallest",
    modelDocsUrl: "https://docs.mistral.ai/models",
    pricingUrl: "https://docs.mistral.ai/inference/pricing",
  },

  // Groq — hosted open-weight models
  // Groq — hosted open-weight models

  // Groq — hosted open-weight models
  {
    provider: "Groq",
    id: "openai/gpt-oss-120b",
    name: "GPT-OSS 120B",
    tier: "flagship",
    modelDocsUrl: "https://console.groq.com/docs/models",
    pricingUrl: "https://console.groq.com/docs/models",
  },
  {
    provider: "Groq",
    id: "openai/gpt-oss-20b",
    name: "GPT-OSS 20B",
    tier: "mid-tier",
    modelDocsUrl: "https://console.groq.com/docs/models",
    pricingUrl: "https://console.groq.com/docs/models",
  },
  {
    provider: "Groq",
    id: "openai/gpt-oss-safeguard-20b",
    name: "GPT-OSS Safeguard 20B",
    tier: "smallest",
    modelDocsUrl: "https://console.groq.com/docs/models",
    pricingUrl: "https://console.groq.com/docs/models",
  },

    {
    provider: "DeepSeek",
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    tier: "flagship",
    modelDocsUrl: "https://api-docs.deepseek.com/api/list-models/",
    pricingUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
  },
  {
    provider: "DeepSeek",
    id: "deepseek-flash",
    name: "DeepSeek V4.1 Flash",
    tier: "smallest",
    modelDocsUrl: "https://api-docs.deepseek.com/api/list-models/",
    pricingUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
  },

];

export function getModelsByProvider(provider: Provider): Model[] {
  return models.filter((model) => model.provider === provider);
}
