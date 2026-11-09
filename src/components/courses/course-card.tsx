import Link from "next/link";
import { Clock, Star, Users } from "lucide-react";
import type { Course } from "@/types/course";
import { getCategoryColor } from "@/config/colors";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CourseCard({ course }: { course: Course }) {
  const color = getCategoryColor(course.categorySlug);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div
        className="relative flex h-36 items-end p-4"
        style={{
          background: `linear-gradient(135deg, ${color.from} 0%, ${color.to} 100%)`,
        }}
      >
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-[var(--eb-navy)]">
          {course.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap gap-2">
          {course.accreditation?.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-[var(--eb-amber)]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-600">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 font-bold">{course.difficulty}</span>
          <span className="inline-flex items-center gap-1 font-bold">
            <Clock className="size-3.5" />
            {course.durationHours}h
          </span>
        </div>
        <h3 className="font-heading text-lg text-[var(--eb-navy)]">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-base leading-relaxed text-slate-600">
          {course.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
          <div className="flex items-center gap-3 text-slate-600">
            <span className="inline-flex items-center gap-1 font-bold">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              {course.rating}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="size-3.5" />
              {course.students.toLocaleString("en-GB")}
            </span>
          </div>
        </div>
        <Link
          href={`/courses/${course.slug}`}
          className={cn(
            buttonVariants(),
            "mt-4 w-full justify-center border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
          )}
        >
          View course
        </Link>
      </div>
    </article>
  );
}
