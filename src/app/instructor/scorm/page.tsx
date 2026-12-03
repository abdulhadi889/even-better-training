import type { Metadata } from "next";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { ScormUploader } from "@/components/dashboard/scorm-uploader";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Upload course bundle" };

export default async function InstructorScormPage() {
  const access = await requirePortalAccess("instructor");

  return (
    <PortalShell
      product="Trainer Studio"
      title="Course bundles"
      email={access.email}
      roles={access.roles}
      portal="instructor"
    >
      <ScormUploader title="Upload course bundles (SCORM zip)" />
    </PortalShell>
  );
}
