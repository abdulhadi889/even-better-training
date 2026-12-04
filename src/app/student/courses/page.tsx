import type { Metadata } from "next";
import { CourseLibrary } from "@/components/learning/course-library";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";

export const instant = false;
export const metadata: Metadata = { title: "My courses" };

export default async function MyCoursesPage() {
  const { courses, error } = await listCatalogueCourses();

  return (
    <>
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">Learning</p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">My courses</h1>
      <p className="mt-3 max-w-2xl text-base text-[#cbbfae]">
        These are the courses allocated to you by your organisation or trainer. Complete them to
        unlock enrolment in other catalogue courses.
      </p>
      <CourseLibrary courses={courses} error={error} />
    </>
  );
}
