"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CourseAccessGate } from "@/components/learning/course-access-gate";
import { useLearnerCourseAccess } from "@/lib/learner-access";
import { listMyCertificates } from "@/lib/learning-records";
import type { ScormRecord } from "@/lib/scorm-library";

export function LearnerHome({ name, courses }: { name: string; courses: ScormRecord[] }) {
  const access = useLearnerCourseAccess(courses);
  const progress = access.progress;
  const [certificates, setCertificates] = useState(0);

  useEffect(() => {
    listMyCertificates()
      .then((certs) => setCertificates(certs.length))
      .catch(() => setCertificates(0));
  }, []);

  const visibleCourses = access.staff ? courses : access.assigned;
  const values = visibleCourses.map((course) => progress[`scorm:${course.id}`] ?? 0);
  const inProgress = values.filter((value) => value > 0 && value < 100).length;
  const resume =
    visibleCourses.find((course) => {
      const value = progress[`scorm:${course.id}`] ?? 0;
      return value > 0 && value < 100;
    }) ?? visibleCourses[0];

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">Learner portal</p>
      <section className="portal-panel mt-3 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[#0f766e] via-[#d4a574] to-[#e4c39a]" />
        <div className="p-6 sm:p-8">
          <h1 className="font-heading text-3xl text-[#f4efe6] sm:text-4xl">Welcome, {name}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#cbbfae]">
            {access.staff
              ? "You can open every course. Learners only see the courses allocated to them."
              : visibleCourses.length
                ? "These are the courses allocated to you. Finish them to enrol in other courses from the catalogue."
                : "No courses are allocated to you yet. They will appear here when an admin or your organisation assigns them."}
          </p>
          {resume ? (
            <Link
              href={`/student/learn/package/${resume.id}`}
              className="btn-gold mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-bold"
            >
              {(progress[`scorm:${resume.id}`] ?? 0) > 0 ? "Continue course" : "Start course"}
            </Link>
          ) : null}
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Courses" value={String(visibleCourses.length)} />
        <Stat label="In progress" value={String(inProgress)} />
        <Stat label="Certificates" value={String(certificates)} />
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-heading text-xl text-[#f4efe6]">Your courses</h2>
          <Link href="/student/courses" className="text-sm font-semibold text-[#e4c39a]">
            View all
          </Link>
        </div>
        <CourseAccessGate>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {visibleCourses.slice(0, 4).map((course) => {
              const value = progress[`scorm:${course.id}`] ?? 0;
              return (
                <article key={course.id} className="portal-panel p-5">
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#e4c39a] uppercase">
                    {course.lessons?.length ?? 0} {course.lessons?.length === 1 ? "lesson" : "lessons"}
                  </p>
                  <h3 className="mt-2 font-heading text-lg text-[#f4efe6]">{course.title}</h3>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-[#e4c39a]" style={{ width: `${value}%` }} />
                  </div>
                  <Link
                    href={`/student/learn/package/${course.id}`}
                    className="mt-4 inline-flex text-sm font-bold text-[#e4c39a]"
                  >
                    {value >= 100 ? "Review" : "Start course"} →
                  </Link>
                </article>
              );
            })}
          </div>
        </CourseAccessGate>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="portal-panel p-5">
      <p className="text-sm font-semibold text-[#cbbfae]">{label}</p>
      <p className="mt-2 font-heading text-4xl text-[#e4c39a]">{value}</p>
    </div>
  );
}
