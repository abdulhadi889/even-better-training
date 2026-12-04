"use client";

import Link from "next/link";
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
    return (
      <main className="course-player grid place-items-center" style={{ gridTemplateColumns: "1fr" }}>
        <div className="text-center">
          <p className="font-heading text-2xl text-[#1c1915]">Course not found</p>
          <p className="mt-3 text-sm text-[#5c5346]">This course is not in the library.</p>
          <Link href="/student/courses" className="mt-4 inline-block font-bold text-[#8a5a12] underline">
            Back to my courses
          </Link>
        </div>
      </main>
    );
  }
  if (!access.ready) {
    return (
      <main className="course-player grid place-items-center bg-[#f7f4ee]" style={{ gridTemplateColumns: "1fr" }}>
        <p className="font-heading text-2xl text-[#1c1915]">Checking your course access…</p>
      </main>
    );
  }
  if (!studentMayOpen(access, record.id)) {
    return (
      <main className="course-player grid place-items-center bg-[#f7f4ee] px-6" style={{ gridTemplateColumns: "1fr" }}>
        <div className="text-center">
          <p className="font-heading text-2xl text-[#1c1915]">This course is not allocated to you</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#5c5346]">
            You can open a course after an admin or your organisation allocates it. Other courses unlock once your
            allocated courses are complete.
          </p>
          <Link href="/student/courses" className="mt-4 inline-block font-bold text-[#8a5a12] underline">
            Back to my courses
          </Link>
        </div>
      </main>
    );
  }
  return <CoursePlayer record={record} learnerName={learnerName} />;
}
