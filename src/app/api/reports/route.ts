import { NextResponse } from "next/server";

export async function POST() {
  // Day 5: persist a report and return an unguessable public report ID.
  return NextResponse.json(
    { message: "Report persistence is scheduled for Day 5." },
    { status: 501 },
  );
}
