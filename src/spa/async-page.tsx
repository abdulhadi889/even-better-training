import { type ReactNode, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RedirectError } from "@/spa/shims/next-navigation";

/** Visible loading state, so slow pages and code downloads never look like a blank screen. */
export function PageLoader({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" className="flex min-h-[50vh] flex-1 flex-col items-center justify-center gap-3 p-8 text-slate-300">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-500 border-t-emerald-400" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function AsyncPage({
  load,
  fallback = <PageLoader />,
}: {
  load: () => Promise<ReactNode>;
  fallback?: ReactNode;
}) {
  const [node, setNode] = useState<ReactNode>(null);
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    setReady(false);
    void load()
      .then((result) => {
        if (active) {
          setNode(result);
          setReady(true);
        }
      })
      .catch((error: unknown) => {
        if (error instanceof RedirectError) {
          navigate(error.href, { replace: true });
          return;
        }
        console.error(error);
        if (active) {
          setNode(
            <div className="p-8 text-rose-300">
              Something went wrong loading this page.
            </div>,
          );
          setReady(true);
        }
      });
    return () => {
      active = false;
    };
  }, [load, navigate]);

  if (!ready) return fallback;
  return <>{node}</>;
}
