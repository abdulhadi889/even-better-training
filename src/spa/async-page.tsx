import { type ReactNode, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RedirectError } from "@/spa/shims/next-navigation";

export function AsyncPage({
  load,
  fallback = <div className="p-8 text-slate-400">Loading…</div>,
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
