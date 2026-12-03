import type { Portal } from "@/lib/permissions/roles";

export const DEMO_COOKIE = "pft_demo_portal";

function readCookie(name: string) {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1]) : undefined;
}

export async function getDemoPortal(): Promise<Portal | null> {
  const value = readCookie(DEMO_COOKIE);
  if (value === "student" || value === "instructor" || value === "admin" || value === "business") {
    return value;
  }
  return null;
}

export function demoIdentity(portal: Portal) {
  if (portal === "admin") {
    return {
      email: "admin@evenbettertraining.co.uk",
      name: "Platform Admin",
      roles: ["admin", "super_admin"] as string[],
    };
  }
  if (portal === "instructor") {
    return {
      email: "trainer@evenbettertraining.co.uk",
      name: "Sarah Mitchell",
      roles: ["instructor"] as string[],
    };
  }
  if (portal === "business") {
    return {
      email: "org@evenbettertraining.co.uk",
      name: "Harbour Care Admin",
      roles: ["corporate_admin"] as string[],
    };
  }
  return {
    email: "learner@evenbettertraining.co.uk",
    name: "Aisha Khan",
    roles: ["student"] as string[],
  };
}
