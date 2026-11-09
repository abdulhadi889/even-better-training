import { NextResponse } from "next/server";

/** Provider webhooks are implemented in later phases. */
export async function POST() {
  return NextResponse.json(
    {
      status: "not_implemented",
      message: "Webhook handlers will be added with Stripe/Mux integrations.",
    },
    { status: 501 },
  );
}
