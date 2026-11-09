import { NextResponse } from "next/server";

/** Stripe checkout routes are implemented in Phase 5. */
export async function GET() {
  return NextResponse.json({
    status: "not_implemented",
    phase: 5,
    message: "Stripe checkout and portal endpoints will be added in Phase 5.",
  });
}
