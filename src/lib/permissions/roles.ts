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
