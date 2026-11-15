"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listPaymentProofs } from "@/lib/payments";

export function PaymentNotice() {
  const [pending, setPending] = useState(0);

  useEffect(() => {
    function refresh() {
      listPaymentProofs()
        .then((rows) => setPending(rows.filter((row) => row.status === "pending").length))
        .catch(() => setPending(0));
    }
    refresh();
    window.addEventListener("ebt-payments-changed", refresh);
    return () => window.removeEventListener("ebt-payments-changed", refresh);
  }, []);

  if (!pending) return null;

  return (
    <div className="mb-5 rounded-2xl border border-[#d4a574] bg-[#d4a574]/15 px-4 py-3 text-sm text-[#f4efe6]">
      <p className="font-semibold">
        {pending} new payment {pending === 1 ? "screenshot needs" : "screenshots need"} a decision.
      </p>
      <Link href="/admin/payments" className="mt-1 inline-block font-bold text-[#e4c39a] underline">
        Open payments
      </Link>
    </div>
  );
}
