import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/supabase/env";

/**
 * Supabase client for data/auth.
 * On FastHosts / Vite SPA there is no Node server — always use the browser client.
 * (Next.js SSR cookie client is unused after the static hosting migration.)
 */
export async function createClient() {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  return createBrowserClient(env.url, env.anonKey);
}

export async function createServiceClient() {
  // Service role must not ship to the browser. Org install stays admin-only via RLS or Edge later.
  return createClient();
}
