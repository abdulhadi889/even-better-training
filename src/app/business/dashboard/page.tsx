import type { Metadata } from "next";
import { PortalPlaceholder } from "@/components/dashboard/portal-placeholder";

export const metadata: Metadata = { title: "Business dashboard" };

export default function BusinessDashboardPage() {
  return (
    <PortalPlaceholder
      product="Employer Portal"
      title="Corporate training portal"
      phase={8}
      description="Organisation admins will manage employees, assignments, and reports from this portal."
    />
  );
}
