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
    const waitingOnAllocated = access.assigned.length === 0;
    return (
      <main className="course-player grid place-items-center bg-[#f7f4ee] px-6" style={{ gridTemplateColumns: "1fr" }}>
        <div className="text-center">
          <p className="font-heading text-2xl text-[#1c1915]">
            {waitingOnAllocated ? "This course is not allocated to you" : "Finish your allocated courses first"}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#5c5346]">
            {waitingOnAllocated
              ? "A trainer or organisation must allocate a course before you can open it. Ask them to assign training to your email."
              : "Complete every course allocated to you, then you can enrol in other catalogue courses."}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <Link href="/student/courses" className="font-bold text-[#8a5a12] underline">
              My allocated courses
            </Link>
            {!waitingOnAllocated ? (
              <Link href="/student/catalogue" className="font-bold text-[#8a5a12] underline">
                Enrol in more courses
              </Link>
            ) : null}
          </div>
        </div>
      </main>
    );
  }
  return <CoursePlayer record={record} learnerName={learnerName} />;
}
