"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE } from "@/lib/demo-auth";
import { PORTAL_CONFIG, type Portal } from "@/lib/permissions/roles";

export async function enterDemo(portal: Portal) {
  const jar = await cookies();
  jar.set(DEMO_COOKIE, portal, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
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
  const jar = await cookies();
  jar.delete(DEMO_COOKIE);
}
