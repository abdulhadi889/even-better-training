"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listMyCertificates, type CertificateRecord } from "@/lib/learning-records";

export function CertificateList() {
  const [records, setRecords] = useState<CertificateRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listMyCertificates()
      .then(setRecords)
      .catch((cause: unknown) => {
        setRecords([]);
        setError(cause instanceof Error ? cause.message : "Certificates could not be loaded.");
      });
  }, []);

  if (!records) {
    return <p className="mt-6 text-sm text-[#cbbfae]">Loading certificates…</p>;
  }

  if (records.length === 0) {
    return (
      <div className="portal-panel mt-6 px-6 py-14 text-center">
        <p className="font-heading text-2xl text-[#f4efe6]">No certificates yet</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#cbbfae]">
          Finish a course to issue a completion certificate that can be verified.
        </p>
        {error ? <p className="mt-3 text-sm font-semibold text-rose-300">{error}</p> : null}
        <Link href="/student/courses" className="btn-gold mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-bold">
          Go to my courses
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {records.map((record) => (
        <article
          key={record.code}
          className="portal-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 className="font-heading text-lg text-[#f4efe6]">{record.courseTitle}</h2>
            <p className="mt-1 text-sm text-[#cbbfae]">
              {record.learnerName} · {record.issuedAt.slice(0, 10)} · {record.code}
            </p>
          </div>
          <Link
            href={`/certificate/${record.code}`}
            className="btn-gold inline-flex justify-center rounded-full px-5 py-2.5 text-sm font-bold"
          >
            Open certificate
          </Link>
        </article>
      ))}
    </div>
  );
}
