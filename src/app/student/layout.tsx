import type { ReactNode } from "react";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;

export default async function StudentLayout({ children }: { children: ReactNode }) {
  const access = await requirePortalAccess("student");
  return (
    <LearnerShell email={access.email} name={access.name}>
      {children}
    </LearnerShell>
  );
}
