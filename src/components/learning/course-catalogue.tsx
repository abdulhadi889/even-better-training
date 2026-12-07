import Link from "next/link";
import { formatCourseSize, type ScormRecord } from "@/lib/scorm-library";

export function CourseCatalogue({
  courses,
  error,
  uploadHref,
}: {
  courses: ScormRecord[];
  error: string | null;
  uploadHref: string;
}) {
  if (error) {
    return <p className="mt-6 text-sm font-semibold text-rose-300">{error}</p>;
  }

  if (courses.length === 0) {
    return (
      <div className="portal-panel mt-6 px-6 py-14 text-center">
        <p className="font-heading text-2xl text-[#f4efe6]">No courses yet</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#cbbfae]">
          Upload a SCORM package and it will appear here, and in every learner&apos;s course list.
        </p>
        <Link
          href={uploadHref}
          className="btn-gold mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-bold"
        >
          Open the SCORM library
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-4">
      {courses.map((course) => (
        <article key={course.id} className="portal-panel overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-[#0f766e] via-[#d4a574] to-[#e4c39a]" />
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#e4c39a] uppercase">
                SCORM {course.scormVersion || "1.2"} · {course.lessons?.length ?? 0} {course.lessons?.length === 1 ? "lesson" : "lessons"}
              </p>
              <span className="rounded-full border border-[#d4a574]/30 px-3 py-1 text-xs font-semibold text-[#f3e2c8]">
                {formatCourseSize(course.size)}
              </span>
            </div>
            <h2 className="mt-3 font-heading text-2xl text-[#f4efe6]">{course.title}</h2>
            {course.description ? (
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#cbbfae]">
                {course.description}
              </p>
            ) : null}
            <p className="mt-4 text-xs text-[#a89886]">
              Added {course.uploadedAt.slice(0, 10)} · {course.fileName}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
