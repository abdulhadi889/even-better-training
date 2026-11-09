/**
 * Creates demo Admin, Trainer, and Student accounts in Supabase Auth
 * and assigns roles in public.user_roles.
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed-accounts.mjs
 *
 * Requires SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY (sb_secret_... / service_role).
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY / SUPABASE_SECRET_KEY in .env.local",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const accounts = [
  {
    email: "admin@evenbetters.com",
    password: "Admin123!",
    fullName: "Evenbetters Admin",
    roles: ["admin", "super_admin"],
  },
  {
    email: "trainer@evenbetters.com",
    password: "Trainer123!",
    fullName: "Evenbetters Trainer",
    roles: ["instructor"],
  },
  {
    email: "student@evenbetters.com",
    password: "Student123!",
    fullName: "Evenbetters Student",
    roles: ["student"],
  },
];

async function ensureUser(account) {
  const list = await supabase.auth.admin.listUsers({ page: 1, perPage: 200 });
  if (list.error) throw list.error;

  const existing = list.data.users.find(
    (user) => user.email?.toLowerCase() === account.email.toLowerCase(),
  );

  if (existing) {
    // Ensure confirmed for local/demo login
    await supabase.auth.admin.updateUserById(existing.id, {
      email_confirm: true,
      password: account.password,
      user_metadata: { full_name: account.fullName },
    });
    console.log(`• Updated user: ${account.email}`);
    return existing.id;
  }

  const created = await supabase.auth.admin.createUser({
    email: account.email,
    password: account.password,
    email_confirm: true,
    user_metadata: { full_name: account.fullName },
  });

  if (created.error) throw created.error;
  console.log(`✓ Created user: ${account.email}`);
  return created.data.user.id;
}

async function assignRoles(userId, roleNames) {
  const { data: roles, error } = await supabase
    .from("roles")
    .select("id, name")
    .in("name", roleNames);

  if (error) throw error;

  for (const role of roles ?? []) {
    const { error: upsertError } = await supabase.from("user_roles").upsert(
      {
        user_id: userId,
        role_id: role.id,
      },
      { onConflict: "user_id,role_id" },
    );
    if (upsertError) throw upsertError;
  }

  console.log(`  roles → ${roleNames.join(", ")}`);
}

async function main() {
  console.log("Seeding Evenbetters demo accounts…\n");

  for (const account of accounts) {
    const userId = await ensureUser(account);
    await assignRoles(userId, account.roles);
  }

  console.log("\nDone. Demo logins:");
  console.log("  Admin   → admin@evenbetters.com / Admin123!     (/admin/login)");
  console.log("  Trainer → trainer@evenbetters.com / Trainer123! (/instructor/login)");
  console.log("  Student → student@evenbetters.com / Student123! (/login)");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
