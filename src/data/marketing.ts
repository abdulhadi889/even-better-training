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
    description: "For visitors exploring the platform",
    features: [
      "Free introductory courses",
      "Limited learning materials",
      "Student account",
      "Course previews",
    ],
    cta: "Create free account",
    href: "/register",
  },
  {
    id: "essential",
    name: "Learner Essential",
    priceLabel: "£19.99",
    period: "/ month",
    description: "For individual learners",
    features: [
      "Access to selected courses",
      "Video training",
      "Learning progress",
      "Course assessments",
      "Eligible certificates",
    ],
    cta: "Start Essential",
    href: "/register?plan=essential",
  },
  {
    id: "pro",
    name: "Learner Pro",
    priceLabel: "£39.99",
    period: "/ month",
    description: "For serious professional development",
    features: [
      "Access to the Pro course library",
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
    name: "Employer Portal",
    priceLabel: "Custom",
    period: "pricing",
    description: "For organisations and teams",
    features: [
      "Multiple employee accounts",
      "Bulk enrolment",
      "Dedicated company dashboard",
      "Employee progress reports",
      "Training assignments",
      "Organisation-level administration",
    ],
    cta: "Talk to sales",
    href: "/corporate",
  },
];

export const testimonials = [
  {
    name: "Rachel Thompson",
    role: "Operations Manager",
    company: "Midlands logistics firm",
    quote:
      "Positive Futures made it simple to onboard new supervisors with consistent training and clear progress tracking.",
  },
  {
    name: "Marcus Adeyemi",
    role: "Learner",
    company: "London",
    quote:
      "The courses are practical and easy to follow. I completed my health and safety training around my shift pattern.",
  },
  {
    name: "Sophie Lang",
    role: "HR Lead",
    company: "Retail group",
    quote:
      "We needed a UK-focused platform for team training. Corporate reporting and assignments are exactly what we required.",
  },
];

export const faqs = [
  {
    question: "Are Positive Futures certificates Ofqual-accredited?",
    answer:
      "No — unless a course page expressly says it leads to a qualification from an Ofqual-recognised awarding organisation. Certificates are professional completion records with indicative CPD hours/points. They are not RQF qualifications and do not confer a licence to practise. See /cpd-certificates.",
  },
  {
    question: "How do CPD hours and points work?",
    answer:
      "Each course shows indicative CPD hours based on expected active learning time. We display CPD points on a 1 hour ≈ 1 CPD point convention. Your employer or professional body decides whether to accept them.",
  },
  {
    question: "Does “Skills for Care Aligned” mean I get the Care Certificate?",
    answer:
      "No. That tag means topic alignment with common adult social care themes. The Care Certificate requires workplace assessment and employer sign-off; e-learning alone is not enough.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. Cancel auto-renewal from account settings (when billing is live) or email support. Access usually continues to the end of the paid period. Consumers may also have a 14-day cooling-off right for distance contracts — see /refunds.",
  },
  {
    question: "Do you offer corporate training packages?",
    answer:
      "Yes. Employer Portal supports multiple employee accounts, bulk enrolment, assigned programmes, deadlines, and progress reporting for organisation administrators.",
  },
  {
    question: "How do video lessons work?",
    answer:
      "Enrolled learners stream lessons through our secure video player with progress tracking, playback speed controls, and resume support. Videos are not stored as public files on the website.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Payments will be processed securely via Stripe, supporting UK debit and credit cards, with Apple Pay and Google Pay where available. VAT treatment will be confirmed before paid launch.",
  },
  {
    question: "Is my data protected under UK GDPR?",
    answer:
      "Yes — we provide a UK GDPR privacy notice, cookie controls, and processes for access and deletion requests. See /privacy and /cookies.",
  },
  {
    question: "How do I get an accessible copy of a course?",
    answer:
      "Email support@positivefuturestraining.co.uk with “Accessibility” in the subject line. See /accessibility for our Equality Act / WCAG intent statement.",
  },
];

export const whyPoints = [
  {
    title: "UK-focused professional training",
    description:
      "Courses designed for UK workplaces, compliance awareness, and practical skills development.",
  },
  {
    title: "Learn at your own pace",
    description:
      "Structured video lessons, assessments, and progress tracking that fit around work and life.",
  },
  {
    title: "Verifiable certificates",
    description:
      "Earn completion certificates with unique IDs and public verification where eligible.",
  },
  {
    title: "Built for individuals and teams",
    description:
      "From personal subscriptions to full corporate training programmes with reporting.",
  },
];

export const howItWorks = [
  {
    step: "1",
    title: "Choose your path",
    description: "Browse courses or select a subscription that matches your goals.",
  },
  {
    step: "2",
    title: "Learn with structure",
    description: "Watch secure video lessons, download resources, and track progress.",
  },
  {
    step: "3",
    title: "Prove your completion",
    description: "Pass assessments and download your Positive Futures completion certificate.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "building-a-learning-culture-at-work",
    title: "Building a learning culture at work",
    excerpt:
      "Practical ways UK managers can encourage continuous development without overwhelming teams.",
    date: "2026-02-12",
    author: "Positive Futures Team",
    category: "Corporate training",
  },
  {
    slug: "what-to-look-for-in-online-training",
    title: "What to look for in online professional training",
    excerpt:
      "From clear outcomes to progress tracking — a buyer’s guide for individuals and businesses.",
    date: "2026-01-28",
    author: "Positive Futures Team",
    category: "Learning",
  },
  {
    slug: "completion-certificates-explained",
    title: "Completion certificates explained",
    excerpt:
      "How Positive Futures certificates work, and how they differ from regulated qualifications.",
    date: "2026-01-10",
    author: "Positive Futures Team",
    category: "Certificates",
  },
];

export function getBlogBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
