import type { Metadata } from "next";
import { AllocationDesk } from "@/components/dashboard/allocation-desk";
import { PortalShell } from "@/components/dashboard/portal-shell";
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
      <h1 className="font-heading text-2xl text-[#f4efe6]">Manage trainers</h1>
      <p className="mt-2 text-base text-[#cbbfae]">
        Approve trainers, assign courses, and monitor learner volumes.
      </p>
      <AllocationDesk mode="admin" />
    </PortalShell>
  );
}
