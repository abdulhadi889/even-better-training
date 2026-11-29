import type { Metadata } from "next";
import { readFile } from "fs/promises";
import path from "path";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { OrgInstallPanel } from "@/components/business/org-install-panel";
import { organisationsReady } from "@/lib/organisations";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Organisations setup" };

export default async function AdminOrganisationsPage() {
  const access = await requirePortalAccess("admin");
  const ready = await organisationsReady();
  const sql = await readFile(
    path.join(process.cwd(), "supabase", "migrations", "20261125120000_organisations.sql"),
    "utf8",
  );

  return (
    <PortalShell
      product="Admin Console"
      title="Organisations"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">Setup</p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Organisation portal database</h1>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        Organisation access is free. Install the tables once; any signed-in organisation account can
        open a workspace and allocate seats without payment approval.
      </p>
      <OrgInstallPanel ready={ready} sql={sql} />
    </PortalShell>
  );
}
