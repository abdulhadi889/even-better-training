"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { currentLearnerCanStudy } from "@/lib/payments";

export function CourseAccessGate({ children }: { children: React.ReactNode }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    void currentLearnerCanStudy()
      .then(setAllowed)
      .catch(() => setAllowed(false));
  }, []);

  if (allowed === null) {
    return (
      <div className="portal-panel mt-6 px-6 py-14 text-center">
        <p className="text-sm text-[#cbbfae]">Checking your access…</p>
      </div>
    );
  }

  if (!allowed) {
    return (
      <div className="portal-panel mt-6 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[#0f766e] via-[#d4a574] to-[#e4c39a]" />
        <div className="px-6 py-12 text-center sm:px-10">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#e4c39a] uppercase">Courses locked</p>
          <h2 className="mt-3 font-heading text-3xl text-[#f4efe6]">Pay first, then start learning</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#cbbfae]">
            Course titles and lessons stay hidden until you send the bank transfer, upload the screenshot, and an
            admin accepts the payment.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/pricing" className="btn-gold inline-flex rounded-full px-5 py-2.5 text-sm font-bold">
              View pricing
            </Link>
            <Link
              href="/pay?package=single"
              className="inline-flex rounded-full border border-[#d4a574]/40 px-5 py-2.5 text-sm font-bold text-[#f3e2c8] hover:bg-[#d4a574]/10"
            >
              Pay by bank transfer
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
