import type { Metadata } from "next";
import Link from "next/link";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { packageById } from "@/config/packages";
import { listOrganisationSummaries } from "@/lib/organisations";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Organisations" };

export default async function AdminOrganisationsPage() {
  const [access, { organisations, error }] = await Promise.all([
    requirePortalAccess("admin"),
    listOrganisationSummaries(),
  ]);

  return (
    <PortalShell
      product="Admin Console"
      title="Organisations"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">Organisations</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-heading text-3xl text-[#f4efe6]">Organisation accounts</h1>
        <Link href="/admin/students" className="text-sm font-semibold text-[#e4c39a]">
          Allocate courses
        </Link>
      </div>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        Care providers and employers using the organisation portal, with how many people they have
        added and how many courses they have allocated.
      </p>

      {error ? (
        <p className="portal-panel mt-6 p-6 text-rose-300">Could not load organisations: {error}</p>
      ) : organisations.length === 0 ? (
        <p className="portal-panel mt-6 p-6 text-[#cbbfae]">
          No organisations yet. One appears here when an organisation signs up and opens its portal.
        </p>
      ) : (
        <>
        <div className="mt-6 space-y-3 sm:hidden">
          {organisations.map((org) => (
            <div key={org.id} className="portal-panel p-4 text-sm text-[#cbbfae]">
              <p className="font-semibold text-[#f4efe6]">{org.name}</p>
              <p className="mt-1">{packageById(org.packageId).name}</p>
              <p className="mt-2">
                {org.people} / {org.seatLimit} people · {org.allocations} courses allocated
              </p>
              <p className="mt-1 text-xs">Joined {new Date(org.createdAt).toLocaleDateString("en-GB")}</p>
            </div>
          ))}
        </div>
        <div className="portal-panel mt-6 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs tracking-wide text-[#d4a574] uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Organisation</th>
                <th className="px-5 py-3 font-semibold">Plan</th>
                <th className="px-5 py-3 font-semibold">People</th>
                <th className="px-5 py-3 font-semibold">Courses allocated</th>
                <th className="px-5 py-3 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody>
              {organisations.map((org) => (
                <tr key={org.id} className="border-t border-[#d4a574]/15 text-[#cbbfae]">
                  <td className="px-5 py-3 font-semibold text-[#f4efe6]">{org.name}</td>
                  <td className="px-5 py-3">{packageById(org.packageId).name}</td>
                  <td className="px-5 py-3">
                    {org.people} / {org.seatLimit}
                  </td>
                  <td className="px-5 py-3">{org.allocations}</td>
                  <td className="px-5 py-3">{new Date(org.createdAt).toLocaleDateString("en-GB")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}
    </PortalShell>
  );
}
