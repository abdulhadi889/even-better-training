"use client";

import { useState } from "react";
import { Upload, FileArchive, CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const demoLibrary = [
  {
    id: "scorm_1",
    title: "Safeguarding Adults Awareness.zip",
    provider: "External CPD partner",
    status: "Ready",
    uploadedAt: "2026-10-12",
  },
  {
    id: "scorm_2",
    title: "Infection Prevention Control.zip",
    provider: "Skills for Care pack",
    status: "Ready",
    uploadedAt: "2026-10-18",
  },
  {
    id: "scorm_3",
    title: "Moving Handling Awareness.zip",
    provider: "Licensed supplier",
    status: "Processing",
    uploadedAt: "2026-11-02",
  },
];

export function ScormUploader({ title }: { title: string }) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl text-[var(--eb-navy)]">{title}</h2>
        <p className="mt-2 text-base text-slate-600">
          Upload licensed SCORM packages from partner companies. Packages are stored for course
          assignment — no autoplay, learner starts content when ready.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="course-title">Course title</Label>
            <Input id="course-title" placeholder="e.g. Safeguarding Adults Awareness" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="accreditation">Accreditation tag</Label>
            <Input id="accreditation" placeholder="CPD-Accredited / Skills for Care Aligned" />
          </div>
        </div>

        <label
          htmlFor="scorm-file"
          className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center hover:border-[var(--eb-amber)] hover:bg-orange-50"
        >
          <Upload className="size-8 text-[var(--eb-amber)]" />
          <span className="mt-3 text-base font-bold text-[var(--eb-navy)]">
            Choose SCORM .zip file
          </span>
          <span className="mt-1 text-sm text-slate-500">
            SCORM 1.2 / 2004 packages from partner suppliers
          </span>
          <input
            id="scorm-file"
            type="file"
            accept=".zip,application/zip"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              setFileName(file?.name ?? null);
              setSaved(false);
            }}
          />
        </label>

        {fileName ? (
          <p className="mt-3 flex items-center gap-2 text-sm font-bold text-[var(--eb-navy)]">
            <FileArchive className="size-4" />
            {fileName}
          </p>
        ) : null}

        <button
          type="button"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
          )}
          onClick={() => setSaved(true)}
          disabled={!fileName}
        >
          Upload SCORM package
        </button>

        {saved ? (
          <p className="mt-3 flex items-center gap-2 text-sm font-bold text-[var(--eb-completed)]">
            <CheckCircle2 className="size-4" />
            Demo upload recorded — package queued for packaging into a CPD course.
          </p>
        ) : null}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="font-heading text-lg text-[var(--eb-navy)]">SCORM library</h3>
        <div className="mt-4 divide-y divide-slate-100">
          {demoLibrary.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-bold text-[var(--eb-navy)]">{item.title}</p>
                <p className="text-sm text-slate-500">
                  {item.provider} · Uploaded {item.uploadedAt}
                </p>
              </div>
              <span
                className={cn(
                  "text-sm font-bold",
                  item.status === "Ready"
                    ? "text-[var(--eb-completed)]"
                    : "text-[var(--eb-progress)]",
                )}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
