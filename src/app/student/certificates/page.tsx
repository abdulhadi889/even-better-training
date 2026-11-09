import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { brand } from "@/config/brand";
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

      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">
        Certificates & CPD Records
      </h1>
      <p className="mt-3 max-w-3xl text-base text-slate-600">
        Download individual course certificates or your full CPD summary. UK employers and care
        providers often ask for CPD evidence — keep these records safe.
      </p>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-base text-amber-950">
        {brand.certificateDisclaimer}
      </div>

      <div className="mt-6 space-y-4">
        {completed.length === 0 ? (
          <p className="text-base text-slate-600">No completed courses yet.</p>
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
                <h2 className="mt-1 font-heading text-lg text-[var(--eb-navy)]">
                  {course.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Completed · {course.durationHours} CPD hours (indicative)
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

      <p className="mt-4 text-sm text-slate-500">
        Need help?{" "}
        <Link href="/faqs" className="font-bold text-[var(--eb-navy)] underline">
          Support & FAQ
        </Link>
      </p>
    </LearnerShell>
  );
}
