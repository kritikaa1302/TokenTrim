
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const DAILY_LIMIT_USD = 5;
export const RESERVATION_PER_REQUEST_USD = 0.05;

const INPUT_PRICE_PER_MILLION = 0.30;
const OUTPUT_PRICE_PER_MILLION = 2.50;

export type GeminiUsage = {
  promptTokenCount?: number;
  candidatesTokenCount?: number;
};

export async function reserveAiBudget(): Promise<string | null> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase.rpc("reserve_ai_budget", {
    p_amount: RESERVATION_PER_REQUEST_USD,
    p_daily_limit: DAILY_LIMIT_USD,
  });

  if (error) {
    console.error("AI budget reservation failed:", error.message);
    throw new Error("AI budget service is unavailable.");
  }

  return typeof data === "string" ? data : null;
}

export function calculateGeminiCost(usage: GeminiUsage): number | null {
  const inputTokens = usage.promptTokenCount;
  const outputTokens = usage.candidatesTokenCount;

  if (
    inputTokens === undefined ||
    outputTokens === undefined ||
    !Number.isSafeInteger(inputTokens) ||
    !Number.isSafeInteger(outputTokens) ||
    inputTokens < 0 ||
    outputTokens < 0
  ) {
    return null;
  }

  const inputCost =
    (inputTokens / 1_000_000) * INPUT_PRICE_PER_MILLION;

  const outputCost =
    (outputTokens / 1_000_000) * OUTPUT_PRICE_PER_MILLION;

  return Number((inputCost + outputCost).toFixed(6));
}

export async function finalizeAiBudget(
  reservationId: string,
  usage?: GeminiUsage
): Promise<number> {
  const supabase = createSupabaseServerClient();

  // Missing usage metadata is charged at the full reserved amount.
  const calculatedCost = usage
    ? calculateGeminiCost(usage)
    : null;

  const actualCost =
    calculatedCost === null
      ? RESERVATION_PER_REQUEST_USD
      : calculatedCost;

  if (actualCost > RESERVATION_PER_REQUEST_USD) {
    console.error("Actual cost exceeded reservation:", actualCost);
    throw new Error("Actual AI cost exceeded the reserved amount.");
  }

  const { data, error } = await supabase.rpc("finalize_ai_budget", {
    p_reservation_id: reservationId,
    p_actual_cost: actualCost,
    p_daily_limit: DAILY_LIMIT_USD,
  });

  if (error || data !== true) {
    console.error("AI budget finalization failed:", error?.message);
    throw new Error("AI budget finalization failed.");
  }

  return actualCost;
}

export async function releaseAiBudget(
  reservationId: string
): Promise<void> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase.rpc("release_ai_budget", {
    p_reservation_id: reservationId,
  });

  if (error || data !== true) {
    console.error("AI budget release failed:", error?.message);
    throw new Error("AI budget release failed.");
  }
}
