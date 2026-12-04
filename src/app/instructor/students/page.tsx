import type { Metadata } from "next";
import { AllocationDesk } from "@/components/dashboard/allocation-desk";
import { PortalShell } from "@/components/dashboard/portal-shell";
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
      <h1 className="font-heading text-2xl text-[#f4efe6]">Manage students</h1>
      <p className="mt-2 text-base text-[#cbbfae]">
        Allocate your organisation’s courses and track each learner’s progress.
      </p>
      <AllocationDesk mode="trainer" />
    </PortalShell>
  );
}
