import type { Metadata } from "next";
import { PaymentDesk } from "@/components/dashboard/payment-desk";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Payments" };

export default async function AdminPaymentsPage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="Payments"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <PaymentDesk />
    </PortalShell>
  );
}
