
import { createSupabaseServerClient } from "@/lib/supabase/server";

const DAILY_LIMIT_USD = 5;
const RESERVATION_PER_REQUEST_USD = 0.05;

export async function reserveAiBudget() {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase.rpc("reserve_ai_budget", {
    p_amount: RESERVATION_PER_REQUEST_USD,
    p_daily_limit: DAILY_LIMIT_USD,
  });

  if (error) {
    console.error("AI budget reservation failed:", error.message);
    throw new Error("AI budget service is unavailable.");
  }

  return data === true;
}
