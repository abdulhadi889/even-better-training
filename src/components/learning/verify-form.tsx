"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { brand } from "@/config/brand";
import { findCertificate, type CertificateRecord } from "@/lib/learning-records";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function VerifyForm() {
  const params = useSearchParams();
  const [code, setCode] = useState(params.get("code") ?? "");
  const [record, setRecord] = useState<CertificateRecord | null>(null);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function lookup(value: string) {
    setBusy(true);
    setError(null);
    setMissing(false);
    setRecord(null);
    findCertificate(value)
      .then((found) => {
        setRecord(found);
        setMissing(!found);
      })
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : "Verification could not be completed.");
      })
      .finally(() => setBusy(false));
  }

  return (
    <div>
      <form
        className="glass-panel space-y-4 rounded-[1.75rem] p-6 sm:p-8"
        onSubmit={(event) => {
          event.preventDefault();
          lookup(code);
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="certificateId" className="text-slate-200">
            Certificate ID
          </Label>
          <Input
            id="certificateId"
            name="certificateId"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder={`${brand.certificatePrefix}-XXXX-XXXX`}
            autoComplete="off"
            required
            className="h-12 border-white/15 bg-white/5 text-white placeholder:text-slate-500"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className={cn(
            buttonVariants({ size: "lg" }),
            "w-full justify-center border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
          )}
        >
          {busy ? "Checking…" : "Verify certificate"}
        </button>
      </form>

      {error ? <p className="mt-4 text-sm font-semibold text-rose-300">{error}</p> : null}
      {missing ? (
        <p className="mt-4 rounded-2xl border border-rose-400/40 bg-rose-950/40 p-4 text-sm text-rose-100">
          No certificate matches that ID. Check the characters and try again.
        </p>
      ) : null}
      {record ? (
        <div className="mt-4 rounded-2xl border border-emerald-400/40 bg-emerald-950/40 p-5 text-emerald-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brand.logoSrc}
            alt={brand.name}
            width={280}
            height={85}
            className="mb-4 h-10 w-auto object-contain brightness-0 invert"
          />
          <p className="text-xs font-bold tracking-[0.16em] text-emerald-300 uppercase">Verified</p>
          <p className="mt-2 font-heading text-xl">{record.courseTitle}</p>
          <p className="mt-2 text-sm">
            {record.learnerName} · issued {record.issuedAt.slice(0, 10)}
          </p>
          <p className="mt-2 font-mono text-sm">{record.code}</p>
          <Link href={`/certificate/${record.code}`} className="mt-3 inline-block text-sm font-bold text-amber-200 underline">
            Open the certificate
          </Link>
        </div>
      ) : null}
    </div>
  );
}
