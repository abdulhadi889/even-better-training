import { useEffect, useState } from "react";
import { cachedScormAssetUrl } from "@/lib/scorm-assets";

function readyUrl(path: string) {
  return /^(blob:|https?:|data:)/i.test(path);
}

export function useScormSrc(courseId: string, path?: string | null) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!path) {
      setSrc("");
      return;
    }
    if (readyUrl(path)) {
      setSrc(path);
      return;
    }
    let active = true;
    void cachedScormAssetUrl(courseId, path).then((url) => {
      if (active) setSrc(url);
    });
    return () => {
      active = false;
    };
  }, [courseId, path]);

  return src;
}

/** Returns null until every path is resolved, so callers never act on an empty or stale list. */
export function useScormSrcList(courseId: string, paths: string[]) {
  const key = `${courseId}|${paths.join("|")}`;
  const [resolved, setResolved] = useState<{ key: string; urls: string[] } | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.all(
      paths.map((path) => (readyUrl(path) ? Promise.resolve(path) : cachedScormAssetUrl(courseId, path))),
    ).then((urls) => {
      if (active) setResolved({ key, urls });
    });
    return () => {
      active = false;
    };
    // The key covers courseId and every path.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (paths.length === 0) return [];
  return resolved?.key === key ? resolved.urls : null;
}
