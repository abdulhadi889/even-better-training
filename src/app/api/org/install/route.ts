import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";

/** Staff-only: apply organisations migration when SUPABASE_SERVICE_ROLE_KEY is set. */
export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const { data: roleRows } = await supabase.from("user_roles").select("roles(name)").eq("user_id", user.id);
  const roles =
    roleRows
      ?.map((row) => {
        const role = row.roles as { name?: string } | { name?: string }[] | null;
        if (Array.isArray(role)) return role[0]?.name;
        return role?.name;
      })
      .filter(Boolean) ?? [];

  if (!roles.some((name) => name === "admin" || name === "super_admin")) {
    return NextResponse.json({ error: "Admin only." }, { status: 403 });
  }

  const service = createServiceClient();
  if (!service) {
    return NextResponse.json(
      {
        error: "SUPABASE_SERVICE_ROLE_KEY is not configured on the server.",
        hint: "Add the service role key in Vercel env, then retry. Or run supabase/migrations/20261125120000_organisations.sql in the Supabase SQL editor.",
      },
      { status: 503 },
    );
  }

  const sqlPath = path.join(process.cwd(), "supabase", "migrations", "20261125120000_organisations.sql");
  const sql = await readFile(sqlPath, "utf8");

  // Prefer a SQL RPC if present; otherwise return the script for the SQL editor.
  const { error } = await service.rpc("exec_sql", { query: sql });
  if (error) {
    return NextResponse.json(
      {
        error: error.message,
        hint: "Run the organisations migration in the Supabase SQL editor (Dashboard → SQL).",
        sql,
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}

export async function GET() {
  const sqlPath = path.join(process.cwd(), "supabase", "migrations", "20261125120000_organisations.sql");
  const sql = await readFile(sqlPath, "utf8");
  return NextResponse.json({
    readyHint: "Paste this SQL into Supabase → SQL Editor → Run once.",
    sql,
  });
}
