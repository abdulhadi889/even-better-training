"use client";

import { useEffect, useState } from "react";
import { listPaymentProofs, type PaymentProof } from "@/lib/payments";
import { reviewPaymentAction } from "@/features/payments/review-actions";

export function PaymentDesk() {
  const [rows, setRows] = useState<PaymentProof[] | null>(null);
  const [error, setError] = useState("");

  function load() {
    listPaymentProofs()
      .then(setRows)
      .catch((cause: unknown) => {
        setRows([]);
        setError(cause instanceof Error ? cause.message : "Payments could not be loaded.");
      });
  }

  useEffect(() => {
    load();
  }, []);

  async function decide(id: string, status: "approved" | "rejected") {
    await reviewPaymentAction(id, status);
    load();
    window.dispatchEvent(new Event("ebt-payments-changed"));
  }

  const pending = rows?.filter((row) => row.status === "pending").length ?? 0;

  return (
    <div>
      <h1 className="font-heading text-3xl text-[#f4efe6]">Payments</h1>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        Screenshots sent from the website. Accept a payment to open learner course access.
        Organisation Portal workspaces are free and do not need payment approval.
      </p>
      {pending > 0 ? (
        <p className="mt-4 rounded-2xl border border-[#d4a574] bg-[#d4a574]/15 px-4 py-3 text-sm font-semibold text-[#f4efe6]">
          {pending} payment {pending === 1 ? "is" : "are"} waiting for a decision.
        </p>
      ) : null}
      {error ? <p className="mt-4 text-sm font-semibold text-[#fb7185]">{error}</p> : null}
      {!rows ? <p className="mt-6 text-sm text-[#cbbfae]">Loading…</p> : null}
      {rows && rows.length === 0 ? <p className="portal-panel mt-6 p-6 text-[#cbbfae]">No payments yet.</p> : null}
      <div className="mt-6 space-y-4">
        {rows?.map((row) => (
          <article key={row.id} className="portal-panel p-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#d4a574] uppercase">
              {row.status} · {row.createdAt.slice(0, 16).replace("T", " ")}
            </p>
            <h2 className="mt-2 font-heading text-xl text-[#f4efe6]">
              {row.packageName} · {row.amountLabel}
            </h2>
            <p className="mt-1 text-sm text-[#cbbfae]">
              {row.payerName} · {row.email}
            </p>
            {row.note ? <p className="mt-2 text-sm text-[#f4efe6]">{row.note}</p> : null}
            {row.screenshot ? (
              // The proof is a screenshot the payer uploaded.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={row.screenshot} alt="Payment screenshot" className="mt-4 max-h-80 rounded-xl border border-white/10" />
            ) : null}
            {row.status === "pending" ? (
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => void decide(row.id, "approved")} className="btn-gold rounded-full px-4 py-2 text-sm font-bold">
                  Accept and give access
                </button>
                <button type="button" onClick={() => void decide(row.id, "rejected")} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-[#f4efe6]">
                  Decline
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
