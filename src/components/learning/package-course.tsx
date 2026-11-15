"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { CompleteCourse } from "@/components/learning/complete-course";
import { downloadCloudScorm } from "@/lib/scorm-cloud";
import { formatCourseSize, type ScormRecord } from "@/lib/scorm-library";

export function PackageCourse({
  record,
  learnerName,
}: {
  record: ScormRecord | null;
  learnerName: string;
}) {
  if (!record) {
    return (
      <div className="portal-panel px-6 py-14 text-center">
        <p className="font-heading text-2xl text-[#f4efe6]">Course not found</p>
        <p className="mt-3 text-sm text-[#cbbfae]">This course is not in the library.</p>
        <Link href="/student/courses" className="btn-gold mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-bold">
          Back to courses
        </Link>
      </div>
    );
  }

  const lessons = record.lessons ?? [];

  return (
    <div>
      <Link href="/student/courses" className="text-sm font-semibold text-[#e4c39a] hover:text-[#f3e2c8]">
        ← My courses
      </Link>

      <div className="mt-5 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#e4c39a] uppercase">
            Course · SCORM {record.scormVersion || "1.2"}
          </p>
          <h1 className="mt-2 font-heading text-4xl leading-tight text-[#f4efe6]">{record.title}</h1>
          {record.description ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#cbbfae]">{record.description}</p>
          ) : null}

          <h2 className="mt-10 font-heading text-xl text-[#f4efe6]">Lessons</h2>
          {lessons.length === 0 ? (
            <p className="mt-3 text-sm text-[#cbbfae]">This package has no lesson list.</p>
          ) : (
            <ol className="mt-4 space-y-3">
              {lessons.map((lesson, index) => (
                <li key={`${lesson}-${index}`} className="portal-panel flex items-center gap-4 px-4 py-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#d4a574]/15 font-heading text-sm text-[#e4c39a]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold text-[#f4efe6]">{lesson}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <aside className="portal-panel p-5 xl:sticky xl:top-6">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#e4c39a] uppercase">This course</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#a89886]">Lessons</dt>
              <dd className="font-semibold text-[#f4efe6]">{lessons.length}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#a89886]">Package</dt>
              <dd className="font-semibold text-[#f4efe6]">{formatCourseSize(record.size)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#a89886]">Format</dt>
              <dd className="font-semibold text-[#f4efe6]">SCORM {record.scormVersion || "1.2"}</dd>
            </div>
          </dl>
          {record.storagePath ? (
            <button
              type="button"
              onClick={() => downloadCloudScorm(record.storagePath!, record.fileName)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4a574]/40 px-4 py-2.5 text-sm font-bold text-[#f4efe6] hover:bg-[#d4a574]/10"
            >
              <Download className="size-4" />
              Download course
            </button>
          ) : null}
          <div className="mt-6 border-t border-[#d4a574]/20 pt-6">
            <CompleteCourse
              courseKey={`scorm:${record.id}`}
              courseTitle={record.title}
              learnerName={learnerName}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
