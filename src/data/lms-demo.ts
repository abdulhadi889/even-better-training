export type DemoStudent = {
  id: string;
  name: string;
  email: string;
  status: "active" | "invited" | "suspended";
  enrolledCourses: number;
  progressAvg: number;
  joinedAt: string;
  lastActive: string;
};

export type DemoTrainer = {
  id: string;
  name: string;
  email: string;
  specialty: string;
  courses: number;
  students: number;
  status: "active" | "pending" | "inactive";
  rating: number;
};

export type DemoLecture = {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  durationMin: number;
  status: "published" | "draft" | "processing";
  uploadedAt: string;
  views: number;
};

export type DemoEnrollment = {
  id: string;
  courseId: string;
  courseTitle: string;
  category: string;
  instructor: string;
  progress: number;
  status: "not_started" | "in_progress" | "completed";
  nextLecture: string;
  scheduledAt?: string;
  certificateReady?: boolean;
};

export type DemoRevenueRow = {
  id: string;
  date: string;
  customer: string;
  plan: string;
  amountGbp: number;
  status: "paid" | "refunded" | "pending";
};

export const demoStats = {
  admin: {
    students: 1284,
    trainers: 46,
    courses: 62,
    activeSubscriptions: 893,
    mrrGbp: 24860,
    revenueMonthGbp: 31240,
    completionRate: 78,
    certificatesIssued: 412,
  },
  trainer: {
    assignedCourses: 4,
    activeStudents: 186,
    pendingGrading: 11,
    lecturesUploaded: 28,
    avgProgress: 64,
  },
  student: {
    enrolled: 4,
    inProgress: 2,
    completed: 1,
    certificates: 1,
    studyHoursWeek: 6.5,
  },
};

export const demoStudents: DemoStudent[] = [
  {
    id: "stu_1",
    name: "Aisha Khan",
    email: "aisha.khan@example.com",
    status: "active",
    enrolledCourses: 3,
    progressAvg: 72,
    joinedAt: "2026-08-12",
    lastActive: "2026-11-03",
  },
  {
    id: "stu_2",
    name: "Ben Cooper",
    email: "ben.cooper@example.com",
    status: "active",
    enrolledCourses: 2,
    progressAvg: 41,
    joinedAt: "2026-09-01",
    lastActive: "2026-11-02",
  },
  {
    id: "stu_3",
    name: "Chloe Hughes",
    email: "chloe.hughes@example.com",
    status: "invited",
    enrolledCourses: 0,
    progressAvg: 0,
    joinedAt: "2026-10-28",
    lastActive: "—",
  },
  {
    id: "stu_4",
    name: "Daniel Mensah",
    email: "daniel.mensah@example.com",
    status: "active",
    enrolledCourses: 5,
    progressAvg: 88,
    joinedAt: "2026-06-18",
    lastActive: "2026-11-03",
  },
  {
    id: "stu_5",
    name: "Emily Wright",
    email: "emily.wright@example.com",
    status: "suspended",
    enrolledCourses: 1,
    progressAvg: 15,
    joinedAt: "2026-07-22",
    lastActive: "2026-09-14",
  },
  {
    id: "stu_6",
    name: "Farah Ali",
    email: "farah.ali@example.com",
    status: "active",
    enrolledCourses: 2,
    progressAvg: 56,
    joinedAt: "2026-09-19",
    lastActive: "2026-11-01",
  },
];

export const demoTrainers: DemoTrainer[] = [
  {
    id: "tr_1",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@positivefuturestraining.co.uk",
    specialty: "Health & Safety",
    courses: 5,
    students: 420,
    status: "active",
    rating: 4.9,
  },
  {
    id: "tr_2",
    name: "James Okonkwo",
    email: "james.okonkwo@positivefuturestraining.co.uk",
    specialty: "Leadership",
    courses: 4,
    students: 310,
    status: "active",
    rating: 4.8,
  },
  {
    id: "tr_3",
    name: "Priya Shah",
    email: "priya.shah@positivefuturestraining.co.uk",
    specialty: "Customer Service",
    courses: 3,
    students: 510,
    status: "active",
    rating: 4.7,
  },
  {
    id: "tr_4",
    name: "Daniel Reeves",
    email: "daniel.reeves@positivefuturestraining.co.uk",
    specialty: "Cyber Awareness",
    courses: 2,
    students: 640,
    status: "pending",
    rating: 4.6,
  },
  {
    id: "tr_5",
    name: "Amelia Clarke",
    email: "amelia.clarke@positivefuturestraining.co.uk",
    specialty: "HR & Compliance",
    courses: 3,
    students: 220,
    status: "inactive",
    rating: 4.5,
  },
];

export const demoLectures: DemoLecture[] = [
  {
    id: "lec_1",
    title: "Why workplace safety matters",
    courseId: "1",
    courseTitle: "Workplace Health & Safety Essentials",
    durationMin: 12,
    status: "published",
    uploadedAt: "2026-10-02",
    views: 1840,
  },
  {
    id: "lec_2",
    title: "Hazard identification walkthrough",
    courseId: "1",
    courseTitle: "Workplace Health & Safety Essentials",
    durationMin: 18,
    status: "published",
    uploadedAt: "2026-10-05",
    views: 1622,
  },
  {
    id: "lec_3",
    title: "Setting expectations as a new manager",
    courseId: "2",
    courseTitle: "Leadership Fundamentals",
    durationMin: 22,
    status: "published",
    uploadedAt: "2026-10-12",
    views: 980,
  },
  {
    id: "lec_4",
    title: "Running effective 1:1s",
    courseId: "2",
    courseTitle: "Leadership Fundamentals",
    durationMin: 16,
    status: "draft",
    uploadedAt: "2026-10-30",
    views: 0,
  },
  {
    id: "lec_5",
    title: "Phishing red flags",
    courseId: "4",
    courseTitle: "Cyber Awareness for Teams",
    durationMin: 14,
    status: "processing",
    uploadedAt: "2026-11-02",
    views: 0,
  },
  {
    id: "lec_6",
    title: "Complaint recovery frameworks",
    courseId: "3",
    courseTitle: "Customer Service Excellence",
    durationMin: 19,
    status: "published",
    uploadedAt: "2026-09-21",
    views: 2210,
  },
];

export const demoEnrollments: DemoEnrollment[] = [
  {
    id: "en_1",
    courseId: "1",
    courseTitle: "Workplace Health & Safety Essentials",
    category: "Health & Safety",
    instructor: "Sarah Mitchell",
    progress: 68,
    status: "in_progress",
    nextLecture: "Reporting concerns",
    scheduledAt: "2026-11-05T10:00:00",
  },
  {
    id: "en_2",
    courseId: "2",
    courseTitle: "Leadership Fundamentals",
    category: "Leadership & Management",
    instructor: "James Okonkwo",
    progress: 34,
    status: "in_progress",
    nextLecture: "Giving feedback",
    scheduledAt: "2026-11-06T14:30:00",
  },
  {
    id: "en_3",
    courseId: "4",
    courseTitle: "Cyber Awareness for Teams",
    category: "IT & Digital Skills",
    instructor: "Daniel Reeves",
    progress: 100,
    status: "completed",
    nextLecture: "Course complete",
    certificateReady: true,
  },
  {
    id: "en_4",
    courseId: "3",
    courseTitle: "Customer Service Excellence",
    category: "Customer Service",
    instructor: "Priya Shah",
    progress: 0,
    status: "not_started",
    nextLecture: "Customer expectations",
    scheduledAt: "2026-11-08T09:00:00",
  },
];

export const demoRevenue: DemoRevenueRow[] = [
  {
    id: "rev_1",
    date: "2026-11-03",
    customer: "Brightside Retail Ltd",
    plan: "Business",
    amountGbp: 1290,
    status: "paid",
  },
  {
    id: "rev_2",
    date: "2026-11-02",
    customer: "Aisha Khan",
    plan: "Pro",
    amountGbp: 29,
    status: "paid",
  },
  {
    id: "rev_3",
    date: "2026-11-01",
    customer: "Northwind Care Group",
    plan: "Business",
    amountGbp: 2490,
    status: "paid",
  },
  {
    id: "rev_4",
    date: "2026-10-30",
    customer: "Ben Cooper",
    plan: "Individual",
    amountGbp: 49,
    status: "refunded",
  },
  {
    id: "rev_5",
    date: "2026-10-28",
    customer: "Harbour Logistics",
    plan: "Business",
    amountGbp: 1890,
    status: "pending",
  },
  {
    id: "rev_6",
    date: "2026-10-27",
    customer: "Daniel Mensah",
    plan: "Pro",
    amountGbp: 29,
    status: "paid",
  },
];

export const demoMonthlyRevenue = [
  { month: "Jun", amount: 18400 },
  { month: "Jul", amount: 20120 },
  { month: "Aug", amount: 22350 },
  { month: "Sep", amount: 24890 },
  { month: "Oct", amount: 27640 },
  { month: "Nov", amount: 31240 },
];

export const demoAdminCourses = [
  {
    id: "1",
    title: "Workplace Health & Safety Essentials",
    trainer: "Sarah Mitchell",
    students: 2140,
    priceGbp: 49,
    status: "published" as const,
  },
  {
    id: "2",
    title: "Leadership Fundamentals",
    trainer: "James Okonkwo",
    students: 1680,
    priceGbp: 79,
    status: "published" as const,
  },
  {
    id: "3",
    title: "Customer Service Excellence",
    trainer: "Priya Shah",
    students: 3120,
    priceGbp: 39,
    status: "published" as const,
  },
  {
    id: "4",
    title: "Cyber Awareness for Teams",
    trainer: "Daniel Reeves",
    students: 4050,
    priceGbp: 29,
    status: "published" as const,
  },
  {
    id: "5",
    title: "Equality, Diversity & Inclusion at Work",
    trainer: "Amelia Clarke",
    students: 1890,
    priceGbp: 45,
    status: "draft" as const,
  },
];

export const demoTrainerStudents = [
  {
    id: "ts_1",
    name: "Aisha Khan",
    email: "aisha.khan@example.com",
    course: "Workplace Health & Safety Essentials",
    progress: 72,
    lastLesson: "Reporting concerns",
    status: "on_track" as const,
  },
  {
    id: "ts_2",
    name: "Ben Cooper",
    email: "ben.cooper@example.com",
    course: "Leadership Fundamentals",
    progress: 34,
    lastLesson: "Setting expectations",
    status: "at_risk" as const,
  },
  {
    id: "ts_3",
    name: "Daniel Mensah",
    email: "daniel.mensah@example.com",
    course: "Workplace Health & Safety Essentials",
    progress: 91,
    lastLesson: "Final assessment",
    status: "on_track" as const,
  },
  {
    id: "ts_4",
    name: "Farah Ali",
    email: "farah.ali@example.com",
    course: "Cyber Awareness for Teams",
    progress: 56,
    lastLesson: "Password hygiene",
    status: "on_track" as const,
  },
  {
    id: "ts_5",
    name: "Emily Wright",
    email: "emily.wright@example.com",
    course: "Leadership Fundamentals",
    progress: 12,
    lastLesson: "Leading with clarity",
    status: "behind" as const,
  },
];

export const demoStudyPlan = [
  {
    id: "plan_1",
    day: "Wed 5 Nov",
    time: "10:00",
    course: "Workplace Health & Safety Essentials",
    lecture: "Reporting concerns",
    durationMin: 18,
  },
  {
    id: "plan_2",
    day: "Thu 6 Nov",
    time: "14:30",
    course: "Leadership Fundamentals",
    lecture: "Giving feedback",
    durationMin: 22,
  },
  {
    id: "plan_3",
    day: "Sat 8 Nov",
    time: "09:00",
    course: "Customer Service Excellence",
    lecture: "Customer expectations",
    durationMin: 15,
  },
  {
    id: "plan_4",
    day: "Mon 10 Nov",
    time: "19:00",
    course: "Leadership Fundamentals",
    lecture: "Delegation",
    durationMin: 20,
  },
];
