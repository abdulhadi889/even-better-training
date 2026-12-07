"use client";

import Link from "next/link";
import { publishedCourses } from "@/data/published-courses";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Courses moved from Bundles into EBT for testing. The public site lists only these. */
const frontCourseTitles = new Set([
  "Can I be a Hotel Porter or Events Assistant?",
  "Can I Succeed at a Job Interview?",
  "Getting Work Ready: CVs, Applications and Interviews",
  "Food Safety — Safe Food Handling for Care & Catering",
  "Safeguarding Adults in Care — Levels 1, 2 & 3 Complete",
  "Life Dysmorphia: Module 1 - What Is Life Dysmorphia & Why Do We Feel This Way?",
  "Mental Health Awareness — Recognising Signs & Supporting Others",
  "Understanding OCD: Awareness & Support",
  "Understanding Self-Harm: Awareness & Safe Support",
  "PACE - Module 6 - PACE Through the Residential Day",
  "PACE in Residential Childcare: Relational Practice",
  "PACE Module 5 - Empathy: Being With Before Fixing",
  "Life Skills for Independence",
  "PBS Module 2 - Behaviour as Communication: Functions and ABC Observation",
  "PBS Module 6 - Responding in the Moment: Low-Arousal De-Escalation",
]);

const courses = publishedCourses.filter((course) => frontCourseTitles.has(course.title));

export function CatalogueFilters() {
  if (courses.length === 0) {
    return (
      <div className="glass-panel rounded-[1.75rem] border-dashed px-6 py-14 text-center">
        <p className="font-heading text-xl font-bold text-white">No courses yet</p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
          Previous catalogue courses have been removed. New courses must be uploaded as a SCORM
          zip bundle from the Admin or Trainer SCORM library.
        </p>
        <Link
          href="/admin/scorm"
          className={cn(
            buttonVariants(),
            "mt-6 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
          )}
        >
          Upload a course bundle
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="grid min-h-[28rem] gap-5 md:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.id}
            className="group glass-panel rounded-[1.5rem] p-6 transition-colors"
          >
            <h2 className="font-heading text-xl font-bold text-white transition group-hover:text-amber-200">
              {course.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-400">
              {course.description || "SCORM course bundle ready to start after enrolment."}
            </p>
            <p className="mt-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
              {course.lessons?.length ?? 0} {course.lessons?.length === 1 ? "module" : "modules"} · Bundle package
            </p>
            <p className="mt-4 flex flex-wrap items-end gap-3">
              <span className="rounded-full bg-[#9f1239] px-2.5 py-1 text-xs font-bold text-white">
                Christmas · 50% off
              </span>
              <span className="text-sm font-semibold text-slate-500 line-through">£10</span>
              <span className="font-heading text-2xl font-bold text-[#e4c39a]">£5</span>
            </p>
            <Link
              href={`/login?next=${encodeURIComponent("/student/courses")}`}
              className={cn(
                buttonVariants(),
                "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
              )}
            >
              Sign in to start
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Showing {courses.length} uploaded course {courses.length === 1 ? "bundle" : "bundles"}
      </p>
    </div>
  );
}
