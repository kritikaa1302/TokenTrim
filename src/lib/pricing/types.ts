
export type ModelPricing = {
  provider: string;
  modelId: string;
  modelName: string;
  pricingNotes?: string;

  // Standard prices per 1 million tokens, in USD
  inputPricePerMillion: number;
  outputPricePerMillion: number;

  // Optional provider-supported discounts
  cachedInputPricePerMillion?: number;
  batchInputPricePerMillion?: number;
  batchOutputPricePerMillion?: number;

  // Explicitly identify supported pricing features
  supportsPromptCaching?: boolean;
  supportsBatch?: boolean;

  // Pricing conditions
  pricingType?: "standard" | "peak" | "off-peak" | "preview";
  pricingRegion?: string;

  // Source and verification information
  pricingSource: string;
  lastVerified: string;
};

export type WorkloadCost = {
  workloadId: string;
  modelId: string;
  regularInputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
};

export type OptimizationResult = {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  workloadResults: WorkloadCost[];
};
