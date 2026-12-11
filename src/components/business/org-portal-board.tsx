"use client";

import { useEffect, useState, useTransition } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  CircleDashed,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { studyPackages, type StudyPackageId } from "@/config/packages";
import { entitlementForPackage, formatCourseSlots } from "@/config/org-packages";
import type { OrganisationWorkspace, OrgMemberRecord, OrgMemberStatus } from "@/lib/organisations";
import {
  assignCourseToAllActive,
  assignCoursesToEmail,
  inviteOrganisationMember,
  removeOrganisationMember,
  setOrganisationMemberStatus,
  setOrganisationPackage,
  toggleOrganisationAssignment,
} from "@/features/organisations/actions";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type OrgBoardView = "overview" | "people" | "training" | "reports";

export function OrgPortalBoard({
  view,
  workspace,
  onViewChange,
  onWorkspaceChange,
}: {
  view: OrgBoardView;
  workspace: OrganisationWorkspace;
  onViewChange?: (view: OrgBoardView) => void;
  onWorkspaceChange?: (workspace: OrganisationWorkspace) => void;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const insights = workspace.insights;

  function run(action: () => Promise<{ ok: boolean; error?: string }>, optimistic?: OrganisationWorkspace) {
    setError(null);
    if (optimistic) onWorkspaceChange?.(optimistic);
    startTransition(() => {
      void action().then((result) => {
        if (!result.ok) {
          setError(result.error || "Something went wrong.");
          if (optimistic) onWorkspaceChange?.(workspace);
        }
      });
    });
  }

  function changePackage(packageId: StudyPackageId) {
    const entitlement = entitlementForPackage(packageId);
    const next: OrganisationWorkspace = {
      ...workspace,
      packageId,
      packageLabel: entitlement.label,
      seatLimit: entitlement.seats,
      courseSlotLimit: entitlement.courseSlots === "unlimited" ? null : entitlement.courseSlots,
      insights: {
        ...workspace.insights,
        seatsRemaining: Math.max(0, entitlement.seats - workspace.insights.activeSeats),
        seatUsage: entitlement.seats
          ? Math.min(100, Math.round((workspace.insights.activeSeats / entitlement.seats) * 100))
          : 0,
        coursesRemaining:
          entitlement.courseSlots === "unlimited"
            ? null
            : Math.max(0, entitlement.courseSlots - workspace.insights.assignments),
      },
    };
    run(() => setOrganisationPackage(packageId), next);
  }

  return (
    <div className="org-board space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-teal-300 uppercase">
            Organisation portal
          </p>
          <h1 className="mt-2 font-heading text-3xl text-[#f4efe6] sm:text-4xl">{viewTitle(view)}</h1>
          <p className="mt-2 max-w-2xl text-[#9fc9c2]">
            Live seats and training for {workspace.name}. Limits follow your free organisation plan —{" "}
            {workspace.packageLabel}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onViewChange?.("overview")}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-full border-teal-400/35 bg-transparent text-[#e8f7f4] hover:bg-teal-400/10",
              view === "overview" && "border-teal-300/60 bg-teal-400/10",
            )}
          >
            Packages
          </button>
          <button
            type="button"
            onClick={() => onViewChange?.("training")}
            className={cn(
              buttonVariants(),
              "rounded-full border-0 bg-teal-400 font-semibold text-[#042f2e] hover:bg-teal-300",
              view === "training" && "ring-2 ring-teal-200/40",
            )}
          >
            Course library
          </button>
        </div>
      </header>

      {error ? (
        <p className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </p>
      ) : null}
      {pending ? <p className="text-sm text-[#9fc9c2]">Saving…</p> : null}

      {(view === "overview" || view === "reports") && (
        <InsightsStrip insights={insights} packageLabel={workspace.packageLabel} />
      )}

      {view === "overview" && (
        <OverviewPanels workspace={workspace} onPackageChange={changePackage} />
      )}

      {(view === "training" || view === "overview") && (
        <TrainingAllocator
          workspace={workspace}
          onToggle={(memberId, courseId, title) => {
            const members = workspace.members.map((member) => {
              if (member.id !== memberId) return member;
              const has = member.assignedCourseIds.includes(courseId);
              return {
                ...member,
                assignedCourseIds: has
                  ? member.assignedCourseIds.filter((id) => id !== courseId)
                  : [...member.assignedCourseIds, courseId],
              };
            });
            const assignments = members.reduce((sum, member) => sum + member.assignedCourseIds.length, 0);
            run(() => toggleOrganisationAssignment(memberId, courseId, title), {
              ...workspace,
              members,
              insights: {
                ...workspace.insights,
                assignments,
                coursesRemaining:
                  workspace.courseSlotLimit == null
                    ? null
                    : Math.max(0, workspace.courseSlotLimit - assignments),
              },
            });
          }}
          onAssignToPerson={(name, email, courses) => {
            const key = email.trim().toLowerCase();
            const existing = workspace.members.find((member) => member.email.toLowerCase() === key);
            const adding = courses.filter((course) => !existing?.assignedCourseIds.includes(course.id));
            const members = existing
              ? workspace.members.map((member) =>
                  member.id === existing.id
                    ? {
                        ...member,
                        assignedCourseIds: [...member.assignedCourseIds, ...adding.map((course) => course.id)],
                      }
                    : member,
                )
              : [
                  {
                    id: `pending-${key}`,
                    fullName: name.trim(),
                    email: key,
                    jobRole: "Learner",
                    status: "invited" as const,
                    userId: null,
                    assignedCourseIds: adding.map((course) => course.id),
                    progressAvg: 0,
                    lastActive: "—",
                  },
                  ...workspace.members,
                ];
            const assignments = members.reduce((sum, member) => sum + member.assignedCourseIds.length, 0);
            run(() => assignCoursesToEmail({ name, email: key, courses }), {
              ...workspace,
              members,
              insights: {
                ...workspace.insights,
                assignments,
                coursesRemaining:
                  workspace.courseSlotLimit == null
                    ? null
                    : Math.max(0, workspace.courseSlotLimit - assignments),
              },
            });
          }}
          onAssignAll={(courseId, title) => run(() => assignCourseToAllActive(courseId, title))}
        />
      )}

      {(view === "people" || view === "overview") && (
        <PeopleAllocator
          compact={view === "overview"}
          workspace={workspace}
          onShowAll={() => onViewChange?.("people")}
          onInvite={(input) => run(() => inviteOrganisationMember(input))}
          onStatus={(id, status) => run(() => setOrganisationMemberStatus(id, status))}
          onRemove={(id) => run(() => removeOrganisationMember(id))}
        />
      )}

      {view === "reports" && <ReportsPanel workspace={workspace} />}
    </div>
  );
}

function viewTitle(view: OrgBoardView) {
  switch (view) {
    case "people":
      return "People & seats";
    case "training":
      return "Course library";
    case "reports":
      return "Insights";
    default:
      return "Packages & overview";
  }
}

function InsightsStrip({
  insights,
  packageLabel,
}: {
  insights: OrganisationWorkspace["insights"];
  packageLabel: string;
}) {
  const cards = [
    {
      label: "Seats in use",
      value: `${insights.activeSeats}/${insights.activeSeats + insights.seatsRemaining}`,
      hint: `${insights.seatsRemaining} left · ${packageLabel}`,
      icon: Users,
    },
    {
      label: "Assignments",
      value: String(insights.assignments),
      hint:
        insights.coursesRemaining == null
          ? "Unlimited course slots"
          : `${insights.coursesRemaining} slots left`,
      icon: BookOpen,
    },
    {
      label: "Avg progress",
      value: `${insights.avgProgress}%`,
      hint: `${insights.completedish} near complete`,
      icon: CheckCircle2,
    },
    {
      label: "Needs attention",
      value: String(insights.atRisk),
      hint: insights.atRisk ? "Low progress with courses assigned" : "All learners on track",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={card.label}
          className="org-rise portal-panel border-teal-400/20 p-5"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9fc9c2] uppercase">
              {card.label}
            </p>
            <card.icon className="size-4 text-teal-300/80" />
          </div>
          <p className="mt-3 font-heading text-3xl text-[#f4efe6]">{card.value}</p>
          <p className="mt-1 text-sm text-[#7f9a94]">{card.hint}</p>
        </div>
      ))}
    </div>
  );
}

function OverviewPanels({
  workspace,
  onPackageChange,
}: {
  workspace: OrganisationWorkspace;
  onPackageChange: (id: StudyPackageId) => void;
}) {
  const insights = workspace.insights;
  const ring = 2 * Math.PI * 42;
  const dash = (insights.seatUsage / 100) * ring;
  const attention = workspace.members
    .filter(
      (m) =>
        m.status === "invited" ||
        (m.status === "active" && m.progressAvg < 40 && m.assignedCourseIds.length > 0),
    )
    .slice(0, 5);

  return (
    <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="org-rise portal-panel relative overflow-hidden border-teal-400/20 p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-teal-400/10 blur-2xl" />
        <p className="text-[11px] font-semibold tracking-[0.18em] text-teal-300 uppercase">
          Package capacity
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-6">
          <div className="relative grid size-28 place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(45,212,191,0.15)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${dash} ${ring}`}
                className="org-ring"
              />
            </svg>
            <div className="text-center">
              <p className="font-heading text-2xl text-[#f4efe6]">{insights.seatUsage}%</p>
              <p className="text-[10px] tracking-wide text-teal-300/80 uppercase">Seats</p>
            </div>
          </div>
          <div className="min-w-0 flex-1 basis-56">
            <p className="font-heading text-2xl text-[#f4efe6]">
              {insights.activeSeats} of {workspace.seatLimit} seats allocated
            </p>
            <p className="mt-2 text-sm text-[#9fc9c2]">
              {formatCourseSlots(workspace.courseSlotLimit ?? "unlimited")} · {insights.assignments}{" "}
              currently assigned.
            </p>
            <label className="mt-4 block text-xs font-semibold tracking-wide text-[#9fc9c2] uppercase">
              Active package
              <select
                className="mt-2 w-full rounded-xl border border-teal-400/25 bg-[#0b1415] px-3 py-2.5 text-sm text-[#f4efe6]"
                value={workspace.packageId}
                onChange={(e) => onPackageChange(e.target.value as StudyPackageId)}
              >
                {studyPackages.map((pack) => (
                  <option key={pack.id} value={pack.id}>
                    {pack.name} · {pack.priceLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="org-rise portal-panel border-teal-400/20 p-6" style={{ animationDelay: "80ms" }}>
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-teal-300" />
          <p className="text-[11px] font-semibold tracking-[0.18em] text-teal-300 uppercase">
            Attention queue
          </p>
        </div>
        <ul className="mt-4 space-y-3">
          {attention.map((m) => (
            <li
              key={m.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5"
            >
              <div>
                <p className="font-semibold text-[#f4efe6]">{m.fullName}</p>
                <p className="text-xs text-[#7f9a94]">
                  {m.status === "invited" ? "Invite pending" : `${m.progressAvg}% · needs nudge`}
                </p>
              </div>
              <StatusPill status={m.status} />
            </li>
          ))}
          {!attention.length ? (
            <p className="text-sm text-[#9fc9c2]">No urgent items — team looks healthy.</p>
          ) : null}
        </ul>
      </div>
    </section>
  );
}

function PeopleAllocator({
  compact,
  workspace,
  onInvite,
  onStatus,
  onRemove,
  onShowAll,
}: {
  compact?: boolean;
  workspace: OrganisationWorkspace;
  onInvite: (input: { name: string; email: string; role: string }) => void;
  onStatus: (id: string, status: OrgMemberStatus) => void;
  onRemove: (id: string) => void;
  onShowAll?: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Carer");
  const list = compact ? workspace.members.slice(0, 4) : workspace.members;
  const full = workspace.insights.activeSeats >= workspace.seatLimit;

  return (
    <section className="org-rise portal-panel border-teal-400/20 p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-teal-300 uppercase">People</p>
          <h2 className="mt-1 font-heading text-2xl text-[#f4efe6]">Allocate seats</h2>
          <p className="mt-1 text-sm text-[#9fc9c2]">
            {workspace.insights.activeSeats}/{workspace.seatLimit} seats used · invite real staff emails.
          </p>
        </div>
        {compact ? (
          <button type="button" onClick={onShowAll} className="text-sm font-semibold text-teal-200">
            Manage all people
          </button>
        ) : null}
      </div>

      <form
        className="mt-5 grid gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/[0.04] p-4 sm:grid-cols-[1fr_1fr_auto_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          onInvite({ name, email, role });
          setName("");
          setEmail("");
        }}
      >
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          required
          className="border-teal-400/25 bg-[#0b1415] text-[#f4efe6]"
        />
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="work@email.com"
          type="email"
          required
          className="border-teal-400/25 bg-[#0b1415] text-[#f4efe6]"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-xl border border-teal-400/25 bg-[#0b1415] px-3 py-2 text-sm text-[#f4efe6]"
        >
          {["Carer", "Manager", "Admin", "Support"].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={full}
          className={cn(
            buttonVariants(),
            "rounded-full border-0 bg-teal-400 font-semibold text-[#042f2e] hover:bg-teal-300 disabled:opacity-40",
          )}
        >
          <UserPlus className="size-4" />
          Invite
        </button>
      </form>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-[11px] tracking-[0.14em] text-[#7f9a94] uppercase">
            <tr className="border-b border-white/10">
              <th className="py-2 pr-3 font-semibold">Person</th>
              <th className="py-2 pr-3 font-semibold">Role</th>
              <th className="py-2 pr-3 font-semibold">Courses</th>
              <th className="py-2 pr-3 font-semibold">Progress</th>
              <th className="py-2 pr-3 font-semibold">Status</th>
              <th className="py-2 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((member) => (
              <tr key={member.id} className="border-b border-white/5">
                <td className="py-3 pr-3">
                  <p className="font-semibold text-[#f4efe6]">{member.fullName}</p>
                  <p className="text-xs text-[#7f9a94]">{member.email}</p>
                </td>
                <td className="py-3 pr-3 text-[#cde7e1]">{member.jobRole}</td>
                <td className="py-3 pr-3 text-[#cde7e1]">{member.assignedCourseIds.length}</td>
                <td className="py-3 pr-3">
                  <ProgressBar value={member.progressAvg} />
                </td>
                <td className="py-3 pr-3">
                  <StatusPill status={member.status} />
                </td>
                <td className="py-3">
                  <div className="flex flex-wrap gap-2">
                    {member.status !== "active" ? (
                      <button
                        type="button"
                        className="text-xs font-semibold text-teal-200"
                        onClick={() => onStatus(member.id, "active")}
                      >
                        Activate
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="text-xs font-semibold text-[#e4c39a]"
                        onClick={() => onStatus(member.id, "paused")}
                      >
                        Pause
                      </button>
                    )}
                    <button
                      type="button"
                      className="text-xs font-semibold text-rose-300"
                      onClick={() => onRemove(member.id)}
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!list.length ? (
              <tr>
                <td colSpan={6} className="py-6 text-sm text-[#9fc9c2]">
                  <span className="sticky left-0 block max-w-[17rem] sm:max-w-none">No staff invited yet. Add the first person above.</span>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TrainingAllocator({
  workspace,
  onToggle,
  onAssignToPerson,
  onAssignAll,
}: {
  workspace: OrganisationWorkspace;
  onToggle: (memberId: string, courseId: string, title: string) => void;
  onAssignToPerson: (name: string, email: string, courses: { id: string; title: string }[]) => void;
  onAssignAll: (courseId: string, title: string) => void;
}) {
  const [memberId, setMemberId] = useState(workspace.members[0]?.id ?? "");
  const [personName, setPersonName] = useState(workspace.members[0]?.fullName ?? "");
  const [personEmail, setPersonEmail] = useState(workspace.members[0]?.email ?? "");
  const [picked, setPicked] = useState<string[]>([]);
  useEffect(() => {
    if (memberId && !workspace.members.some((m) => m.id === memberId)) {
      setMemberId(workspace.members[0]?.id ?? "");
    }
  }, [workspace.members, memberId]);
  const selected = workspace.members.find((m) => m.id === memberId);
  const courses = workspace.catalogue;
  const atCap =
    workspace.courseSlotLimit != null &&
    workspace.insights.assignments >= workspace.courseSlotLimit;
  const openCourses = courses.filter((course) => !selected?.assignedCourseIds.includes(course.id));
  const pickedCourses = openCourses.filter((course) => picked.includes(course.id));

  return (
    <section className="org-rise portal-panel border-teal-400/20 p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-teal-300 uppercase">Training</p>
          <h2 className="mt-1 font-heading text-2xl text-[#f4efe6]">Assign courses</h2>
          <p className="mt-1 max-w-xl text-sm text-[#9fc9c2]">
            Tick every course this person needs, then assign them together.
            {" "}
            {workspace.insights.assignments} assignment
            {workspace.insights.assignments === 1 ? "" : "s"} used
            {workspace.courseSlotLimit == null
              ? " · unlimited on organisation plan"
              : ` · ${workspace.courseSlotLimit} allowed`}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-[#9fc9c2]">
          Name
          <input
            value={personName}
            onChange={(event) => {
              setPersonName(event.target.value);
              setMemberId("");
            }}
            className="mt-1 w-full rounded-xl border border-teal-400/25 bg-[#0b1415] px-3 py-2 text-[#f4efe6]"
            placeholder="Learner name"
          />
        </label>
        <label className="text-sm text-[#9fc9c2]">
          Email
          <input
            value={personEmail}
            onChange={(event) => {
              setPersonEmail(event.target.value);
              setMemberId("");
            }}
            className="mt-1 w-full rounded-xl border border-teal-400/25 bg-[#0b1415] px-3 py-2 text-[#f4efe6]"
            placeholder="name@company.co.uk"
          />
        </label>
      </div>

      {workspace.members.length ? (
        <label className="mt-4 block text-sm text-[#9fc9c2]">
          Or choose someone already on a seat
          <select
            className="mt-1 w-full rounded-xl border border-teal-400/25 bg-[#0b1415] px-3 py-2 text-[#f4efe6] sm:max-w-md"
            value={selected?.id ?? ""}
            onChange={(event) => {
              const next = workspace.members.find((member) => member.id === event.target.value);
              setMemberId(event.target.value);
              setPersonName(next?.fullName ?? "");
              setPersonEmail(next?.email ?? "");
              setPicked([]);
            }}
          >
            <option value="">New person</option>
            {workspace.members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.fullName}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {atCap ? (
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-100">
            <CircleDashed className="size-3.5" />
            Course slot limit reached for this package
          </p>
        ) : null}
        {openCourses.length > 0 ? (
          <button
            type="button"
            className="text-xs font-semibold text-teal-200"
            onClick={() =>
              setPicked((current) =>
                current.length === openCourses.length ? [] : openCourses.map((course) => course.id),
              )
            }
          >
            {pickedCourses.length === openCourses.length ? "Clear selection" : "Select all not yet assigned"}
          </button>
        ) : null}
        <button
          type="button"
          disabled={!pickedCourses.length || atCap || !personName.trim() || !personEmail.trim()}
          onClick={() => {
            if (!pickedCourses.length || !personName.trim() || !personEmail.trim()) return;
            onAssignToPerson(
              personName.trim(),
              personEmail.trim(),
              pickedCourses.map((course) => ({ id: course.id, title: course.title })),
            );
            setPicked([]);
          }}
          className="rounded-full bg-teal-400 px-4 py-2 text-sm font-bold text-[#042f2e] disabled:opacity-40"
        >
          {pickedCourses.length
            ? `Assign ${pickedCourses.length} course${pickedCourses.length === 1 ? "" : "s"}`
            : "Select courses to assign"}
        </button>
      </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {courses.map((course) => {
              const assigned = selected?.assignedCourseIds.includes(course.id) ?? false;
              const checked = picked.includes(course.id);
              return (
                <div
                  key={course.id}
                  className={cn(
                    "rounded-2xl border px-4 py-4 transition",
                    assigned || checked ? "border-teal-300/50 bg-teal-400/10" : "border-white/10 bg-white/[0.03]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <label className="flex min-w-0 items-start gap-3">
                      {assigned ? null : (
                        <input
                          type="checkbox"
                          className="mt-1 size-4 accent-teal-300"
                          checked={checked}
                          disabled={atCap}
                          onChange={() =>
                            setPicked((current) =>
                              current.includes(course.id)
                                ? current.filter((id) => id !== course.id)
                                : [...current, course.id],
                            )
                          }
                        />
                      )}
                      <span>
                        <p className="font-semibold text-[#f4efe6]">{course.title}</p>
                        <p className="mt-1 text-xs text-[#7f9a94]">
                          {course.category} · {course.minutes} min
                        </p>
                      </span>
                    </label>
                    {assigned ? (
                      <button
                        type="button"
                        onClick={() => selected && onToggle(selected.id, course.id, course.title)}
                        className="rounded-full bg-teal-400 px-3 py-1.5 text-xs font-bold text-[#042f2e]"
                      >
                        Assigned
                      </button>
                    ) : null}
                  </div>
                  {!assigned && workspace.members.some((member) => member.status !== "paused") ? (
                    <button
                      type="button"
                      className="mt-3 text-xs font-semibold text-teal-200/90 disabled:opacity-40"
                      onClick={() => onAssignAll(course.id, course.title)}
                      disabled={atCap}
                    >
                      Assign this course to all active seats
                    </button>
                  ) : null}
                </div>
              );
            })}
            {!courses.length ? (
              <p className="text-sm text-[#9fc9c2]">No courses in the library yet.</p>
            ) : null}
          </div>
    </section>
  );
}

function ReportsPanel({ workspace }: { workspace: OrganisationWorkspace }) {
  const byCourse = workspace.catalogue.map((course) => {
    const holders = workspace.members.filter((m) => m.assignedCourseIds.includes(course.id));
    const avg =
      holders.length === 0
        ? 0
        : Math.round(holders.reduce((sum, m) => sum + m.progressAvg, 0) / holders.length);
    return { ...course, holders: holders.length, avg };
  });

  return (
    <div className="space-y-4">
      <section className="org-rise portal-panel border-teal-400/20 p-6">
        <h2 className="font-heading text-2xl text-[#f4efe6]">Completion picture</h2>
        <p className="mt-1 text-sm text-[#9fc9c2]">
          Average progress {workspace.insights.avgProgress}% · {workspace.insights.completedish}{" "}
          learners at 90%+ · {workspace.insights.invited} invites open.
        </p>
        <div className="mt-5 space-y-3">
          {byCourse
            .filter((c) => c.holders > 0)
            .map((course) => (
              <div key={course.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-[#e8f7f4]">{course.title}</span>
                  <span className="text-[#7f9a94]">
                    {course.holders} assigned · {course.avg}%
                  </span>
                </div>
                <ProgressBar value={course.avg} wide />
              </div>
            ))}
          {!byCourse.some((c) => c.holders > 0) ? (
            <p className="text-sm text-[#9fc9c2]">Assign courses to see live completion insights.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: OrgMemberRecord["status"] }) {
  const styles =
    status === "active"
      ? "bg-teal-400/15 text-teal-200"
      : status === "invited"
        ? "bg-amber-400/15 text-amber-100"
        : "bg-white/10 text-[#cbbfae]";
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase", styles)}>
      {status}
    </span>
  );
}

function ProgressBar({ value, wide }: { value: number; wide?: boolean }) {
  return (
    <div className={cn("h-2 overflow-hidden rounded-full bg-white/10", wide ? "w-full" : "w-24")}>
      <div
        className="h-full rounded-full bg-teal-400 transition-all"
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}
