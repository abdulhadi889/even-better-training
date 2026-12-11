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
      <h1 className="font-heading text-2xl text-[#f4efe6]">Allocate courses</h1>
      <p className="mt-2 text-base text-[#cbbfae]">
        Tick the courses a worker or student needs and assign them together. They can open only
        allocated courses until those are finished, then enrol in further catalogue courses.
      </p>
      <AllocationDesk mode="trainer" />
    </PortalShell>
  );
}
