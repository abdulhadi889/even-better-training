"use client";

import { useState } from "react";
import Link from "next/link";
import { completeCourse, type CertificateRecord } from "@/lib/learning-records";

export function CompleteCourse({
  courseKey,
  courseTitle,
  learnerName,
  locked = false,
  light = false,
}: {
  courseKey: string;
  courseTitle: string;
  learnerName: string;
  locked?: boolean;
  light?: boolean;
}) {
  const [record, setRecord] = useState<CertificateRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (record) {
    return (
      <div>
        <p className={`text-[11px] font-bold tracking-[0.18em] uppercase ${light ? "text-[#14332f]" : "text-[#8fd0c4]"}`}>
          Certificate issued
        </p>
        <p className={`mt-2 font-heading text-lg ${light ? "text-[#1c1915]" : "text-[#f4efe6]"}`}>{record.code}</p>
        <p className={`mt-2 text-sm leading-relaxed ${light ? "text-[#5c5346]" : "text-[#cbbfae]"}`}>
          {record.learnerName} completed {record.courseTitle}.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Link
            href={`/certificate/${record.code}`}
            className="btn-gold inline-flex justify-center rounded-full px-4 py-2.5 text-sm font-bold"
          >
            Open certificate
          </Link>
          <Link
            href={`/verify?code=${record.code}`}
            className="inline-flex justify-center rounded-full border border-[#d4a574]/40 px-4 py-2.5 text-sm font-bold text-[#f4efe6]"
          >
            Verification page
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className={`font-heading text-lg ${light ? "text-[#1c1915]" : "text-[#f4efe6]"}`}>Finish and certify</p>
      <p className={`mt-2 text-sm leading-relaxed ${light ? "text-[#5c5346]" : "text-[#cbbfae]"}`}>
        {locked
          ? "Finish every module to issue your certificate."
          : "Your progress is saved. Issue the certificate when every module is complete."}
      </p>
      {error ? <p className="mt-3 text-sm font-semibold text-rose-300">{error}</p> : null}
      <button
        type="button"
        disabled={busy || locked}
        onClick={() => {
          setBusy(true);
          setError(null);
          completeCourse({ courseKey, courseTitle, learnerName })
            .then(setRecord)
            .catch((cause: unknown) => {
              setError(cause instanceof Error ? cause.message : "The certificate could not be issued.");
            })
            .finally(() => setBusy(false));
        }}
        className="btn-gold mt-4 w-full rounded-full px-4 py-2.5 text-sm font-bold disabled:opacity-60"
      >
        {busy ? "Issuing certificate…" : locked ? "Complete the modules first" : "Issue certificate"}
      </button>
    </div>
  );
}
