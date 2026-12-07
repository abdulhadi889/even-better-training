import type { Metadata } from "next";
import { BusinessPortalPage } from "@/lib/business-page";

export const instant = false;
export const metadata: Metadata = { title: "People & seats" };

export default async function BusinessPeoplePage() {
  return BusinessPortalPage({ view: "people" });
}
