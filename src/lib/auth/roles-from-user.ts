import type { Role } from "@/lib/permissions/roles";
import { ROLES } from "@/lib/permissions/roles";

type UserLike = {
  id: string;
  user_metadata?: Record<string, unknown> | null;
};

export function rolesFromMetadata(user: UserLike | null | undefined): Role[] {
  const raw = user?.user_metadata?.app_roles;
  if (!Array.isArray(raw)) return [];
  return raw.filter((role): role is Role =>
    typeof role === "string" && (ROLES as readonly string[]).includes(role),
  );
}
