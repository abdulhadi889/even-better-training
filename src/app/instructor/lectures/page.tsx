import type { Metadata } from "next";
import Link from "next/link";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { requirePortalAccess } from "@/lib/portal-access";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";
import { formatCourseSize } from "@/lib/scorm-library";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;
export const metadata: Metadata = { title: "Lectures" };

export default async function InstructorLecturesPage() {
  const [access, { courses }] = await Promise.all([requirePortalAccess("instructor"), listCatalogueCourses()]);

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
        {courses.map((course) => (
          <article
            key={course.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="font-heading text-lg text-[var(--eb-navy)]">{course.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              SCORM {course.scormVersion || "1.2"} · {course.lessons?.length ?? 0} lessons · {formatCourseSize(course.size)}
            </p>
            {course.uploadedAt && (
              <p className="mt-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                Published · uploaded {new Date(course.uploadedAt).toLocaleDateString("en-GB")}
              </p>
            )}
          </article>
        ))}
        {!courses.length && <p className="text-sm text-slate-600">No courses uploaded yet.</p>}
      </div>
    </PortalShell>
  );
}
