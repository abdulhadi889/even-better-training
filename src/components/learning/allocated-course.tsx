"use client";

import { CoursePlayer } from "@/components/learning/course-player";
import { studentMayOpen, useLearnerCourseAccess } from "@/lib/learner-access";
import type { ScormRecord } from "@/lib/scorm-library";

export function AllocatedCourse({
  record,
  learnerName,
}: {
  record: ScormRecord | null;
  learnerName: string;
}) {
  const access = useLearnerCourseAccess(record ? [record] : []);
  if (!record) {
    return <p className="text-sm text-[#cbbfae]">This course could not be found.</p>;
  }
  if (!access.ready) {
    return <p className="text-sm text-[#cbbfae]">Checking your course access…</p>;
  }
  if (!studentMayOpen(access, record.id)) {
    return (
      <div className="portal-panel px-6 py-14 text-center">
        <p className="font-heading text-2xl text-[#f4efe6]">This course is not allocated to you</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#cbbfae]">
          You can open a course after an admin or your organisation allocates it. Other courses unlock once your
          allocated courses are complete.
        </p>
      </div>
    );
  }
  return <CoursePlayer record={record} learnerName={learnerName} />;
}
