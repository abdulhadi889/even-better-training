import { redirect } from "next/navigation";
import { z } from "zod";
import { rolesFromMetadata } from "@/lib/auth/roles-from-user";
import {
  hasAnyRole,
  PORTAL_CONFIG,
  type Portal,
  type Role,
} from "@/lib/permissions/roles";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

function authOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (configured && !/localhost|127\.0\.0\.1/i.test(configured)) return configured;
  return "https://evenbettertraining.co.uk";
}

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  fullName: z.string().min(2).optional(),
  next: z.string().optional(),
  portal: z.enum(["student", "instructor", "admin"]).optional(),
});

export type AuthActionState = {
  error?: string;
  success?: string;
};

function notConfigured(): AuthActionState {
  return {
    error:
      "Supabase is not connected yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
  };
}

async function fetchRoles(
  userId: string,
  userMetadata?: Record<string, unknown> | null,
): Promise<Role[]> {
  const fromMeta = rolesFromMetadata({ id: userId, user_metadata: userMetadata });
  if (fromMeta.length) return fromMeta;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("user_roles")
    .select("roles(name)")
    .eq("user_id", userId);

  if (error || !data) return [];

  return data
    .map((row) => {
      const role = row.roles as { name?: string } | { name?: string }[] | null;
      if (Array.isArray(role)) return role[0]?.name;
      return role?.name;
    })
    .filter((name): name is Role => Boolean(name));
}

export async function signIn(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return notConfigured();

  const portalRaw = String(formData.get("portal") || "student");
  const portal = (["student", "instructor", "admin"].includes(portalRaw)
    ? portalRaw
    : "student") as Portal;

  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next") || undefined,
    portal,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid credentials" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    const message = error?.message ?? "Unable to sign in";
    if (message.toLowerCase().includes("email logins are disabled")) {
      return {
        error:
          "Email login is disabled in Supabase. Open Authentication → Providers → Email and enable Email provider / Sign in with email.",
      };
    }
    if (message.toLowerCase().includes("invalid login credentials")) {
      return {
        error:
          "Invalid login credentials. Use student@evenbetters.com / Student123!, trainer@evenbetters.com / Trainer123!, or admin@evenbetters.com / Admin123!. Also ensure Email login is enabled in Supabase Auth providers.",
      };
    }
    return { error: message };
  }

  const roles = await fetchRoles(data.user.id, data.user.user_metadata);
  const config = PORTAL_CONFIG[portal];

  if (!hasAnyRole(roles, config.allowedRoles)) {
    await supabase.auth.signOut();
    return {
      error: `This account does not have ${config.label.toLowerCase()} access. Use the correct portal for your role.`,
    };
  }

  redirect(parsed.data.next || config.dashboardPath);
}

export async function signUp(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return notConfigured();

  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    fullName: formData.get("name") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid details" };
  }

  const supabase = await createClient();
  const origin = authOrigin();

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        full_name: parsed.data.fullName ?? "",
      },
      emailRedirectTo: `${origin}/auth/callback?next=/student/dashboard`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  if (data.session) {
    redirect("/student/dashboard");
  }

  return {
    success:
      "Account created. Open the confirmation email, then return to this website and sign in.",
  };
}

export async function resetPassword(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return notConfigured();

  const email = String(formData.get("email") ?? "");
  const parsed = z.email().safeParse(email);

  if (!parsed.success) {
    return { error: "Enter a valid email address" };
  }

  const supabase = await createClient();
  const origin = authOrigin();

  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
    redirectTo: `${origin}/auth/callback?next=/student/settings`,
  });

  if (error) {
    return { error: error.message };
  }

  return {
    success: "If an account exists for that email, a reset link has been sent.",
  };
}

export async function signOut() {
  const { clearDemo } = await import("@/features/authentication/demo-actions");
  await clearDemo();

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  redirect("/");
}
