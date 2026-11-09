import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { courses } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Trainer courses" };

export default async function InstructorCoursesPage() {
  const access = await requirePortalAccess("instructor");
  const mine = courses.slice(0, 4);

  return (
    <PortalShell
      product="Trainer Studio"
      title="Courses"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">My courses</h1>
      <div className="mt-6 space-y-3">
        {mine.map((course) => (
          <article
            key={course.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-bold text-[var(--eb-amber)]">
              {course.accreditation.join(" · ")}
            </p>
            <h2 className="mt-1 font-heading text-lg text-[var(--eb-navy)]">{course.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {course.students} learners · {course.modules.length} modules
            </p>
          </article>
        ))}
      </div>
    </PortalShell>
  );
}
