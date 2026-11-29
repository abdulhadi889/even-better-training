import type { StudyPackageId } from "@/config/packages";
import { packageById } from "@/config/packages";

export type OrgPackageEntitlement = {
  packageId: StudyPackageId;
  seats: number;
  courseSlots: number | "unlimited";
  label: string;
  summary: string;
};

/** What each purchased plan unlocks for organisation allocation. */
export const orgPackageEntitlements: Record<StudyPackageId, OrgPackageEntitlement> = {
  single: {
    packageId: "single",
    seats: 1,
    courseSlots: 1,
    label: "Single course",
    summary: "One learner seat and one course assignment.",
  },
  bundle: {
    packageId: "bundle",
    seats: 1,
    courseSlots: 10,
    label: "10 in 1 bundle",
    summary: "One learner seat with up to ten course assignments.",
  },
  corporate: {
    packageId: "corporate",
    seats: 25,
    courseSlots: "unlimited",
    label: "Organisation plan (free)",
    summary: "Twenty-five staff seats with full library assignment — free.",
  },
};

export function entitlementForPackage(id: StudyPackageId): OrgPackageEntitlement {
  return orgPackageEntitlements[id];
}

export function formatCourseSlots(slots: number | "unlimited") {
  return slots === "unlimited" ? "Unlimited courses" : `${slots} course${slots === 1 ? "" : "s"}`;
}

export function packageHeadline(id: StudyPackageId) {
  const pack = packageById(id);
  const entitlement = entitlementForPackage(id);
  return {
    name: pack.name,
    priceLabel: pack.priceLabel,
    seats: entitlement.seats,
    courseSlots: entitlement.courseSlots,
  };
}
