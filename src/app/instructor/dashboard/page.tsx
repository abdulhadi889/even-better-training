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
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">
        Trainer studio
      </p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Your learners</h1>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        Progress, grading, and course material for the people assigned to you.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card label="Assigned courses" value={String(stats.assignedCourses)} />
        <Card label="Active students" value={String(stats.activeStudents)} />
        <Card label="Pending grading" value={String(stats.pendingGrading)} />
      </div>

      <section className="portal-panel mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[#f4efe6]">Your students</h2>
          <Link href="/instructor/students" className="text-sm font-semibold text-[#e4c39a]">
            Manage all
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {demoTrainerStudents.slice(0, 4).map((student) => (
            <div
              key={student.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4a574]/15 pb-3 last:border-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="font-semibold text-[#f4efe6]">{student.name}</p>
                <p className="text-sm text-[#cbbfae]">
                  {student.course} · {student.progress}%
                </p>
                <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#b8884f] to-[#e4c39a]"
                    style={{ width: `${student.progress}%` }}
                  />
                </div>
              </div>
              <span className="rounded-full border border-[#d4a574]/30 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#f3e2c8] uppercase">
                {student.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="portal-panel mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[#f4efe6]">Recent lectures / SCORM</h2>
          <Link href="/instructor/scorm" className="text-sm font-semibold text-[#e4c39a]">
            Upload SCORM
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {demoLectures.slice(0, 4).map((lecture) => (
            <div
              key={lecture.id}
              className="flex items-center justify-between gap-3 border-b border-[#d4a574]/15 pb-3 text-sm last:border-0 last:pb-0"
            >
              <div>
                <p className="font-semibold text-[#f4efe6]">{lecture.title}</p>
                <p className="text-[#cbbfae]">{lecture.courseTitle}</p>
              </div>
              <span className="capitalize text-[#d4a574]">{lecture.status}</span>
            </div>
          ))}
        </div>
      </section>
    </PortalShell>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="portal-panel p-5">
      <p className="text-xs font-semibold tracking-wide text-[#cbbfae] uppercase">{label}</p>
      <p className="mt-2 font-heading text-3xl text-[#e4c39a]">{value}</p>
    </div>
  );
}
