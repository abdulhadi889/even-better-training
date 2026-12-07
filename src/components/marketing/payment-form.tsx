"use client";

import { useState } from "react";
import { bankTransfer, packageById, type StudyPackageId } from "@/config/packages";
import { submitPaymentProof } from "@/lib/payments";

/** Stays under the payment_proofs insert policy limit of 1,800,000 characters. */
const MAX_STORED = 1_750_000;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

/** What the file really is, from its first bytes; the name and the browser's type can lie. */
function sniff(head: Uint8Array) {
  const text = String.fromCharCode(...head.subarray(0, 12));
  if (text.startsWith("%PDF-")) return "pdf";
  if (head[0] === 0x89 && text.slice(1, 4) === "PNG") return "image";
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return "image";
  if (text.startsWith("GIF8")) return "image";
  if (text.startsWith("RIFF") && text.slice(8, 12) === "WEBP") return "image";
  if (text.startsWith("BM")) return "image";
  return null;
}

async function proofData(file: File) {
  if (file.size === 0) throw new Error("That file is empty. Choose the receipt again.");
  const kind = sniff(new Uint8Array(await file.slice(0, 12).arrayBuffer()));
  const namedPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (kind === "pdf") {
    if (file.size > 900_000) {
      throw new Error("That receipt is too large. Upload a screenshot, or a PDF under 900 KB.");
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = "";
    for (let index = 0; index < bytes.length; index += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    }
    return `data:application/pdf;base64,${btoa(binary)}`;
  }
  if (namedPdf) throw new Error("That file is not a real PDF. Upload the original receipt PDF or a screenshot.");
  if (/heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name)) {
    throw new Error("iPhone HEIC photos cannot be read here. Take a screenshot of the receipt (PNG or JPG) and upload that.");
  }
  if (kind !== "image") {
    throw new Error("Upload the receipt as a PNG, JPG, GIF, WebP or PDF. This file is not one of those, whatever its name says.");
  }
  if (file.size > MAX_IMAGE_BYTES) throw new Error("That image is larger than 15 MB. Upload a smaller screenshot.");
  return shrinkScreenshot(file);
}

async function shrinkScreenshot(file: File) {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This image is damaged and could not be opened. Take a new screenshot and upload that.");
  }
  const scale = Math.min(1, 1100 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("The screenshot could not be prepared.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  // Re-drawing keeps only the pixels, so nothing hidden in the original file is stored.
  const data = canvas.toDataURL("image/jpeg", 0.72);
  if (!data.startsWith("data:image/jpeg")) throw new Error("The screenshot could not be prepared.");
  return data;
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
      if (screenshot.length > MAX_STORED) {
        throw new Error("That receipt is too large to send. Upload a smaller screenshot.");
      }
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
              accept="image/png,image/jpeg,image/gif,image/webp,image/bmp,.pdf,application/pdf"
              onChange={(event) => {
                setFile(event.target.files?.[0] ?? null);
                setMessage("");
              }}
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
