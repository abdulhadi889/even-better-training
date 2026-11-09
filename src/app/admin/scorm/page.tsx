import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { ScormUploader } from "@/components/dashboard/scorm-uploader";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "SCORM library" };

export default async function AdminScormPage() {
  const access = await requirePortalAccess("admin");

  return (
    <PortalShell
      product="Admin Console"
      title="SCORM"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <ScormUploader title="Upload partner SCORM packages" />
    </PortalShell>
  );
}
