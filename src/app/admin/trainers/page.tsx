import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoTrainers } from "@/data/lms-demo";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Manage trainers" };

export default async function AdminTrainersPage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="Trainers"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">Manage trainers</h1>
      <p className="mt-2 text-base text-slate-600">
        Approve trainers, assign CPD courses, and monitor learner volumes.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-bold">Trainer</th>
              <th className="px-4 py-3 font-bold">Specialty</th>
              <th className="px-4 py-3 font-bold">Courses</th>
              <th className="px-4 py-3 font-bold">Students</th>
              <th className="px-4 py-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {demoTrainers.map((trainer) => (
              <tr key={trainer.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <p className="font-bold text-[var(--eb-navy)]">{trainer.name}</p>
                  <p className="text-slate-500">{trainer.email}</p>
                </td>
                <td className="px-4 py-3">{trainer.specialty}</td>
                <td className="px-4 py-3">{trainer.courses}</td>
                <td className="px-4 py-3">{trainer.students}</td>
                <td className="px-4 py-3 capitalize">{trainer.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  );
}
