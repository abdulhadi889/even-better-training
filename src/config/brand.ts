export const brand = {
  name: "Positive Futures Training",
  legalName: "Positive Futures Training LTD",
  cicName: "Positive Futures Training CIC",
  shortName: "Positive Futures",
  tagline: "Building brighter futures through skills & employment",
  heroHeadline: "Skills for employment. Training that opens doors.",
  heroSubheadline:
    "E-learning for employability, social care, and childcare — built for Greater Manchester learners and care providers, with clear CPD hour records and completion certificates.",
  parentCompany: "Positive Futures Training LTD",
  poweredBy: "Positive Futures Training — Improving skills for employment.",
  description:
    "A mobile-first LMS for Positive Futures Training hosting licensed e-learning, progress tracking, and CPD-style completion certificates for employability and care-sector learners.",
  supportEmail: "support@positivefuturestraining.co.uk",
  contactEmail: "hello@positivefuturestraining.co.uk",
  phone: "+44 (0)161 000 0000",
  address: "Greater Manchester, United Kingdom",
  region: "Greater Manchester",
  /** Fill with the live Companies House number before production launch. */
  companyNumber: "",
  registeredIn: "Registered in England and Wales",
  registeredOffice: "Greater Manchester, United Kingdom (full registered office to be confirmed)",
  icoRegistration: "",
  logoSrc: "/logos/positive-futures-training.jpg",
  certificateDisclaimer:
    "Certificates show training completion and indicative CPD hours only. They are not Ofqual-regulated qualifications, do not confer a licence to practise, and are not a substitute for employer workplace assessment or formal regulatory licensing for paid care roles.",
  products: {
    academy: "Positive Futures Training",
    learn: "Learner Portal",
    courses: "Course Catalogue",
    pro: "Learner Pro",
    business: "Employer Portal",
    certificates: "Certificates & CPD Records",
    admin: "Admin Console",
    instructor: "Trainer Studio",
  },
} as const;

export const navLinks = [
  { href: "/courses", label: "Course catalogue" },
  { href: "/categories", label: "Training areas" },
  { href: "/about", label: "About us" },
  { href: "/corporate", label: "For employers" },
  { href: "/faqs", label: "Support & FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const loginPortals = [
  {
    href: "/login",
    title: "Learner login",
    subtitle: "Learner Portal",
    description: "Courses, progress & CPD certificates",
    accent: "sky",
  },
  {
    href: "/instructor/login",
    title: "Trainer login",
    subtitle: "Trainer Studio",
    description: "Upload SCORM & manage learners",
    accent: "amber",
  },
  {
    href: "/admin/login",
    title: "Admin login",
    subtitle: "Admin Console",
    description: "Platform, users & revenue",
    accent: "slate",
  },
] as const;

export const learnerNav = [
  { href: "/student/dashboard", label: "Dashboard" },
  { href: "/student/courses", label: "My Courses" },
  { href: "/courses", label: "Course Catalogue" },
  { href: "/student/certificates", label: "Certificates & CPD Records" },
  { href: "/faqs", label: "Support & FAQ" },
] as const;

export const trainerNav = [
  { href: "/instructor/dashboard", label: "Dashboard" },
  { href: "/instructor/courses", label: "My courses" },
  { href: "/instructor/scorm", label: "Upload SCORM" },
  { href: "/instructor/students", label: "Manage students" },
  { href: "/instructor/lectures", label: "Lectures" },
] as const;

export const adminNav = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/students", label: "Students" },
  { href: "/admin/trainers", label: "Trainers" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/scorm", label: "SCORM library" },
  { href: "/admin/revenue", label: "Revenue" },
] as const;

export const footerLinks = {
  learn: [
    { href: "/courses", label: "Course catalogue" },
    { href: "/categories", label: "Training areas" },
    { href: "/cpd-certificates", label: "CPD & certificates" },
    { href: "/student/certificates", label: "Certificates & CPD" },
    { href: "/corporate", label: "For employers" },
    { href: "/pricing", label: "Pricing" },
  ],
  company: [
    { href: "/about", label: "About us" },
    { href: "/company", label: "Company information" },
    { href: "/contact", label: "Contact" },
    { href: "/faqs", label: "Support & FAQ" },
    { href: "/portals", label: "Login portals" },
    { href: "/become-instructor", label: "Become a trainer" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy policy" },
    { href: "/cookies", label: "Cookie policy" },
    { href: "/terms", label: "Terms of use" },
    { href: "/refunds", label: "Refunds & cancellations" },
    { href: "/accessibility", label: "Accessibility" },
    { href: "/safeguarding", label: "Safeguarding statement" },
  ],
} as const;

export const policyNav = [
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/terms", label: "Terms" },
  { href: "/refunds", label: "Refunds" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/safeguarding", label: "Safeguarding" },
  { href: "/company", label: "Company" },
  { href: "/cpd-certificates", label: "CPD & certificates" },
] as const;
