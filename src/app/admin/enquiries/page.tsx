import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { EnquiryList } from "@/components/dashboard/enquiry-list";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Enquiries" };

export default async function AdminEnquiriesPage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="Enquiries"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <EnquiryList />
    </PortalShell>
  );
}
