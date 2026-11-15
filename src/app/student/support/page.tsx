import type { Metadata } from "next";
import { SupportCentre } from "@/components/learning/support-centre";

export const instant = false;
export const metadata: Metadata = { title: "Support" };

export default function SupportPage() {
  return <SupportCentre />;
}
