import { redirect } from "next/navigation";
import { getCurrentUserRoles } from "@/features/authentication/roles";
import { demoIdentity, getDemoPortal } from "@/lib/demo-auth";
import {
  defaultPortalForRoles,
  hasAnyRole,
  PORTAL_CONFIG,
  type Portal,
  type Role,
} from "@/lib/permissions/roles";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function requirePortalAccess(portal: Portal) {
  const config = PORTAL_CONFIG[portal];
  const demo = await getDemoPortal();

  if (demo === portal) {
    const identity = demoIdentity(demo);
    return {
      mode: "demo" as const,
      email: identity.email,
      name: identity.name,
      roles: identity.roles as Role[],
    };
  }

  if (demo && demo !== portal) {
    redirect(PORTAL_CONFIG[demo].dashboardPath);
  }

  if (!isSupabaseConfigured()) {
    redirect(config.loginPath);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const here =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : config.dashboardPath;
    redirect(`${config.loginPath}?next=${encodeURIComponent(here)}`);
  }

  const roles = await getCurrentUserRoles();
  const effective: Role[] = roles.length ? roles : ["student"];
  if (!hasAnyRole(effective, config.allowedRoles)) {
    redirect(PORTAL_CONFIG[defaultPortalForRoles(effective)].dashboardPath);
  }

  return {
    mode: "auth" as const,
    email: user.email ?? "",
    name: (user.user_metadata?.full_name as string) || user.email || "Learner",
    roles,
  };
}
