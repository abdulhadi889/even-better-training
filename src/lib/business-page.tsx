import Link from "next/link";
import { BusinessPortalApp } from "@/components/business/business-portal-app";
import { BusinessShell } from "@/components/business/business-shell";
import type { OrgBoardView } from "@/components/business/org-portal-board";
import { buttonVariants } from "@/components/ui/button";
import { getOrganisationForCurrentUser } from "@/lib/organisations";
import { requirePortalAccess } from "@/lib/portal-access";
import { cn } from "@/lib/utils";

export async function BusinessPortalPage({ view }: { view: OrgBoardView }) {
  const access = await requirePortalAccess("business");
  const result = await getOrganisationForCurrentUser();

  if (!result.ok) {
    return (
      <BusinessShell
        email={access.email}
        name={access.name}
        orgName="Organisation Portal"
        packageLabel="Awaiting workspace"
        activeView={view}
      >
        <div className="portal-panel border-teal-400/20 p-8">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-teal-300 uppercase">
            Organisation access
          </p>
          <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Workspace not ready</h1>
          <p className="mt-3 max-w-2xl text-[#9fc9c2]">{result.error}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/business/dashboard"
              className={cn(
                buttonVariants(),
                "rounded-full border-0 bg-teal-400 font-semibold text-[#042f2e] hover:bg-teal-300",
              )}
            >
              Try again
            </Link>
            <Link
              href="/corporate"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "rounded-full border-teal-400/35 bg-transparent text-[#e8f7f4]",
              )}
            >
              About organisation portal
            </Link>
            {result.code === "not_ready" ? (
              <Link
                href="/admin/dashboard"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-full border-teal-400/35 bg-transparent text-[#e8f7f4]",
                )}
              >
                Admin: install org tables
              </Link>
            ) : null}
          </div>
        </div>
      </BusinessShell>
    );
  }

  return (
    <BusinessPortalApp
      email={access.email}
      name={access.name}
      initialView={view}
      initialWorkspace={result.workspace}
    />
  );
}
