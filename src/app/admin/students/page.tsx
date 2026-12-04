import type { Metadata } from "next";
import { AllocationDesk } from "@/components/dashboard/allocation-desk";
import { PortalShell } from "@/components/dashboard/portal-shell";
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
      <h1 className="font-heading text-2xl text-[#f4efe6]">Manage students</h1>
      <p className="mt-2 text-base text-[#cbbfae]">
        View enrolments, progress, and account status for Jobcentre-referred and care learners.
      </p>
      <AllocationDesk mode="admin" />
    </PortalShell>
  );
}
