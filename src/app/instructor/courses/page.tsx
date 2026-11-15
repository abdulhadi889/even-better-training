import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { CourseCatalogue } from "@/components/learning/course-catalogue";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Trainer courses" };

export default async function InstructorCoursesPage() {
  const access = await requirePortalAccess("instructor");
  const { courses, error } = await listCatalogueCourses();

  return (
    <PortalShell
      product="Trainer Studio"
      title="Courses"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">
        Trainer studio
      </p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Courses</h1>
      <p className="mt-3 max-w-2xl text-base text-[#cbbfae]">
        Packages in the library are the courses learners can open and complete.
      </p>
      <CourseCatalogue courses={courses} error={error} uploadHref="/instructor/scorm" />
    </PortalShell>
  );
}
