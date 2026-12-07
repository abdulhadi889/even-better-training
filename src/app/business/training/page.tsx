import type { Metadata } from "next";
import { BusinessPortalPage } from "@/lib/business-page";

export const instant = false;
export const metadata: Metadata = { title: "Assign training" };

export default async function BusinessTrainingPage() {
  return BusinessPortalPage({ view: "training" });
}
