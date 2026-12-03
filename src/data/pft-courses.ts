import type { Category, Course, CourseFilter } from "@/types/course";

/** Legacy category chips kept for layout compatibility. Courses now come from SCORM uploads. */
export const catalogueFilters: { id: CourseFilter; label: string }[] = [
  { id: "all", label: "All" },
];

export const categories: Category[] = [];

/**
 * Built-in demo courses removed.
 * New courses must be uploaded as SCORM zip bundles via Admin/Trainer SCORM library.
 */
export const courses: Course[] = [];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getPopularCourses() {
  return courses.filter((course) => course.popular);
}

export function getLearnerCourses() {
  return courses;
}

export function getCompletedCourses() {
  return courses.filter((course) => course.status === "completed");
}
