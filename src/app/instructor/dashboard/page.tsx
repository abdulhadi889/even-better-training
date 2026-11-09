import type { Metadata } from "next";
import Link from "next/link";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoLectures, demoStats, demoTrainerStudents } from "@/data/lms-demo";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Trainer dashboard" };

export default async function InstructorDashboardPage() {
  const access = await requirePortalAccess("instructor");
  const stats = demoStats.trainer;

  return (
    <PortalShell
      product="Trainer Studio"
      title="Trainer dashboard"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <Card label="Assigned courses" value={String(stats.assignedCourses)} />
        <Card label="Active students" value={String(stats.activeStudents)} />
        <Card label="Pending grading" value={String(stats.pendingGrading)} />
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[var(--eb-navy)]">Your students</h2>
          <Link href="/instructor/students" className="text-sm font-bold text-[var(--eb-amber)]">
            Manage all
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {demoTrainerStudents.slice(0, 4).map((student) => (
            <div
              key={student.id}
              className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"
            >
              <div>
                <p className="font-bold text-[var(--eb-navy)]">{student.name}</p>
                <p className="text-sm text-slate-500">
                  {student.course} · {student.progress}%
                </p>
              </div>
              <span className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                {student.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[var(--eb-navy)]">Recent lectures / SCORM</h2>
          <Link href="/instructor/scorm" className="text-sm font-bold text-[var(--eb-amber)]">
            Upload SCORM
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {demoLectures.slice(0, 4).map((lecture) => (
            <div key={lecture.id} className="flex items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-bold text-[var(--eb-navy)]">{lecture.title}</p>
                <p className="text-slate-500">{lecture.courseTitle}</p>
              </div>
              <span className="capitalize text-slate-500">{lecture.status}</span>
            </div>
          ))}
        </div>
      </section>
    </PortalShell>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">{label}</p>
      <p className="mt-2 font-heading text-2xl text-[var(--eb-navy)]">{value}</p>
    </div>
  );
}
