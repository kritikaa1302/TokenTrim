import { NextResponse } from "next/server";

export async function POST() {
  // Day 3: validate input, call the LLM server-side, validate structured output,
  // and return a safe manual-form fallback when extraction fails.
  return NextResponse.json(
    { message: "Workload intake endpoint is scaffolded; implementation is scheduled for Day 3." },
    { status: 501 },
  );
}
