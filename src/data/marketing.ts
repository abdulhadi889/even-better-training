import type { BlogPost, PricingPlan } from "@/types/course";

export {
  categories,
  courses,
  getCourseBySlug,
  getPopularCourses,
  getLearnerCourses,
  getCompletedCourses,
  catalogueFilters,
} from "@/data/pft-courses";

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Learner Free",
    priceLabel: "£0",
    period: "",
    description: "Explore the catalogue and free intros",
    features: [
      "Browse training courses and bespoke packages",
      "Course previews",
      "Learner account",
      "Limited free intros where offered",
    ],
    cta: "Create free account",
    href: "/register",
  },
  {
    id: "essential",
    name: "Individual enrolment",
    priceLabel: "From quote",
    period: "",
    description: "Pay-per-course for individual learners",
    features: [
      "Single-course enrolment",
      "Video lessons & assessments",
      "Progress tracking",
      "Completion certificate with learning hours",
    ],
    cta: "Enquire to enrol",
    href: "/how-to-book",
  },
  {
    id: "pro",
    name: "Learner Pro",
    priceLabel: "£39.99",
    period: "/ month",
    description: "Broader access for serious study",
    features: [
      "Access across eligible Pro courses",
      "Unlimited eligible video learning",
      "Assessments and quizzes",
      "Eligible certificates",
      "Learning history",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Pro",
    href: "/register?plan=pro",
  },
  {
    id: "business",
    name: "Organisation / care home",
    priceLabel: "Custom",
    period: "quote",
    description: "Bulk licences, invoices & dashboards",
    features: [
      "Bulk staff licences",
      "Group booking & enrolment forms",
      "Management dashboards",
      "Progress reporting",
      "Certificates for audits",
      "Jobcentre partnership options",
    ],
    cta: "Request a quote",
    href: "/contact",
  },
];

export const testimonials = [
  {
    name: "Rachel Thompson",
    role: "Care Home Manager",
    company: "North West care provider",
    quote:
      "Even Better Training made staff training simple — bulk licences, clear progress, and certificates ready when auditors ask.",
  },
  {
    name: "Marcus Adeyemi",
    role: "Learner",
    company: "Jobcentre-referred",
    quote:
      "The courses are practical and easy to follow. I completed safeguarding and job-ready modules around my schedule.",
  },
  {
    name: "Sophie Lang",
    role: "HR Lead",
    company: "Multi-site care group",
    quote:
      "We needed commercial reporting for national potential. Dashboards and invoices are exactly what larger contracts expect.",
  },
];

export const faqs = [
  {
    question: "Are Even Better Training certificates Ofqual-accredited?",
    answer:
      "No — unless a course page expressly says it leads to a qualification from an Ofqual-recognised awarding organisation. Certificates are professional completion records with indicative learning hours and points. They are not RQF qualifications and do not confer a licence to practise. See /certificate-guidance.",
  },
  {
    question: "How do learning hours and points work?",
    answer:
      "Each course shows indicative learning hours based on expected active learning time. We display learning points on a 1 hour ≈ 1 learning point convention. Your employer or professional body decides whether to accept them.",
  },
  {
    question: "Does “Skills for Care Aligned” mean I get the Care Certificate?",
    answer:
      "No. That tag means topic alignment with common adult social care themes. The Care Certificate requires workplace assessment and employer sign-off; e-learning alone is not enough.",
  },
  {
    question: "How do I book for a care home or organisation?",
    answer:
      "Follow How to book: enquire → quote → enrolment form → payment/invoice → access → certificates. Group and bulk licences include progress reporting for managers. See /how-to-book or email hello@evenbettertraining.co.uk.",
  },
  {
    question: "Do you offer Jobcentre partnerships?",
    answer:
      "Yes. We support referral and partnership pathways for employability and care induction courses. Contact hello@evenbettertraining.co.uk to discuss funded programmes.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. Cancel auto-renewal from account settings (when billing is live) or email support. Access usually continues to the end of the paid period. Consumers may also have a 14-day cooling-off right for distance contracts — see /refunds.",
  },
  {
    question: "Is bespoke training available?",
    answer:
      "Yes. We offer training courses and bespoke packages tailored to each company's requirements. Enquire via /contact.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Payments will be processed securely via Stripe for card checkout, with invoices available for organisations. VAT treatment will be confirmed before paid launch.",
  },
  {
    question: "Is my data protected under UK GDPR?",
    answer:
      "Yes — we provide a UK GDPR privacy notice, cookie controls, and processes for access and deletion requests. See /privacy and /cookies.",
  },
  {
    question: "How do I get an accessible copy of a course?",
    answer:
      "Email support@evenbettertraining.co.uk with “Accessibility” in the subject line. See /accessibility for our Equality Act / WCAG intent statement.",
  },
];

export const whyPoints = [
  {
    title: "Commercial training for national scale",
    description:
      "Friendly delivery with the dashboards, licences, and reporting larger contracts need.",
  },
  {
    title: "Learn at your own pace",
    description:
      "Structured video lessons, assessments, and progress tracking that fit around work and life.",
  },
  {
    title: "Clear certificates",
    description:
      "Completion certificates with unique IDs, indicative learning hours, and honest claims language.",
  },
  {
    title: "Individuals to Jobcentre partners",
    description:
      "From single enrolment to care-home bulk licences and partnership pathways.",
  },
];

export const howItWorks = [
  {
    step: "1",
    title: "Enquire & quote",
    description: "Tell us what you need — individual, group, or partnership — and get a quote.",
  },
  {
    step: "2",
    title: "Enrol & access",
    description: "Complete enrolment, arrange payment or invoice, then start training.",
  },
  {
    step: "3",
    title: "Certificates & reporting",
    description: "Download completion certificates and track progress from management dashboards.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "building-a-learning-culture-at-work",
    title: "Building a learning culture at work",
    excerpt:
      "Practical ways UK managers can encourage continuous development without overwhelming teams.",
    date: "2026-02-12",
    author: "Even Better Training Team",
    category: "Corporate training",
  },
  {
    slug: "what-to-look-for-in-online-training",
    title: "What to look for in online professional training",
    excerpt:
      "From clear outcomes to progress tracking — a buyer’s guide for individuals and businesses.",
    date: "2026-01-28",
    author: "Even Better Training Team",
    category: "Learning",
  },
  {
    slug: "completion-certificates-explained",
    title: "Completion certificates explained",
    excerpt:
      "How Even Better Training certificates work, and how they differ from regulated qualifications.",
    date: "2026-01-10",
    author: "Even Better Training Team",
    category: "Certificates",
  },
];

export function getBlogBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
