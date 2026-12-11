import type { Metadata } from "next";
import Link from "next/link";
import { AllocationDesk } from "@/components/dashboard/allocation-desk";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { requirePortalAccess } from "@/lib/portal-access";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";
import { formatCourseSize } from "@/lib/scorm-library";

export const instant = false;
export const metadata: Metadata = { title: "Trainer dashboard" };

export default async function InstructorDashboardPage() {
  const [access, { courses }] = await Promise.all([requirePortalAccess("instructor"), listCatalogueCourses()]);

  return (
    <PortalShell
      product="Trainer Studio"
      title="Trainer dashboard"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">
        Trainer studio
      </p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Allocate training</h1>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        For organisations: assign courses to your workers or students. Learners only see what you
        allocate; when those are complete they can enrol in other catalogue courses.
      </p>

      <AllocationDesk mode="trainer" compact />
      <p className="mt-3 text-sm">
        <Link href="/instructor/students" className="font-semibold text-[#e4c39a]">
          Allocate courses to your learners
        </Link>
      </p>

      <section className="portal-panel mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[#f4efe6]">Recent lectures / SCORM</h2>
          <Link href="/instructor/scorm" className="text-sm font-semibold text-[#e4c39a]">
            Upload SCORM
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {courses.slice(0, 4).map((course) => (
            <div
              key={course.id}
              className="flex items-center justify-between gap-3 border-b border-[#d4a574]/15 pb-3 text-sm last:border-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="font-semibold text-[#f4efe6]">{course.title}</p>
                <p className="text-[#cbbfae]">SCORM {course.scormVersion || "1.2"} · {formatCourseSize(course.size)}</p>
              </div>
              <span className="shrink-0 text-[#d4a574]">Published</span>
            </div>
          ))}
          {!courses.length && <p className="text-sm text-[#cbbfae]">No courses uploaded yet.</p>}
        </div>
      </section>
    </PortalShell>
  );
}
