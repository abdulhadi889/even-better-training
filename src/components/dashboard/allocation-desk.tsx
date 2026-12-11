"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { allocateCourses, loadAllocationWorkspace, type AllocationWorkspace } from "@/lib/allocations";

const fieldClass =
  "h-11 w-full rounded-xl border border-[#d4a574]/30 bg-[#0b1011] px-3 text-sm text-white outline-none focus:border-[#e4c39a]";

export function AllocationDesk({
  mode,
  compact = false,
}: {
  mode: "admin" | "trainer";
  compact?: boolean;
}) {
  const [workspace, setWorkspace] = useState<AllocationWorkspace | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [organisationId, setOrganisationId] = useState("");
  const [organisationName, setOrganisationName] = useState("");
  const [kind, setKind] = useState<"student" | "trainer" | "organisation">("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [courseIds, setCourseIds] = useState<string[]>([]);

  async function refresh(preferId?: string) {
    const next = await loadAllocationWorkspace();
    setWorkspace(next);
    setOrganisationId((current) => {
      if (preferId && next.organisations.some((org) => org.id === preferId)) return preferId;
      if (current && current !== "new" && next.organisations.some((org) => org.id === current)) return current;
      return next.organisations[0]?.id || "";
    });
    setCourseIds((current) => {
      const allowed = next.staff ? next.courses : next.courses.filter((course) => next.allowedCourseIds.includes(course.id));
      const allowedIds = new Set(allowed.map((course) => course.id));
      return current.filter((id) => allowedIds.has(id));
    });
  }

  useEffect(() => {
    refresh().catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : "Allocations could not be loaded.");
    });
  }, []);

  const courseChoices = useMemo(() => {
    if (!workspace) return [];
    if (workspace.staff) return workspace.courses;
    return workspace.courses.filter((course) => workspace.allowedCourseIds.includes(course.id));
  }, [workspace]);

  const rows = workspace?.rows ?? [];
  const people = new Set(rows.map((row) => row.email.toLowerCase())).size;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!workspace) return;
    const form = new FormData(event.currentTarget);
    const submittedEmail = String(form.get("email") || email);
    const submittedName = String(form.get("fullName") || fullName);
    const submittedOrg = String(form.get("organisation") || organisationId);
    const submittedOrgName = String(form.get("organisationName") || organisationName);
    const submittedKind = String(form.get("kind") || kind) as typeof kind;
    setPending(true);
    setError(null);
    setNotice(null);
    try {
      const chosen = courseChoices.filter((item) => courseIds.includes(item.id));
      if (!chosen.length) throw new Error("Choose at least one course.");
      const saved = await allocateCourses({
        organisationId: submittedOrg === "new" ? "" : submittedOrg,
        organisationName: submittedOrgName || "Organisation",
        email: submittedEmail,
        fullName: submittedName,
        kind: mode === "trainer" ? "student" : submittedKind,
        courses: chosen.map((course) => ({ id: course.id, title: course.title })),
      });
      const countLabel = `${saved.assignedTitles.length} course${saved.assignedTitles.length === 1 ? "" : "s"}`;
      const skipped = saved.already.length ? ` Already allocated: ${saved.already.join(", ")}.` : "";
      setNotice(`Allocated ${countLabel} to ${submittedEmail.trim().toLowerCase()}.${skipped}`);
      setEmail("");
      setFullName("");
      setCourseIds([]);
      await refresh(saved.organisationId);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not allocate that course.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="portal-panel mt-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl text-[#f4efe6]">
            {mode === "admin" ? "Allocate courses" : "Your learners"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#cbbfae]">
            {mode === "admin"
              ? "Tick every course this person should have, then allocate them all at once. Trainers can pass those courses on to their workers or students."
              : "Tick the courses to give this person, then allocate them all at once."}
          </p>
        </div>
        <div className="flex gap-6 text-sm text-[#cbbfae]">
          <p>
            <span className="block font-heading text-2xl text-[#e4c39a]">{people}</span>
            People
          </p>
          <p>
            <span className="block font-heading text-2xl text-[#e4c39a]">{rows.length}</span>
            Allocations
          </p>
        </div>
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-rose-300">{error}</p> : null}
      {notice ? <p className="mt-4 text-sm font-semibold text-teal-200">{notice}</p> : null}

      {!compact && workspace && mode === "trainer" && courseChoices.length === 0 ? (
        <p className="mt-4 text-sm text-[#cbbfae]">
          An admin has not allocated any courses to your organisation yet. You can assign a course once it appears here.
        </p>
      ) : null}

      {!compact && workspace && (mode === "admin" || courseChoices.length > 0) ? (
        <form onSubmit={onSubmit} className="mt-5 grid gap-3 md:grid-cols-2">
          {mode === "admin" ? (
            <>
              <label className="text-sm text-[#cbbfae]">
                Organisation
                <select
                  name="organisation"
                  className={`${fieldClass} mt-1`}
                  value={organisationId}
                  onChange={(event) => setOrganisationId(event.target.value)}
                >
                  {workspace.organisations.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.name}
                    </option>
                  ))}
                  <option value="new">New organisation</option>
                </select>
              </label>
              {organisationId === "new" || workspace.organisations.length === 0 ? (
                <label className="text-sm text-[#cbbfae]">
                  Organisation name
                  <input
                    name="organisationName"
                    className={`${fieldClass} mt-1`}
                    value={organisationName}
                    onChange={(event) => setOrganisationName(event.target.value)}
                    required
                    placeholder="Organisation name"
                  />
                </label>
              ) : null}
              <label className="text-sm text-[#cbbfae]">
                Allocate to
                <select
                  name="kind"
                  className={`${fieldClass} mt-1`}
                  value={kind}
                  onChange={(event) => setKind(event.target.value as typeof kind)}
                >
                  <option value="student">Student</option>
                  <option value="trainer">Trainer</option>
                  <option value="organisation">Organisation</option>
                </select>
              </label>
            </>
          ) : null}
          <label className="text-sm text-[#cbbfae]">
            Name
            <input
              name="fullName"
              className={`${fieldClass} mt-1`}
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              placeholder="Full name"
            />
          </label>
          <label className="text-sm text-[#cbbfae]">
            Email
            <input
              name="email"
              className={`${fieldClass} mt-1`}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="name@organisation.com"
            />
          </label>
          <fieldset className="md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <legend className="text-sm font-semibold text-[#f4efe6]">Courses</legend>
                <p className="mt-1 text-xs text-[#a89886]">
                  {courseIds.length === 0
                    ? "Tick one or more courses."
                    : `${courseIds.length} selected`}
                </p>
              </div>
              <button
                type="button"
                className="text-xs font-semibold text-[#e4c39a]"
                onClick={() =>
                  setCourseIds((current) =>
                    current.length === courseChoices.length ? [] : courseChoices.map((course) => course.id),
                  )
                }
              >
                {courseIds.length === courseChoices.length && courseChoices.length ? "Clear all" : "Select all"}
              </button>
            </div>
            <div className="mt-3 grid max-h-72 gap-2 overflow-y-auto sm:grid-cols-2">
              {courseChoices.map((course) => {
                const checked = courseIds.includes(course.id);
                return (
                  <label
                    key={course.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 ${
                      checked
                        ? "border-[#e4c39a] bg-[#d4a574]/15"
                        : "border-[#d4a574]/25 bg-[#0b1011] hover:border-[#d4a574]/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 size-4 shrink-0 accent-[#e4c39a]"
                      checked={checked}
                      onChange={() =>
                        setCourseIds((current) =>
                          current.includes(course.id)
                            ? current.filter((id) => id !== course.id)
                            : [...current, course.id],
                        )
                      }
                    />
                    <span className="text-sm leading-snug text-[#f4efe6]">{course.title}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={pending || courseIds.length === 0}
              className="btn-gold rounded-full px-5 py-2.5 text-sm font-bold disabled:opacity-60"
            >
              {pending
                ? "Allocating…"
                : courseIds.length === 0
                  ? "Select courses to allocate"
                  : `Allocate ${courseIds.length} course${courseIds.length === 1 ? "" : "s"}`}
            </button>
          </div>
        </form>
      ) : null}

      <div className="mt-6 overflow-x-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-[#cbbfae]">{workspace ? "No courses allocated yet." : "Loading allocations…"}</p>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead className="text-[#cbbfae]">
              <tr>
                <th className="px-2 py-2 font-semibold">Person</th>
                {mode === "admin" ? <th className="px-2 py-2 font-semibold">Organisation</th> : null}
                <th className="px-2 py-2 font-semibold">Course</th>
                <th className="px-2 py-2 font-semibold">Progress</th>
              </tr>
            </thead>
            <tbody>
              {(compact ? rows.slice(0, 5) : rows).map((row) => (
                <tr key={row.id} className="border-t border-[#d4a574]/15">
                  <td className="px-2 py-3">
                    <p className="font-semibold text-[#f4efe6]">{row.name}</p>
                    <p className="text-[#cbbfae]">{row.email}</p>
                  </td>
                  {mode === "admin" ? <td className="px-2 py-3 text-[#cbbfae]">{row.organisationName}</td> : null}
                  <td className="px-2 py-3 text-[#f4efe6]">{row.courseTitle}</td>
                  <td className="px-2 py-3 text-[#e4c39a]">{row.progress}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
