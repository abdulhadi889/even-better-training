import type { Metadata } from "next";
import Link from "next/link";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoMonthlyRevenue, demoRevenue, demoStats } from "@/data/lms-demo";
import { courses } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  const access = await requirePortalAccess("admin");
  const stats = demoStats.admin;
  const maxRevenue = Math.max(...demoMonthlyRevenue.map((m) => m.amount));

  return (
    <PortalShell
      product="Admin Console"
      title="Administration"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Students" value={String(stats.students)} />
        <Card label="Trainers" value={String(stats.trainers)} />
        <Card label="CPD courses" value={String(courses.length)} />
        <Card label="MRR" value={`£${stats.mrrGbp.toLocaleString("en-GB")}`} />
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[var(--eb-navy)]">Revenue overview</h2>
          <Link href="/admin/revenue" className="text-sm font-bold text-[var(--eb-amber)]">
            View all revenue
          </Link>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          This month: £{stats.revenueMonthGbp.toLocaleString("en-GB")} · Certificates issued:{" "}
          {stats.certificatesIssued}
        </p>
        <div className="mt-5 flex h-40 items-end gap-3">
          {demoMonthlyRevenue.map((row) => (
            <div key={row.month} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-md bg-[var(--eb-navy)]"
                style={{ height: `${(row.amount / maxRevenue) * 100}%` }}
                title={`£${row.amount.toLocaleString("en-GB")}`}
              />
              <span className="text-xs font-bold text-slate-500">{row.month}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg text-[var(--eb-navy)]">Manage platform</h2>
          <ul className="mt-4 space-y-2 text-base">
            <li>
              <Link className="font-bold text-[var(--eb-navy)] hover:underline" href="/admin/students">
                Manage students
              </Link>
            </li>
            <li>
              <Link className="font-bold text-[var(--eb-navy)] hover:underline" href="/admin/trainers">
                Manage trainers
              </Link>
            </li>
            <li>
              <Link className="font-bold text-[var(--eb-navy)] hover:underline" href="/admin/scorm">
                SCORM library & uploads
              </Link>
            </li>
            <li>
              <Link className="font-bold text-[var(--eb-navy)] hover:underline" href="/admin/courses">
                CPD course catalogue
              </Link>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg text-[var(--eb-navy)]">Latest payments</h2>
          <div className="mt-4 space-y-3">
            {demoRevenue.slice(0, 4).map((row) => (
              <div key={row.id} className="flex items-center justify-between gap-3 text-sm">
                <div>
                  <p className="font-bold text-[var(--eb-navy)]">{row.customer}</p>
                  <p className="text-slate-500">
                    {row.plan} · {row.date}
                  </p>
                </div>
                <p className="font-bold text-[var(--eb-navy)]">
                  £{row.amountGbp.toLocaleString("en-GB")}
                </p>
              </div>
            ))}
          </div>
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
