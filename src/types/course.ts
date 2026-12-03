export type CourseDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type AccreditationTag = "Professional development" | "Skills for Care Aligned" | "Mandatory Compliance";

export type CourseFilter =
  | "all"
  | "employability"
  | "social-care"
  | "childcare"
  | "mandatory-compliance"
  | "wellbeing";

export type CourseStatus = "not_started" | "in_progress" | "completed";

export type CourseModule = {
  id: string;
  title: string;
  type: "text" | "video" | "quiz";
  durationMin: number;
  summary: string;
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  categorySlug: CourseFilter;
  instructor: string;
  difficulty: CourseDifficulty;
  durationHours: number;
  priceGbp: number;
  rating: number;
  students: number;
  popular: boolean;
  lessons: number;
  accreditation: AccreditationTag[];
  learningAims: string[];
  modules: CourseModule[];
  curriculum: { title: string; lessons: string[] }[];
  status?: CourseStatus;
  progress?: number;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  courseCount: number;
};

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  period?: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author?: string;
};
