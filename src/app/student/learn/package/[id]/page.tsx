import type { Metadata } from "next";
import { AllocatedCourse } from "@/components/learning/allocated-course";
import { publishedCourses } from "@/data/published-courses";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Course" };

export default async function PackageLearnPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const access = await requirePortalAccess("student");
  const { id } = await params;
  const { courses } = await listCatalogueCourses();
  const record =
    courses.find((course) => course.id === id) ??
    publishedCourses.find((course) => course.id === id) ??
    null;

  return (
    <AllocatedCourse record={record} learnerName={access.name} />
  );
}
