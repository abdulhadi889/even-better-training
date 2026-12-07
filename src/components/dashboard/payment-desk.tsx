"use client";

import { useEffect, useState } from "react";
import { bankTransfer } from "@/config/packages";
import { listPaymentProofs, type PaymentProof } from "@/lib/payments";
import { reviewPaymentAction } from "@/features/payments/review-actions";

/** Browsers block opening data: links in a new tab, so open the receipt from a blob instead. */
function openPdf(dataUrl: string) {
  try {
    const binary = atob(dataUrl.slice(dataUrl.indexOf(",") + 1));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    window.open(url, "_blank", "noopener");
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch {
    window.alert("This receipt file is damaged and could not be opened.");
  }
}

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
    setError("");
    try {
      await reviewPaymentAction(id, status);
      load();
      window.dispatchEvent(new Event("ebt-payments-changed"));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The payment status could not be updated.");
    }
  }

  const pending = rows?.filter((row) => row.status === "pending").length ?? 0;

  return (
    <div>
      <h1 className="font-heading text-3xl text-[#f4efe6]">Payments</h1>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        Bank transfer proofs sent to {bankTransfer.paypalEmail}. Approve a payment to open learner
        access, or reject it. The payer&apos;s status stays pending until you decide.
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
            <p className="mt-1 text-sm text-[#f4efe6]">
              {bankTransfer.method} · {row.reference || bankTransfer.paypalEmail}
            </p>
            {row.note ? <p className="mt-2 text-sm text-[#f4efe6]">{row.note}</p> : null}
            {row.screenshot.startsWith("data:application/pdf;base64,") ? (
              <button type="button" onClick={() => openPdf(row.screenshot)} className="mt-4 inline-block font-bold text-[#e4c39a] underline">
                Open payment receipt
              </button>
            ) : /^data:image\/(jpeg|png|gif|webp|bmp);base64,/.test(row.screenshot) ? (
              // The proof is a receipt or screenshot the payer uploaded.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={row.screenshot} alt="Payment proof" className="mt-4 max-h-80 rounded-xl border border-white/10" />
            ) : row.screenshot ? (
              <p className="mt-4 text-sm font-semibold text-[#fb7185]">
                This proof is not an image or PDF, so it is not shown. Do not approve from it; ask the payer for a new receipt.
              </p>
            ) : (
              <p className="mt-4 text-sm font-semibold text-[#fb7185]">No payment proof was attached.</p>
            )}
            {row.status === "pending" ? (
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => void decide(row.id, "approved")} className="btn-gold rounded-full px-4 py-2 text-sm font-bold">
                  Approve payment
                </button>
                <button type="button" onClick={() => void decide(row.id, "rejected")} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-[#f4efe6]">
                  Reject payment
                </button>
              </div>
            ) : (
              <p className="mt-4 text-sm font-semibold text-[#e4c39a]">
                Payment {row.status}.
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
