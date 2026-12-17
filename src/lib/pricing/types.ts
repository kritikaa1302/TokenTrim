export type ModelPricing = {
  provider: string;
  modelId: string;
  modelName: string;
  pricingNotes?: string;

  // Prices per 1 million tokens, in USD
  inputPricePerMillion: number;
  outputPricePerMillion: number;

  // Optional discounted input-token pricing
  cachedInputPricePerMillion?: number;

  // Optional batch API pricing
  batchInputPricePerMillion?: number;
  batchOutputPricePerMillion?: number;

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