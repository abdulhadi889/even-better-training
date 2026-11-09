import { NextResponse } from "next/server";

/** Certificate APIs are implemented in Phase 6. */
export async function GET() {
  return NextResponse.json({
    status: "not_implemented",
    phase: 6,
    message: "Certificate PDF and verification APIs will be added in Phase 6.",
  });
}
