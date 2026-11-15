"use client";

import { useEffect, useState } from "react";
import { listEnquiries, type Enquiry } from "@/lib/enquiries";

export function EnquiryList() {
  const [rows, setRows] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listEnquiries()
      .then(setRows)
      .catch((cause: unknown) => {
        setRows([]);
        setError(cause instanceof Error ? cause.message : "Enquiries could not be loaded.");
      });
  }, []);

  return (
    <div>
      <h1 className="font-heading text-3xl text-[#f4efe6]">Enquiries</h1>
      <p className="mt-2 text-[#cbbfae]">
        Messages from the contact form, trainer applications, and newsletter.
      </p>
      {error ? <p className="mt-4 text-sm font-semibold text-[#fb7185]">{error}</p> : null}
      {!rows ? <p className="mt-6 text-sm text-[#cbbfae]">Loading…</p> : null}
      {rows && rows.length === 0 ? (
        <p className="portal-panel mt-6 p-6 text-[#cbbfae]">No enquiries yet.</p>
      ) : null}
      <div className="mt-6 space-y-4">
        {rows?.map((row) => (
          <article key={row.id} className="portal-panel p-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#d4a574] uppercase">
              {row.kind} · {row.createdAt.slice(0, 10)}
            </p>
            <h2 className="mt-2 font-heading text-xl text-[#f4efe6]">{row.subject}</h2>
            <p className="mt-1 text-sm text-[#cbbfae]">
              {row.name} · {row.email}
            </p>
            <p className="mt-3 whitespace-pre-wrap text-sm text-[#f4efe6]">{row.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
