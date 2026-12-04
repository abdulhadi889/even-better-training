import type { SupabaseClient, User } from "@supabase/supabase-js";
import { rolesFromMetadata } from "@/lib/auth/roles-from-user";
import { ROLES, type Role } from "@/lib/permissions/roles";

export async function rolesForUser(supabase: SupabaseClient, user: User): Promise<Role[]> {
  const fromMeta = rolesFromMetadata(user);
  if (fromMeta.length) return fromMeta;

  const { data } = await supabase.from("user_roles").select("roles(name)").eq("user_id", user.id);
  if (!data) return [];

  return data
    .map((row) => {
      const role = row.roles as { name?: string } | { name?: string }[] | null;
      if (Array.isArray(role)) return role[0]?.name;
      return role?.name;
    })
    .filter((name): name is Role => typeof name === "string" && (ROLES as readonly string[]).includes(name));
}
