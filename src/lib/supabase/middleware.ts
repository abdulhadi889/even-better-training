import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { PORTAL_CONFIG, type Role } from "@/lib/permissions/roles";
import { getSupabaseEnv } from "@/lib/supabase/env";

async function getRoles(
  supabase: ReturnType<typeof createServerClient>,
  userId: string,
): Promise<Role[]> {
  const { data } = await supabase
    .from("user_roles")
    .select("roles(name)")
    .eq("user_id", userId);

  if (!data) return [];

  return data
    .map((row: { roles: { name?: string } | { name?: string }[] | null }) => {
      const role = row.roles;
      if (Array.isArray(role)) return role[0]?.name;
      return role?.name;
    })
    .filter((name: string | undefined): name is Role => Boolean(name));
}

function hasSessionHint(request: NextRequest) {
  if (request.cookies.has("pft_demo_portal")) return true;
  return request.cookies.getAll().some((cookie) => cookie.name.includes("auth-token"));
}

export async function updateSession(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const needsSession =
    path.startsWith("/student") ||
    path.startsWith("/admin") ||
    path.startsWith("/instructor") ||
    path.startsWith("/business") ||
    path === "/login" ||
    path === "/register" ||
    path === "/forgot-password";

  if (!needsSession) {
    return NextResponse.next({ request });
  }

  const signedIn = hasSessionHint(request);
  const loginPage =
    path === "/login" ||
    path === "/register" ||
    path === "/forgot-password" ||
    path.endsWith("/login");

  if (!signedIn) {
    if (path.startsWith("/student")) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
    if (path.startsWith("/business") && !path.startsWith("/business/login")) {
      const url = request.nextUrl.clone();
      url.pathname = "/business/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
    if (path.startsWith("/instructor") && !path.startsWith("/instructor/login")) {
      const url = request.nextUrl.clone();
      url.pathname = "/instructor/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
    if (path.startsWith("/admin") && !path.startsWith("/admin/login")) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
    return NextResponse.next({ request });
  }

  if (!loginPage) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });
  const env = getSupabaseEnv();

  if (!env) {
    return supabaseResponse;
  }

  const supabase = createServerClient(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const publicAuthPaths = [
    "/login",
    "/register",
    "/forgot-password",
    "/instructor/login",
    "/admin/login",
    "/business/login",
  ];

  if (path.startsWith("/student") && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (path.startsWith("/instructor") && !path.startsWith("/instructor/login")) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/instructor/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
  }

  if (path.startsWith("/admin") && !path.startsWith("/admin/login")) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
  }

  if (path.startsWith("/business") && !path.startsWith("/business/login") && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/business/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (user && publicAuthPaths.includes(path)) {
    const roles = await getRoles(supabase, user.id);
    const url = request.nextUrl.clone();

    if (path.startsWith("/admin/login")) {
      const allowed = roles.some((r) =>
        PORTAL_CONFIG.admin.allowedRoles.includes(r),
      );
      url.pathname = allowed
        ? PORTAL_CONFIG.admin.dashboardPath
        : PORTAL_CONFIG.student.dashboardPath;
    } else if (path.startsWith("/instructor/login")) {
      const allowed = roles.some((r) =>
        PORTAL_CONFIG.instructor.allowedRoles.includes(r),
      );
      url.pathname = allowed
        ? PORTAL_CONFIG.instructor.dashboardPath
        : PORTAL_CONFIG.student.dashboardPath;
    } else if (path.startsWith("/business/login")) {
      const allowed = roles.some((r) =>
        PORTAL_CONFIG.business.allowedRoles.includes(r),
      );
      url.pathname = allowed
        ? PORTAL_CONFIG.business.dashboardPath
        : PORTAL_CONFIG.student.dashboardPath;
    } else {
      url.pathname = PORTAL_CONFIG.student.dashboardPath;
    }

    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
