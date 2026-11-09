import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoStudents } from "@/data/lms-demo";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Manage students" };

export default async function AdminStudentsPage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="Students"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">Manage students</h1>
      <p className="mt-2 text-base text-slate-600">
        View enrolments, progress, and account status for Jobcentre-referred and care learners.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-bold">Name</th>
              <th className="px-4 py-3 font-bold">Email</th>
              <th className="px-4 py-3 font-bold">Courses</th>
              <th className="px-4 py-3 font-bold">Progress</th>
              <th className="px-4 py-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {demoStudents.map((student) => (
              <tr key={student.id} className="border-t border-slate-100">
                <td className="px-4 py-3 font-bold text-[var(--eb-navy)]">{student.name}</td>
                <td className="px-4 py-3 text-slate-600">{student.email}</td>
                <td className="px-4 py-3">{student.enrolledCourses}</td>
                <td className="px-4 py-3">{student.progressAvg}%</td>
                <td className="px-4 py-3 capitalize">{student.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  );
}
