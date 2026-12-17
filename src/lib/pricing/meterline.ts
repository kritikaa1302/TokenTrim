/**
 * Applies Meterline's 20% committed-capacity discount.
 *
 * Pass the already-calculated monthly cost.
 * Apply this discount only once.
 */
export function applyMeterlineDiscount(
  monthlyCost: number
): number {
  if (!Number.isFinite(monthlyCost) || monthlyCost < 0) {
    throw new Error("Monthly cost must be a non-negative number.");
  }

  const discountedCost = monthlyCost * 0.8;

  return Number(discountedCost.toFixed(6));
}