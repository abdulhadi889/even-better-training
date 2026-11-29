"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { BusinessShell } from "@/components/business/business-shell";
import { OrgPortalBoard, type OrgBoardView } from "@/components/business/org-portal-board";
import type { OrganisationWorkspace } from "@/lib/organisations";

const VIEW_PATH: Record<OrgBoardView, string> = {
  overview: "/business/dashboard",
  people: "/business/people",
  training: "/business/training",
  reports: "/business/reports",
};

export function pathToView(pathname: string): OrgBoardView {
  if (pathname.startsWith("/business/people")) return "people";
  if (pathname.startsWith("/business/training")) return "training";
  if (pathname.startsWith("/business/reports")) return "reports";
  return "overview";
}

export function BusinessPortalApp({
  email,
  name,
  initialView,
  initialWorkspace,
}: {
  email: string;
  name: string;
  initialView: OrgBoardView;
  initialWorkspace: OrganisationWorkspace;
}) {
  const [view, setView] = useState<OrgBoardView>(initialView);
  const [workspace, setWorkspace] = useState(initialWorkspace);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setWorkspace(initialWorkspace);
  }, [initialWorkspace]);

  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  useEffect(() => {
    const onPopState = () => {
      setView(pathToView(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const goToView = useCallback((next: OrgBoardView) => {
    startTransition(() => {
      setView(next);
      const path = VIEW_PATH[next];
      if (window.location.pathname !== path) {
        window.history.pushState({ view: next }, "", path);
      }
    });
  }, []);

  return (
    <BusinessShell
      email={email}
      name={name}
      orgName={workspace.name}
      packageLabel={workspace.packageLabel}
      activeView={view}
      onViewChange={goToView}
    >
      <OrgPortalBoard
        view={view}
        workspace={workspace}
        onViewChange={goToView}
        onWorkspaceChange={setWorkspace}
      />
    </BusinessShell>
  );
}
