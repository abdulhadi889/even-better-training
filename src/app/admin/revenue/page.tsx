import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { demoRevenue, demoStats } from "@/data/lms-demo";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Revenue" };

export default async function AdminRevenuePage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="Revenue"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">Revenue</h1>
      <p className="mt-2 text-base text-slate-600">
        MRR £{demoStats.admin.mrrGbp.toLocaleString("en-GB")} · Month £
        {demoStats.admin.revenueMonthGbp.toLocaleString("en-GB")}
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-bold">Date</th>
              <th className="px-4 py-3 font-bold">Customer</th>
              <th className="px-4 py-3 font-bold">Plan</th>
              <th className="px-4 py-3 font-bold">Amount</th>
              <th className="px-4 py-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {demoRevenue.map((row) => (
              <tr key={row.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{row.date}</td>
                <td className="px-4 py-3 font-bold text-[var(--eb-navy)]">{row.customer}</td>
                <td className="px-4 py-3">{row.plan}</td>
                <td className="px-4 py-3">£{row.amountGbp.toLocaleString("en-GB")}</td>
                <td className="px-4 py-3 capitalize">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  );
}
