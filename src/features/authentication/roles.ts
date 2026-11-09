import { rolesFromMetadata } from "@/lib/auth/roles-from-user";
import type { Role } from "@/lib/permissions/roles";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentUserRoles(): Promise<Role[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const fromMeta = rolesFromMetadata(user);
  if (fromMeta.length) return fromMeta;

  const { data, error } = await supabase
    .from("user_roles")
    .select("roles(name)")
    .eq("user_id", user.id);

  if (error || !data) return [];

  return data
    .map((row) => {
      const role = row.roles as { name?: string } | { name?: string }[] | null;
      if (Array.isArray(role)) return role[0]?.name;
      return role?.name;
    })
    .filter((name): name is Role => Boolean(name));
}
