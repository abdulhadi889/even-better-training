import Link from "next/link";
import { cpdClaims } from "@/lib/legal/disclaimers";
import type { Course } from "@/types/course";
import { formatCpdLabel } from "@/lib/legal/disclaimers";
import { cn } from "@/lib/utils";

export function CpdClaimsNotice({
  course,
  className,
  compact = false,
}: {
  course?: Pick<Course, "durationHours" | "accreditation">;
  className?: string;
  compact?: boolean;
}) {
  const showCare =
    !course ||
    course.accreditation.some(
      (tag) => tag === "Skills for Care Aligned" || tag === "Mandatory Compliance",
    );

  return (
    <aside
      className={cn(
        "rounded-2xl border border-[#c6d4e8] bg-[#f0f5fb] p-5 text-sm leading-relaxed text-[var(--eb-navy)]",
        className,
      )}
      aria-label="Certificate and CPD claims"
    >
      <p className="font-heading text-base font-bold text-[var(--eb-navy)]">{cpdClaims.title}</p>
      {course ? (
        <p className="mt-2 font-bold text-[var(--eb-amber)]">{formatCpdLabel(course)}</p>
      ) : null}
      <p className="mt-2">{cpdClaims.summary}</p>
      {!compact ? (
        <>
          <p className="mt-3">{cpdClaims.ofqual}</p>
          <p className="mt-3">{cpdClaims.hoursPoints}</p>
          <p className="mt-3">{cpdClaims.accreditation}</p>
          {showCare ? (
            <>
              <p className="mt-3">{cpdClaims.skillsForCare}</p>
              <p className="mt-3">{cpdClaims.carePractice}</p>
            </>
          ) : null}
        </>
      ) : (
        <p className="mt-2 text-slate-700">
          Not Ofqual-regulated unless expressly stated.{" "}
          <Link href="/cpd-certificates" className="font-bold underline underline-offset-2">
            Read full CPD & certificate guidance
          </Link>
          .
        </p>
      )}
      {!compact ? (
        <p className="mt-4">
          <Link
            href="/cpd-certificates"
            className="font-bold text-[var(--eb-sky)] underline underline-offset-2"
          >
            Full CPD & certificate guidance
          </Link>
        </p>
      ) : null}
    </aside>
  );
}

export function CpdMetaChips({
  course,
}: {
  course: Pick<Course, "durationHours" | "lessons" | "instructor" | "difficulty">;
}) {
  return (
    <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <MetaChip label="CPD hours" value={`${course.durationHours} (indicative)`} />
      <MetaChip label="CPD points" value={`${course.durationHours} (1:1 convention)`} />
      <MetaChip label="Lessons" value={String(course.lessons)} />
      <MetaChip label="Trainer" value={course.instructor} />
    </dl>
  );
}

function MetaChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <dt className="text-xs font-bold tracking-wide text-slate-500 uppercase">{label}</dt>
      <dd className="mt-1 text-sm font-bold text-[var(--eb-navy)]">{value}</dd>
    </div>
  );
}
