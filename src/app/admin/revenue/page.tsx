import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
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
      <h1 className="font-heading text-2xl text-[#f4efe6]">Revenue</h1>
      <p className="mt-2 text-base text-[#cbbfae]">MRR £0 · This month £0</p>
      <div className="portal-panel mt-6 px-6 py-12 text-center">
        <p className="font-semibold text-[#f4efe6]">No payments yet</p>
        <p className="mt-2 text-sm text-[#cbbfae]">Paid enrolments will be listed here.</p>
      </div>
    </PortalShell>
  );
}
