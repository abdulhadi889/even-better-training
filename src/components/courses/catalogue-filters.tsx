"use client";

import Link from "next/link";
import { publishedCourses } from "@/data/published-courses";
import { packageById } from "@/config/packages";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const singleCourse = packageById("single");

/** Learner-facing summary. Upload jargon such as "SCORM" stays off the public cards. */
function publicBlurb(description: string) {
  const cleaned = description
    .replace(/\bscorm\b/gi, "")
    .replace(/\s+/g, " ")
    .replace(/\s*·\s*/g, " · ")
    .trim();
  if (!cleaned) {
    return "Study online in your own time. A certificate is ready when you finish.";
  }
  return cleaned;
}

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

export function CatalogueFilters({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const light = variant === "light";
  const moduleCount = (count: number) => `${count} ${count === 1 ? "module" : "modules"}`;

  if (courses.length === 0) {
    return (
      <div
        className={cn(
          "rounded-[1.75rem] border-dashed px-6 py-14 text-center",
          light ? "border border-[#d5deea] bg-white" : "glass-panel",
        )}
      >
        <p className={cn("font-heading text-xl font-bold", light ? "text-[#1a2744]" : "text-white")}>
          No courses yet
        </p>
        <p className={cn("mx-auto mt-3 max-w-lg text-sm leading-relaxed", light ? "text-[#4b5a70]" : "text-slate-400")}>
          New courses will appear here when they are published. Ask us if you need a course for your team.
        </p>
        <Link
          href="/contact"
          className={cn(
            buttonVariants(),
            "mt-6 border-0 font-bold",
            light
              ? "bg-[#5b4fc7] text-white hover:bg-[#4c41b3]"
              : "bg-[var(--eb-amber)] text-slate-950 hover:bg-amber-400",
          )}
        >
          Contact us
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        {courses.map((course) => {
          const modules = course.lessons?.length ?? 0;
          return (
            <article
              key={course.id}
              className={cn(
                "group flex flex-col rounded-[1.5rem] p-6 transition-colors",
                light
                  ? "border border-[#d5deea] bg-white text-[#1a2744] shadow-[0_8px_24px_rgba(20,28,45,0.06)]"
                  : "glass-panel",
              )}
            >
              <h2
                className={cn(
                  "font-heading text-xl font-bold",
                  light ? "text-[#1a2744]" : "text-white transition group-hover:text-amber-200",
                )}
              >
                {course.title.replace(/\bscorm\b/gi, "").trim()}
              </h2>
              <p className={cn("mt-2 line-clamp-3 text-base leading-relaxed", light ? "text-[#4b5a70]" : "text-slate-400")}>
                {publicBlurb(course.description)}
              </p>
              <p className={cn("mt-4 text-xs font-bold tracking-[0.14em] uppercase", light ? "text-[#8a94a6]" : "text-slate-500")}>
                {moduleCount(modules)}
              </p>
              <p className="mt-4 flex flex-wrap items-end gap-3">
                <span className="rounded-full bg-[#9f1239] px-2.5 py-1 text-xs font-bold text-white">
                  {singleCourse.saveLabel}
                </span>
                {singleCourse.compareAtLabel ? (
                  <span className={cn("text-sm font-semibold line-through", light ? "text-[#8a94a6]" : "text-slate-500")}>
                    {singleCourse.compareAtLabel}
                  </span>
                ) : null}
                <span className={cn("font-heading text-2xl font-bold", light ? "text-[#1a2744]" : "text-[#e4c39a]")}>
                  {singleCourse.priceLabel}
                </span>
              </p>
              <Link
                href={`/login?next=${encodeURIComponent("/student/courses")}`}
                className={cn(
                  buttonVariants(),
                  "mt-5 border-0 font-bold",
                  light
                    ? "bg-[#1a2744] text-white hover:bg-[#243656]"
                    : "bg-[var(--eb-amber)] text-slate-950 hover:bg-amber-400",
                )}
              >
                Sign in to start
              </Link>
            </article>
          );
        })}
      </div>
      <p className={cn("mt-8 text-center text-sm", light ? "text-[#4b5a70]" : "text-slate-500")}>
        {courses.length} {courses.length === 1 ? "course" : "courses"} · {singleCourse.priceLabel} each
        {singleCourse.compareAtLabel ? ` (usually ${singleCourse.compareAtLabel})` : ""}
      </p>
    </div>
  );
}
