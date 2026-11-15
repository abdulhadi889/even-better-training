export const instant = false;

import { NextResponse } from "next/server";
import { contentType, safeCoursePath, unpackedStoragePath } from "@/lib/scorm-files";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string; path?: string[] }> },
) {
  const { id, path } = await context.params;
  const relative = safeCoursePath(path);
  if (!/^[0-9a-f-]{36}$/i.test(id) || !relative) {
    return new NextResponse("Not found", { status: 404 });
  }

  const env = getSupabaseEnv();
  if (!env) return new NextResponse("Courses are not available.", { status: 503 });

  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) {
    return new NextResponse("Sign in to view this course.", { status: 401 });
  }

  const objectPath = unpackedStoragePath(id, relative)
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  const range = request.headers.get("range");
  const upstream = await fetch(`${env.url}/storage/v1/object/scorm/${objectPath}`, {
    headers: {
      apikey: env.anonKey,
      Authorization: `Bearer ${session.access_token}`,
      ...(range ? { Range: range } : {}),
    },
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new NextResponse("This course file is not available.", { status: upstream.status === 400 ? 404 : upstream.status });
  }

  const headers = new Headers();
  headers.set("Content-Type", contentType(relative));
  headers.set("Content-Disposition", "inline");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", relative.match(/\.(html?|xml)$/i) ? "private, max-age=60" : "private, max-age=86400");
  for (const name of ["content-length", "content-range"]) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }

  return new NextResponse(upstream.body, { status: upstream.status, headers });
}
