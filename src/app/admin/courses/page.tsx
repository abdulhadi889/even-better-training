import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { courses } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Admin courses" };

export default async function AdminCoursesPage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="Courses"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">CPD course catalogue</h1>
      <div className="mt-6 space-y-3">
        {courses.map((course) => (
          <article
            key={course.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-bold text-[var(--eb-amber)]">
              {course.accreditation.join(" · ")}
            </p>
            <h2 className="mt-1 font-heading text-lg text-[var(--eb-navy)]">{course.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {course.category} · {course.instructor} · {course.students} learners
            </p>
          </article>
        ))}
      </div>
    </PortalShell>
  );
}
