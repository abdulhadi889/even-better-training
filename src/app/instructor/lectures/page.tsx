import type { Metadata } from "next";
import Link from "next/link";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoLectures } from "@/data/lms-demo";
import { requirePortalAccess } from "@/lib/portal-access";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;
export const metadata: Metadata = { title: "Lectures" };

export default async function InstructorLecturesPage() {
  const access = await requirePortalAccess("instructor");

  return (
    <PortalShell
      product="Trainer Studio"
      title="Lectures"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-2xl text-[var(--eb-navy)]">Lectures</h1>
        <Link
          href="/instructor/scorm"
          className={cn(
            buttonVariants(),
            "border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
          )}
        >
          Upload lecture / SCORM
        </Link>
      </div>
      <div className="mt-6 space-y-3">
        {demoLectures.map((lecture) => (
          <article
            key={lecture.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="font-heading text-lg text-[var(--eb-navy)]">{lecture.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {lecture.courseTitle} · {lecture.durationMin} min · {lecture.views} views
            </p>
            <p className="mt-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
              {lecture.status} · uploaded {lecture.uploadedAt}
            </p>
          </article>
        ))}
      </div>
    </PortalShell>
  );
}
