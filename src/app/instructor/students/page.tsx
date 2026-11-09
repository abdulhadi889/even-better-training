import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoTrainerStudents } from "@/data/lms-demo";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Manage students" };

export default async function InstructorStudentsPage() {
  const access = await requirePortalAccess("instructor");

  return (
    <PortalShell
      product="Trainer Studio"
      title="Students"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">Manage students</h1>
      <p className="mt-2 text-base text-slate-600">
        Track learner progress across your assigned CPD courses.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-bold">Student</th>
              <th className="px-4 py-3 font-bold">Course</th>
              <th className="px-4 py-3 font-bold">Progress</th>
              <th className="px-4 py-3 font-bold">Last lesson</th>
              <th className="px-4 py-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {demoTrainerStudents.map((student) => (
              <tr key={student.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <p className="font-bold text-[var(--eb-navy)]">{student.name}</p>
                  <p className="text-slate-500">{student.email}</p>
                </td>
                <td className="px-4 py-3">{student.course}</td>
                <td className="px-4 py-3">{student.progress}%</td>
                <td className="px-4 py-3">{student.lastLesson}</td>
                <td className="px-4 py-3 capitalize">{student.status.replace("_", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  );
}
