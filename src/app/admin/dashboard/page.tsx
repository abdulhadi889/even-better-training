import type { Metadata } from "next";
import Link from "next/link";
import { PortalShell } from "@/components/dashboard/portal-shell";
import { listCatalogueCourses } from "@/lib/scorm-catalogue";
import { requirePortalAccess } from "@/lib/portal-access";

export const instant = false;
export const metadata: Metadata = { title: "Admin dashboard" };

const manageLinks = [
  { href: "/admin/students", label: "Manage students", detail: "Enrolments and progress" },
  { href: "/admin/trainers", label: "Manage trainers", detail: "Studio access" },
  { href: "/admin/scorm", label: "Course bundles", detail: "Upload SCORM zip bundles" },
  { href: "/admin/payments", label: "Payments", detail: "Accept or decline transfers" },
  { href: "/admin/enquiries", label: "Enquiries", detail: "Contact and applications" },
  { href: "/admin/courses", label: "Course catalogue", detail: "Uploaded courses" },
] as const;

export default async function AdminDashboardPage() {
  const access = await requirePortalAccess("admin");
  const { courses } = await listCatalogueCourses();

  return (
    <PortalShell
      product="Admin Console"
      title="Administration"
      email={access.email}
      roles={access.roles}
      portal="admin"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">
        Admin console
      </p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Platform overview</h1>
      <p className="mt-2 max-w-2xl text-[#cbbfae]">
        Learners, trainers, courses, and revenue in one place.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Students" value="0" />
        <Card label="Trainers" value="0" />
        <Card label="Courses" value={String(courses.length)} />
        <Card label="MRR" value="£0" />
      </div>

      <section className="portal-panel mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl text-[#f4efe6]">Revenue overview</h2>
          <Link href="/admin/revenue" className="text-sm font-semibold text-[#e4c39a]">
            View all revenue
          </Link>
        </div>
        <p className="mt-4 text-sm text-[#cbbfae]">No payments yet.</p>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="portal-panel p-6">
          <h2 className="font-heading text-lg text-[#f4efe6]">Manage platform</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {manageLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-[#d4a574]/20 bg-white/5 px-4 py-3 transition hover:border-[#d4a574]/50"
              >
                <p className="font-semibold text-[#f4efe6]">{item.label}</p>
                <p className="text-sm text-[#cbbfae]">{item.detail}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="portal-panel p-6">
          <h2 className="font-heading text-lg text-[#f4efe6]">Latest payments</h2>
          <p className="mt-4 text-sm text-[#cbbfae]">No payments yet.</p>
        </div>
      </section>
    </PortalShell>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="portal-panel p-5">
      <p className="text-xs font-semibold tracking-wide text-[#cbbfae] uppercase">{label}</p>
      <p className="mt-2 font-heading text-3xl text-[#e4c39a]">{value}</p>
    </div>
  );
}
