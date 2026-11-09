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
      "Unless a course explicitly states that it leads to a qualification from a recognised awarding organisation, certificates issued by Positive Futures Training are professional completion certificates confirming that you have completed the training. They are not automatically Ofqual-regulated qualifications.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. You can cancel recurring subscriptions from your account settings. Access continues until the end of the current billing period unless otherwise stated in your plan terms.",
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
      "Payments are processed securely via Stripe, supporting UK debit and credit cards, with Apple Pay and Google Pay where available.",
  },
  {
    question: "Is my data protected under UK GDPR?",
    answer:
      "We design the platform with UK data protection requirements in mind, including privacy notices, access controls, and processes for data access and deletion requests. See our Privacy Policy for details.",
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
