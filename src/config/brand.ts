export const brand = {
  name: "Even Better Training",
  legalName: "Even Better Services Ltd",
  logoName: "Even Better Services",
  tradingAs: "Even Better Services Ltd trading as Even Better Training",
  footerTradingNote:
    "Even Better Training is a trading name of Even Better Services Limited.",
  cicName: "Even Better Services Ltd",
  shortName: "Even Better Training",
  tagline: "Even better training. Even better results.",
  heroHeadline: "Even better training. Even better results.",
  heroSubheadline:
    "CPD-approved online training for individuals, care homes, organisations, and Jobcentre partnerships — with progress reporting, certificates, and management dashboards.",
  parentCompany: "Even Better Services Ltd",
  poweredBy: "Even Better Services Ltd — CPD-approved online training.",
  description:
    "A modern LMS for Even Better Services Ltd delivering CPD-approved e-learning, bulk licences, progress tracking, and completion certificates for learners, care providers, and employers.",
  supportEmail: "support@evenbettertraining.co.uk",
  contactEmail: "hello@evenbettertraining.co.uk",
  phone: "+44 (0)161 000 0000",
  address: "United Kingdom",
  region: "United Kingdom",
  website: "https://www.evenbettertraining.co.uk",
  websiteDisplay: "www.evenbettertraining.co.uk",
  /** Fill with the live Companies House number before production launch. */
  companyNumber: "",
  registeredIn: "Registered in England and Wales",
  registeredOffice: "United Kingdom (full registered office to be confirmed)",
  icoRegistration: "",
  logoSrc: "/logos/even-better-training-logo.svg",
  /** Certificate IDs for Even Better Services Ltd (replaces the Positive Futures PFT- prefix). */
  certificatePrefix: "EBT",
  certificateDisclaimer:
    "Certificates show training completion and indicative CPD hours only. They are not Ofqual-regulated qualifications, do not confer a licence to practise, and are not a substitute for employer workplace assessment or formal regulatory licensing for paid care roles.",
  products: {
    academy: "Even Better Training",
    learn: "Learner Portal",
    courses: "Course Catalogue",
    pro: "Learner Pro",
    business: "Organisation Portal",
    certificates: "Certificates & CPD Records",
    admin: "Admin Console",
    instructor: "Trainer Studio",
  },
} as const;

export const navLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-to-book", label: "How to book" },
  { href: "/about", label: "About" },
  { href: "/corporate", label: "Organisations" },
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
    href: "/business/login",
    title: "Organisation login",
    subtitle: "Organisation Portal",
    description: "Allocate seats, assign training & track teams",
    accent: "teal",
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

export const businessNav = [
  { view: "overview" as const, label: "Packages" },
  { view: "people" as const, label: "People & seats" },
  { view: "training" as const, label: "Course library" },
  { view: "reports" as const, label: "Insights" },
] as const;

export const learnerNav = [
  { href: "/student/dashboard", label: "Dashboard" },
  { href: "/student/courses", label: "My Courses" },
  { href: "/student/catalogue", label: "Start courses" },
  { href: "/student/certificates", label: "Certificates & CPD Records" },
  { href: "/student/support", label: "Support & FAQ" },
] as const;

export const trainerNav = [
  { href: "/instructor/dashboard", label: "Dashboard" },
  { href: "/instructor/courses", label: "My courses" },
  { href: "/instructor/scorm", label: "Upload bundles" },
  { href: "/instructor/students", label: "Manage students" },
  { href: "/instructor/lectures", label: "Lectures" },
] as const;

export const adminNav = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/students", label: "Students" },
  { href: "/admin/trainers", label: "Trainers" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/scorm", label: "Course bundles" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/payments", label: "Payments" },
  { href: "/admin/organisations", label: "Organisations" },
  { href: "/admin/revenue", label: "Revenue" },
] as const;

export const footerLinks = {
  learn: [
    { href: "/courses", label: "Course catalogue" },
    { href: "/pricing", label: "Pricing" },
    { href: "/how-to-book", label: "How to book" },
    { href: "/cpd-certificates", label: "CPD & certificates" },
    { href: "/corporate", label: "For organisations" },
  ],
  company: [
    { href: "/about", label: "About us" },
    { href: "/company", label: "Company information" },
    { href: "/contact", label: "Contact" },
    { href: "/faqs", label: "Support & FAQ" },
    { href: "/portals", label: "Login portals" },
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

export const audienceSegments = [
  {
    id: "individuals",
    title: "Individual learners",
    description:
      "Flexible CPD-approved courses you can complete around work and life — with clear certificates for your portfolio.",
    href: "/courses",
    cta: "Browse courses",
  },
  {
    id: "care-homes",
    title: "Care homes",
    description:
      "Staff training for care teams with bulk licences, progress reporting, and certificates ready for audits.",
    href: "/corporate",
    cta: "Train your staff",
  },
  {
    id: "organisations",
    title: "Organisations",
    description:
      "Scale training across teams with enrolment, invoices, dashboards, and management reporting.",
    href: "/corporate",
    cta: "Organisation solutions",
  },
  {
    id: "jobcentre",
    title: "Jobcentre partnerships",
    description:
      "Funded and partnership programmes for employability and care pathways — built for referral partners.",
    href: "/contact",
    cta: "Talk about partnerships",
  },
] as const;

export const bookingSteps = [
  {
    step: "1",
    title: "Enquire",
    description: "Enquire online or email hello@evenbettertraining.co.uk.",
  },
  {
    step: "2",
    title: "Quote",
    description: "Receive a formal quote for individuals or group licences.",
  },
  {
    step: "3",
    title: "Enrolment form",
    description: "Complete the enrolment form with learner details.",
  },
  {
    step: "4",
    title: "Payment / invoice",
    description: "Arrange payment or invoice for your organisation.",
  },
  {
    step: "5",
    title: "Access activated",
    description: "Learners receive login details and start training.",
  },
  {
    step: "6",
    title: "Certificates",
    description: "Certificates issued on completion for CPD records.",
  },
] as const;
