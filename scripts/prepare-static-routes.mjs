import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const dist = join(process.cwd(), "dist");
const indexPath = join(dist, "index.html");

if (!existsSync(indexPath)) {
  console.error("dist/index.html missing — run vite build first");
  process.exit(1);
}

const html = readFileSync(indexPath, "utf8");
copyFileSync(indexPath, join(dist, "404.html"));

const routes = [
  "about",
  "contact",
  "courses",
  "categories",
  "pricing",
  "corporate",
  "portals",
  "company",
  "how-to-book",
  "certificate-guidance",
  "cpd-certificates",
  "become-instructor",
  "faqs",
  "blog",
  "pay",
  "terms",
  "privacy",
  "cookies",
  "accessibility",
  "safeguarding",
  "refunds",
  "login",
  "register",
  "forgot-password",
  "admin/login",
  "instructor/login",
  "business/login",
  "auth/callback",
  "verify",
  "student/dashboard",
  "student/catalogue",
  "student/courses",
  "student/certificates",
  "student/support",
  "student/settings",
  "admin/dashboard",
  "admin/students",
  "admin/trainers",
  "admin/courses",
  "admin/scorm",
  "admin/payments",
  "admin/enquiries",
  "admin/revenue",
  "admin/organisations",
  "instructor/dashboard",
  "instructor/courses",
  "instructor/students",
  "instructor/lectures",
  "instructor/scorm",
  "business/dashboard",
  "business/people",
  "business/training",
  "business/reports",
];

for (const route of routes) {
  const target = join(dist, route, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

console.log(`Prepared ${routes.length} static route stubs + 404.html`);
