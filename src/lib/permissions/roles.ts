export const ROLES = [
  "super_admin",
  "admin",
  "instructor",
  "student",
  "corporate_admin",
  "corporate_employee",
  "support_agent",
] as const;

export type Role = (typeof ROLES)[number];

export type Portal = "student" | "instructor" | "admin" | "business";

export const PORTAL_CONFIG: Record<
  Portal,
  {
    label: string;
    product: string;
    loginPath: string;
    dashboardPath: string;
    allowedRoles: Role[];
  }
> = {
  student: {
    label: "Learner",
    product: "Learner Portal",
    loginPath: "/login",
    dashboardPath: "/student/dashboard",
    allowedRoles: ["student", "corporate_employee", "admin", "super_admin"],
  },
  instructor: {
    label: "Trainer",
    product: "Trainer Studio",
    loginPath: "/instructor/login",
    dashboardPath: "/instructor/dashboard",
    allowedRoles: ["instructor", "admin", "super_admin"],
  },
  admin: {
    label: "Admin",
    product: "Admin Console",
    loginPath: "/admin/login",
    dashboardPath: "/admin/dashboard",
    allowedRoles: ["admin", "super_admin", "support_agent"],
  },
  business: {
    label: "Organisation",
    product: "Organisation Portal",
    loginPath: "/business/login",
    dashboardPath: "/business/dashboard",
    allowedRoles: ["corporate_admin", "admin", "super_admin"],
  },
};

export function hasAnyRole(userRoles: Role[], allowed: Role[]) {
  return userRoles.some((role) => allowed.includes(role));
}

export function defaultPortalForRoles(roles: Role[]): Portal {
  if (hasAnyRole(roles, ["super_admin", "admin", "support_agent"])) return "admin";
  if (hasAnyRole(roles, ["instructor"])) return "instructor";
  if (hasAnyRole(roles, ["corporate_admin"])) return "business";
  return "student";
}

export function portalFromPath(path: string): Portal | null {
  const pathname = path.split("?")[0].replace(/\/$/, "") || "/";
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return "admin";
  if (pathname === "/instructor" || pathname.startsWith("/instructor/")) return "instructor";
  if (pathname === "/business" || pathname.startsWith("/business/")) return "business";
  if (pathname === "/student" || pathname.startsWith("/student/")) return "student";
  return null;
}

/** Send each account to its own dashboard. A deep link is kept only when that role may open it. */
export function destinationForRoles(roles: Role[], nextPath?: string | null) {
  const effective = roles.length ? roles : (["student"] as Role[]);
  const homePortal = defaultPortalForRoles(effective);
  const home = PORTAL_CONFIG[homePortal].dashboardPath;
  if (!nextPath || !nextPath.startsWith("/")) return home;
  const portal = portalFromPath(nextPath);
  if (!portal) return nextPath;
  if (!hasAnyRole(effective, PORTAL_CONFIG[portal].allowedRoles)) return home;
  const pathname = nextPath.split("?")[0].replace(/\/$/, "") || "/";
  if (pathname === PORTAL_CONFIG[portal].dashboardPath && portal !== homePortal) return home;
  return nextPath;
}
