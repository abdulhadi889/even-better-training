import { NextResponse } from "next/server";

/** Mux playback token APIs are implemented in Phases 3–4. */
export async function POST() {
  return NextResponse.json(
    {
      status: "not_implemented",
      phase: 4,
      message: "Signed Mux playback tokens will be issued here after enrolment checks.",
    },
    { status: 501 },
  );
}
