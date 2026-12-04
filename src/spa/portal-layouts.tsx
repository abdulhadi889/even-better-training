import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { requirePortalAccess } from "@/lib/portal-access";
import type { Portal } from "@/lib/permissions/roles";
import { RedirectError } from "@/spa/shims/next-navigation";

function PortalLayout({ portal }: { portal: Portal }) {
  const navigate = useNavigate();
  const [access, setAccess] = useState<{ email: string; name: string } | null>(null);

  useEffect(() => {
    let active = true;
    void requirePortalAccess(portal)
      .then((result) => {
        if (active) setAccess({ email: result.email, name: result.name });
      })
      .catch((error: unknown) => {
        if (error instanceof RedirectError) {
          navigate(error.href, { replace: true });
          return;
        }
        console.error(error);
      });
    return () => {
      active = false;
    };
  }, [navigate, portal]);

  if (!access) {
    return <div className="flex flex-1 items-center justify-center p-8 text-slate-400">Loading portal…</div>;
  }

  if (portal === "student") {
    return (
      <LearnerShell email={access.email} name={access.name}>
        <Outlet />
      </LearnerShell>
    );
  }

  return <Outlet context={access} />;
}

export function StudentLayout() {
  return <PortalLayout portal="student" />;
}

export function InstructorLayout() {
  return <PortalLayout portal="instructor" />;
}

export function AdminLayout() {
  return <PortalLayout portal="admin" />;
}
