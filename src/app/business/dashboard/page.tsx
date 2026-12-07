import type { Metadata } from "next";
import { BusinessPortalPage } from "@/lib/business-page";

export const instant = false;
export const metadata: Metadata = { title: "Overview" };

export default async function BusinessDashboardPage() {
  return BusinessPortalPage({ view: "overview" });
}
