import type { Metadata } from "next";
import { BusinessPortalPage } from "@/lib/business-page";

export const instant = false;
export const metadata: Metadata = { title: "Overview" };

export default function BusinessDashboardPage() {
  return <BusinessPortalPage view="overview" />;
}
