import type { Metadata } from "next";
import { BusinessPortalPage } from "@/lib/business-page";

export const instant = false;
export const metadata: Metadata = { title: "Insights" };

export default async function BusinessReportsPage() {
  return BusinessPortalPage({ view: "reports" });
}
