import { brand } from "@/config/brand";
import type { Course } from "@/types/course";

/** Shared, conservative claims language for CPD / certificates / care training. */
export const cpdClaims = {
  title: "What our certificates mean",
  summary:
    "Certificates from Even Better Training Ltd confirm that a named learner completed a named online course on this platform. They are professional completion records for CPD portfolios and employer evidence — not regulated qualifications.",
  ofqual:
    "Unless a course page expressly states that it leads to a qualification from an Ofqual-recognised awarding organisation, certificates are not Ofqual-regulated, do not sit on the Regulated Qualifications Framework (RQF), and do not confer a licence to practise or professional registration.",
  hoursPoints:
    "CPD hours shown are indicative active learning time for the course. We show CPD points on a 1 hour ≈ 1 CPD point basis as a common UK recording convention. Your employer, professional body, or Jobcentre adviser decides whether and how to accept those hours or points.",
  accreditation:
    "Where a course is labelled “CPD-Accredited”, that means the course is designed for continuing professional development recording. Independent third-party CPD accreditation (body name and reference) must be confirmed before using that claim in regulated marketing. Do not treat a site-wide badge as proof that every course is currently externally accredited.",
  skillsForCare:
    "“Skills for Care Aligned” means course themes are mapped to common adult social care / induction topics. It does not mean Skills for Care endorsement of this provider, award of the Care Certificate, CQC approval, or proof of workplace competence. The Care Certificate requires employer assessment in real work activity.",
  carePractice:
    "Online knowledge checks support learning. They do not replace workplace observation, supervision, or employer sign-off required for safe care practice.",
} as const;

export const legalReviewBanner =
  "This page is UK-oriented platform copy for Even Better Training Ltd. Have a qualified UK solicitor (and, for privacy, a data-protection adviser) review and approve all legal, cookie, checkout, and certificate wording before production launch or paid enrolments.";

export function courseCpdHours(course: Pick<Course, "durationHours">) {
  return course.durationHours;
}

/** Common UK CPD recording convention used for display only. */
export function courseCpdPoints(course: Pick<Course, "durationHours">) {
  return course.durationHours;
}

export function formatCpdLabel(course: Pick<Course, "durationHours">) {
  const hours = courseCpdHours(course);
  const points = courseCpdPoints(course);
  return `${hours} CPD hour${hours === 1 ? "" : "s"} · ${points} CPD point${points === 1 ? "" : "s"} (indicative)`;
}

export function companyDisclosureLines() {
  const lines = [
    brand.legalName,
    ...(brand.cicName !== brand.legalName ? [`Also referenced: ${brand.cicName}`] : []),
    `Trading as ${brand.name}`,
    brand.companyNumber
      ? `Company number: ${brand.companyNumber}`
      : "Company number: to be confirmed on Companies House",
    brand.registeredIn,
    `Registered office: ${brand.registeredOffice}`,
    `Website: ${brand.websiteDisplay}`,
    `Contact: ${brand.contactEmail}`,
    `Support: ${brand.supportEmail}`,
  ];
  return lines;
}
