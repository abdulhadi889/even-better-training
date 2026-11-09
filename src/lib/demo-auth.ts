import { cookies } from "next/headers";
import type { Portal } from "@/lib/permissions/roles";

export const DEMO_COOKIE = "pft_demo_portal";

export async function getDemoPortal(): Promise<Portal | null> {
  const jar = await cookies();
  const value = jar.get(DEMO_COOKIE)?.value;
  if (value === "student" || value === "instructor" || value === "admin") {
    return value;
  }
  return null;
}

export function demoIdentity(portal: Portal) {
  if (portal === "admin") {
    return {
      email: "admin@positivefuturestraining.co.uk",
      name: "Platform Admin",
      roles: ["admin", "super_admin"] as string[],
    };
  }
  if (portal === "instructor") {
    return {
      email: "trainer@positivefuturestraining.co.uk",
      name: "Sarah Mitchell",
      roles: ["instructor"] as string[],
    };
  }
  return {
    email: "learner@positivefuturestraining.co.uk",
    name: "Aisha Khan",
    roles: ["student"] as string[],
  };
}
