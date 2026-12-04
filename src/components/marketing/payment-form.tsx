"use client";

import { useState } from "react";
import { bankTransfer, packageById, type StudyPackageId } from "@/config/packages";
import { submitPaymentProof } from "@/lib/payments";

async function proofData(file: File) {
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (isPdf) {
    if (file.size > 900_000) {
      throw new Error("That receipt is too large. Upload a screenshot, or a PDF under 900 KB.");
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return `data:application/pdf;base64,${btoa(binary)}`;
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("Upload a transaction receipt or screenshot (image or PDF).");
  }
  return shrinkScreenshot(file);
}

async function shrinkScreenshot(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1100 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("The screenshot could not be prepared.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}

export function PaymentForm({ packageId }: { packageId: StudyPackageId }) {
  const pack = packageById(packageId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!file) {
      setStatus("error");
      setMessage("Upload a transaction receipt or screenshot.");
      return;
    }
    setStatus("saving");
    setMessage("");
    try {
      const screenshot = await proofData(file);
      await submitPaymentProof({
        payerName: name,
        email,
        packageId: pack.id,
        packageName: pack.name,
        amountLabel: pack.priceLabel,
        reference: bankTransfer.paypalEmail,
        note,
        screenshot,
      });
      setStatus("sent");
    } catch (cause) {
      setStatus("error");
      setMessage(cause instanceof Error ? cause.message : "The payment could not be sent.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-[1.5rem] border border-[#d4a574]/40 bg-white/5 p-6 text-white">
        <h2 className="font-heading text-2xl">Payment sent for review</h2>
        <p className="mt-3 text-slate-300">
          An admin will review the receipt. Your payment stays pending until it is approved. Use the
          same email when you sign in.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[1.5rem] border border-[#d4a574]/30 bg-[#10211d] p-6 text-[#f4efe6]">
        <p className="text-xs font-bold tracking-[0.16em] text-[#e4c39a] uppercase">{bankTransfer.method}</p>
        <h2 className="mt-2 font-heading text-2xl">{pack.name}</h2>
        <p className="mt-2 text-3xl font-bold text-[#e4c39a]">{pack.priceLabel}</p>
        <p className="mt-4 text-sm leading-relaxed text-[#cbbfae]">
          Send {pack.priceLabel} by bank transfer to this PayPal email, then upload the receipt or
          screenshot. Access opens only after an admin approves it.
        </p>
        <dl className="mt-6 space-y-3 text-sm">
          <div>
            <dt className="text-[#cbbfae]">Payment method</dt>
            <dd className="font-semibold">{bankTransfer.method}</dd>
          </div>
          <div>
            <dt className="text-[#cbbfae]">PayPal email</dt>
            <dd className="font-semibold">{bankTransfer.paypalEmail}</dd>
          </div>
        </dl>
      </section>
      <section className="space-y-4">
        <label className="block text-sm font-semibold text-white">
          Your name
          <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-white" />
        </label>
        <label className="block text-sm font-semibold text-white">
          Email
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-white" />
        </label>
        <label className="block text-sm font-semibold text-white">
          Note
          <textarea value={note} onChange={(event) => setNote(event.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-white" rows={3} />
        </label>
        <div className="block text-sm font-semibold text-white">
          Payment proof
          <label className="mt-2 flex cursor-pointer items-center gap-3">
            <span className="btn-gold inline-flex rounded-full px-5 py-2.5 text-sm font-bold">
              Choose file
            </span>
            <span className="text-sm font-medium text-slate-300">
              {file ? file.name : "No file chosen"}
            </span>
            <input
              required
              type="file"
              accept="image/*,.pdf,application/pdf"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              className="sr-only"
            />
          </label>
        </div>
        {message ? <p className="text-sm font-semibold text-[#fb7185]">{message}</p> : null}
        <button type="submit" disabled={status === "saving"} className="btn-gold rounded-full px-5 py-2.5 text-sm font-bold disabled:opacity-60">
          {status === "saving" ? "Sending…" : "Send payment for review"}
        </button>
      </section>
    </form>
  );
}
