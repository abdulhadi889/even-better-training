"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { findCertificate, type CertificateRecord } from "@/lib/learning-records";
import { CertificateQr } from "@/components/learning/certificate-qr";

export function CertificateSheet({ code }: { code: string }) {
  const [record, setRecord] = useState<CertificateRecord | null | undefined>(undefined);

  useEffect(() => {
    findCertificate(code)
      .then(setRecord)
      .catch(() => setRecord(null));
  }, [code]);

  if (record === undefined) {
    return <p className="certificate-sheet p-10 text-center">Loading certificate…</p>;
  }

  if (!record) {
    return (
      <main className="certificate-sheet mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-heading text-3xl">Certificate not found</h1>
        <p className="mt-3">This ID is not in the verification register.</p>
        <Link href="/verify" className="cert-green mt-6 inline-block font-bold underline">
          Verify another ID
        </Link>
      </main>
    );
  }

  const issued = new Date(record.issuedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="certificate-sheet min-h-svh px-4 py-10">
      <article className="mx-auto max-w-3xl bg-[#14332f] p-3 shadow-[0_16px_40px_rgba(20,25,23,0.18)] print:shadow-none">
        <div className="bg-[#d4a574] p-px">
          <div className="bg-[#fffdf8] px-8 py-12 sm:px-14">
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.logoSrc}
                alt={brand.name}
                width={560}
                height={170}
                className="h-auto w-full max-w-[18rem] object-contain sm:max-w-[22rem]"
              />
            </div>
            <p className="cert-gold mt-4 text-center text-[11px] font-bold tracking-[0.22em] uppercase">
              {brand.tradingAs}
            </p>
            <div className="mx-auto mt-5 h-px w-24 bg-[#d4a574]" />
            <h1 className="cert-green mt-5 text-center font-heading text-3xl sm:text-4xl">
              Certificate of completion
            </h1>
            <p className="mt-8 text-center text-base">This certifies that</p>
            <p className="mt-2 text-center font-heading text-4xl leading-tight">{record.learnerName}</p>
            <p className="mt-6 text-center text-base">has completed</p>
            <p className="cert-green mt-2 text-center font-heading text-2xl leading-snug">
              {record.courseTitle}
            </p>
            <div className="mx-auto mt-8 h-px w-16 bg-[#d4a574]" />
            <div className="mt-8 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
              <div className="text-center sm:text-left">
                <p className="text-sm">Issued {issued}</p>
                <p className="mt-1 font-mono text-sm tracking-wide">{record.code}</p>
                <p className="mx-auto mt-4 max-w-md text-[11px] leading-relaxed text-[#5c5346] sm:mx-0">
                  {brand.certificateDisclaimer}
                </p>
                <p className="mt-3 text-[11px] text-[#5c5346]">{brand.footerTradingNote}</p>
              </div>
              <div className="mx-auto text-center">
                <div className="border border-[#d4a574] p-1.5">
                  <CertificateQr value={`${brand.website}/verify?code=${record.code}`} />
                </div>
                <p className="cert-gold mt-2 text-[10px] font-bold tracking-[0.16em] uppercase">
                  Scan to verify
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
      <div className="mx-auto mt-6 flex max-w-3xl justify-center gap-4 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full bg-[#14332f] px-5 py-2 font-bold text-[#fffdf8]"
        >
          Print or save PDF
        </button>
        <Link
          href={`/verify?code=${record.code}`}
          className="rounded-full border border-[#14332f] px-5 py-2 font-bold text-[#14332f]"
        >
          Verification page
        </Link>
      </div>
    </main>
  );
}
