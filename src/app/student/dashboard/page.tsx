import type { Metadata } from "next";
import { LearnerHome } from "@/components/learning/learner-home";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Learner dashboard" };

export default async function StudentDashboardPage() {
  const access = await requirePortalAccess("student");
  const { courses } = await listCatalogueCourses();

  return <LearnerHome name={access.name} courses={courses} />;
}
