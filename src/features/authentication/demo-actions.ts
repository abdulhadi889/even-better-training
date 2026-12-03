import { redirect } from "next/navigation";
import { DEMO_COOKIE } from "@/lib/demo-auth";
import { PORTAL_CONFIG, type Portal } from "@/lib/permissions/roles";

function setDemoCookie(portal: Portal) {
  if (typeof document === "undefined") return;
  document.cookie = `${DEMO_COOKIE}=${encodeURIComponent(portal)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

export async function enterDemo(portal: Portal) {
  setDemoCookie(portal);
  redirect(PORTAL_CONFIG[portal].dashboardPath);
}

export async function enterDemoAction(formData: FormData) {
  const portalRaw = String(formData.get("portal") || "student");
  const portal = (
    ["student", "instructor", "admin", "business"].includes(portalRaw) ? portalRaw : "student"
  ) as Portal;
  await enterDemo(portal);
}

export async function clearDemo() {
  if (typeof document === "undefined") return;
  document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}
