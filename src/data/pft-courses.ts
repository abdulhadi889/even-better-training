import type { Category, Course, CourseFilter } from "@/types/course";

export const catalogueFilters: { id: CourseFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "employability", label: "Employability" },
  { id: "social-care", label: "Social Care" },
  { id: "childcare", label: "Childcare" },
  { id: "mandatory-compliance", label: "Mandatory Compliance" },
  { id: "wellbeing", label: "Wellbeing" },
];

export const categories: Category[] = [
  {
    slug: "employability",
    name: "Employability",
    description: "Job readiness, CV skills, and workplace confidence for Jobcentre-referred learners.",
    courseCount: 8,
  },
  {
    slug: "social-care",
    name: "Social Care",
    description: "Care-sector essentials aligned to everyday practice and Skills for Care themes.",
    courseCount: 10,
  },
  {
    slug: "childcare",
    name: "Childcare",
    description: "Safeguarding, development, and safe practice for childcare settings.",
    courseCount: 7,
  },
  {
    slug: "mandatory-compliance",
    name: "Mandatory Compliance",
    description: "Core compliance modules required across care and employability pathways.",
    courseCount: 9,
  },
  {
    slug: "wellbeing",
    name: "Wellbeing",
    description: "Mental health awareness and personal resilience for learners and staff.",
    courseCount: 5,
  },
];

export const courses: Course[] = [
  {
    id: "1",
    slug: "safeguarding-adults-awareness",
    title: "Safeguarding Adults Awareness",
    shortDescription: "Recognise harm, raise concerns, and protect adults at risk.",
    description:
      "A CPD-accredited introduction to adult safeguarding for care workers, support staff, and Jobcentre-referred learners preparing for care-sector roles in Greater Manchester.",
    category: "Social Care",
    categorySlug: "social-care",
    instructor: "Amelia Clarke",
    difficulty: "Beginner",
    durationHours: 3,
    priceGbp: 0,
    rating: 4.8,
    students: 1240,
    popular: true,
    lessons: 8,
    accreditation: ["CPD-Accredited", "Skills for Care Aligned"],
    learningAims: [
      "Identify signs of abuse and neglect",
      "Know how and when to raise a concern",
      "Understand your role in multi-agency safeguarding",
    ],
    modules: [
      {
        id: "m1",
        title: "What safeguarding means",
        type: "text",
        durationMin: 12,
        summary: "Key principles and who adults at risk are.",
      },
      {
        id: "m2",
        title: "Recognising harm",
        type: "video",
        durationMin: 14,
        summary: "Common indicators across care settings.",
      },
      {
        id: "m3",
        title: "Knowledge check",
        type: "quiz",
        durationMin: 10,
        summary: "Short quiz with no strict time lock.",
      },
    ],
    curriculum: [
      { title: "Foundations", lessons: ["What safeguarding means", "Roles and responsibilities"] },
      { title: "Practice", lessons: ["Recognising harm", "Raising concerns", "Knowledge check"] },
    ],
    status: "in_progress",
    progress: 45,
  },
  {
    id: "2",
    slug: "infection-prevention-control",
    title: "Infection Prevention & Control",
    shortDescription: "Hygiene, PPE, and infection control for care environments.",
    description:
      "Mandatory compliance training covering hand hygiene, PPE, and everyday infection prevention for social care and childcare settings.",
    category: "Mandatory Compliance",
    categorySlug: "mandatory-compliance",
    instructor: "Sarah Mitchell",
    difficulty: "Beginner",
    durationHours: 2.5,
    priceGbp: 0,
    rating: 4.7,
    students: 2105,
    popular: true,
    lessons: 7,
    accreditation: ["CPD-Accredited", "Mandatory Compliance"],
    learningAims: [
      "Apply correct hand hygiene",
      "Select and use PPE safely",
      "Reduce infection risk in daily practice",
    ],
    modules: [
      {
        id: "m1",
        title: "Routes of infection",
        type: "text",
        durationMin: 10,
        summary: "How infections spread in care settings.",
      },
      {
        id: "m2",
        title: "PPE in practice",
        type: "video",
        durationMin: 12,
        summary: "Donning and doffing essentials.",
      },
      {
        id: "m3",
        title: "Knowledge check",
        type: "quiz",
        durationMin: 8,
        summary: "Confirm understanding before certificate.",
      },
    ],
    curriculum: [
      { title: "Prevention", lessons: ["Routes of infection", "Hand hygiene", "PPE in practice"] },
      { title: "Assessment", lessons: ["Knowledge check"] },
    ],
    status: "completed",
    progress: 100,
  },
  {
    id: "3",
    slug: "employability-job-ready-skills",
    title: "Job-Ready Employability Skills",
    shortDescription: "CV, interviews, and workplace confidence for jobseekers.",
    description:
      "Practical employability training for unemployed adults and Jobcentre-referred learners covering applications, interviews, and first-week workplace confidence.",
    category: "Employability",
    categorySlug: "employability",
    instructor: "James Okonkwo",
    difficulty: "Beginner",
    durationHours: 4,
    priceGbp: 0,
    rating: 4.9,
    students: 980,
    popular: true,
    lessons: 10,
    accreditation: ["CPD-Accredited"],
    learningAims: [
      "Build a clear CV and application",
      "Prepare for common interview questions",
      "Understand workplace expectations",
    ],
    modules: [
      {
        id: "m1",
        title: "Your skills story",
        type: "text",
        durationMin: 15,
        summary: "Identify transferable strengths.",
      },
      {
        id: "m2",
        title: "Interview practice",
        type: "video",
        durationMin: 18,
        summary: "Structured answers that sound natural.",
      },
      {
        id: "m3",
        title: "Knowledge check",
        type: "quiz",
        durationMin: 10,
        summary: "Check readiness before applying.",
      },
    ],
    curriculum: [
      { title: "Applications", lessons: ["Your skills story", "CVs that get read"] },
      { title: "Interviews", lessons: ["Interview practice", "Knowledge check"] },
    ],
    status: "in_progress",
    progress: 20,
  },
  {
    id: "4",
    slug: "child-safeguarding-fundamentals",
    title: "Child Safeguarding Fundamentals",
    shortDescription: "Protect children and act early when concerns arise.",
    description:
      "Introductory safeguarding for childcare assistants and support staff, focused on recognition, recording, and reporting.",
    category: "Childcare",
    categorySlug: "childcare",
    instructor: "Priya Shah",
    difficulty: "Beginner",
    durationHours: 3,
    priceGbp: 0,
    rating: 4.8,
    students: 760,
    popular: true,
    lessons: 8,
    accreditation: ["CPD-Accredited", "Skills for Care Aligned"],
    learningAims: [
      "Spot indicators of concern",
      "Record information clearly",
      "Follow local reporting pathways",
    ],
    modules: [
      {
        id: "m1",
        title: "Keeping children safe",
        type: "text",
        durationMin: 12,
        summary: "Principles of child safeguarding.",
      },
      {
        id: "m2",
        title: "Recording and reporting",
        type: "video",
        durationMin: 15,
        summary: "What good notes look like.",
      },
      {
        id: "m3",
        title: "Knowledge check",
        type: "quiz",
        durationMin: 10,
        summary: "Confirm key actions.",
      },
    ],
    curriculum: [
      { title: "Awareness", lessons: ["Keeping children safe", "Indicators of concern"] },
      { title: "Action", lessons: ["Recording and reporting", "Knowledge check"] },
    ],
    status: "not_started",
    progress: 0,
  },
  {
    id: "5",
    slug: "mental-health-awareness-workplace",
    title: "Mental Health Awareness at Work",
    shortDescription: "Support wellbeing and reduce stigma in everyday roles.",
    description:
      "Wellbeing-focused CPD for learners and local care-provider staff on recognising stress, starting supportive conversations, and knowing when to signpost.",
    category: "Wellbeing",
    categorySlug: "wellbeing",
    instructor: "Helen Brooks",
    difficulty: "Beginner",
    durationHours: 2,
    priceGbp: 0,
    rating: 4.6,
    students: 640,
    popular: false,
    lessons: 6,
    accreditation: ["CPD-Accredited"],
    learningAims: [
      "Recognise common wellbeing pressures",
      "Have supportive conversations",
      "Signpost to appropriate help",
    ],
    modules: [
      {
        id: "m1",
        title: "Understanding wellbeing",
        type: "text",
        durationMin: 10,
        summary: "Stress, resilience, and stigma.",
      },
      {
        id: "m2",
        title: "Supportive conversations",
        type: "video",
        durationMin: 12,
        summary: "Simple language that helps.",
      },
      {
        id: "m3",
        title: "Knowledge check",
        type: "quiz",
        durationMin: 8,
        summary: "Check confidence to support others.",
      },
    ],
    curriculum: [
      { title: "Awareness", lessons: ["Understanding wellbeing", "Supportive conversations"] },
      { title: "Assessment", lessons: ["Knowledge check"] },
    ],
    status: "not_started",
    progress: 0,
  },
  {
    id: "6",
    slug: "moving-handling-awareness",
    title: "Moving & Handling Awareness",
    shortDescription: "Safer moving and handling principles for care roles.",
    description:
      "Skills for Care aligned awareness training on risk assessment, safer techniques, and when to seek specialist support.",
    category: "Social Care",
    categorySlug: "social-care",
    instructor: "Sarah Mitchell",
    difficulty: "Beginner",
    durationHours: 2.5,
    priceGbp: 0,
    rating: 4.7,
    students: 1520,
    popular: false,
    lessons: 7,
    accreditation: ["CPD-Accredited", "Skills for Care Aligned"],
    learningAims: [
      "Assess moving and handling risks",
      "Apply safer principles",
      "Know limits of your role",
    ],
    modules: [
      {
        id: "m1",
        title: "Risk assessment basics",
        type: "text",
        durationMin: 12,
        summary: "TILE and everyday hazards.",
      },
      {
        id: "m2",
        title: "Safer practice examples",
        type: "video",
        durationMin: 14,
        summary: "Do's and don'ts in care settings.",
      },
      {
        id: "m3",
        title: "Knowledge check",
        type: "quiz",
        durationMin: 8,
        summary: "Confirm safer decision-making.",
      },
    ],
    curriculum: [
      { title: "Safety", lessons: ["Risk assessment basics", "Safer practice examples"] },
      { title: "Assessment", lessons: ["Knowledge check"] },
    ],
    status: "not_started",
    progress: 0,
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getPopularCourses() {
  return courses.filter((course) => course.popular);
}

export function getLearnerCourses() {
  return courses.filter((course) => course.status && course.status !== "not_started");
}

export function getCompletedCourses() {
  return courses.filter((course) => course.status === "completed");
}
