import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { brand } from "@/config/brand";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { CpdClaimsNotice } from "@/components/marketing/cpd-claims-notice";
import { formatCpdLabel } from "@/lib/legal/disclaimers";
import { getCompletedCourses } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;
export const metadata: Metadata = { title: "Certificates & CPD Records" };

export default async function CertificatesPage() {
  const access = await requirePortalAccess("student");
  const completed = getCompletedCourses();

  return (
    <LearnerShell email={access.email} name={access.name}>
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        Home › My Dashboard › Certificates & CPD Records
      </nav>

      <h1 className="font-heading text-2xl font-bold text-[var(--eb-navy)]">
        Certificates & CPD Records
      </h1>
      <p className="mt-3 max-w-3xl text-base text-slate-600">
        Download individual course certificates or your full CPD summary. UK employers and care
        providers often ask for CPD evidence — keep these records safe.
      </p>

      <div className="mt-6">
        <CpdClaimsNotice compact />
      </div>

      <div className="mt-6 space-y-4">
        {completed.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="font-heading text-lg font-bold text-[var(--eb-navy)]">
              No completed courses yet
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Finish a course to unlock a completion certificate and CPD hour record.
            </p>
            <Link
              href="/student/courses"
              className={cn(
                buttonVariants(),
                "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
              )}
            >
              Go to my courses
            </Link>
          </div>
        ) : (
          completed.map((course) => (
            <article
              key={course.id}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-xs font-bold tracking-wide text-[var(--eb-amber)] uppercase">
                  {course.accreditation.join(" · ")}
                </p>
                <h2 className="mt-1 font-heading text-lg font-bold text-[var(--eb-navy)]">
                  {course.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Completed · {formatCpdLabel(course)} · ID format {brand.certificatePrefix}-…
                </p>
              </div>
              <button
                type="button"
                className={cn(
                  buttonVariants(),
                  "border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
                )}
              >
                <Download className="size-4" />
                Download certificate PDF
              </button>
            </article>
          ))
        )}
      </div>

      {completed.length > 0 ? (
        <button
          type="button"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-8 border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600",
          )}
        >
          <Download className="size-5" />
          Download Full CPD Summary Record
        </button>
      ) : null}

      <p className="mt-6 text-sm text-slate-500">
        <Link href="/cpd-certificates" className="font-bold text-[var(--eb-navy)] underline">
          CPD & certificate guidance
        </Link>
        {" · "}
        <Link href="/verify" className="font-bold text-[var(--eb-navy)] underline">
          Verify a certificate
        </Link>
        {" · "}
        <Link href="/faqs" className="font-bold text-[var(--eb-navy)] underline">
          Support & FAQ
        </Link>
      </p>
    </LearnerShell>
  );
}
