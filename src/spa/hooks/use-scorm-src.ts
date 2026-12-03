import { useEffect, useState } from "react";
import { cachedScormAssetUrl } from "@/lib/scorm-assets";

export function useScormSrc(courseId: string, path?: string | null) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!path) {
      setSrc("");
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

export function useScormSrcList(courseId: string, paths: string[]) {
  const [srcs, setSrcs] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    void Promise.all(paths.map((path) => cachedScormAssetUrl(courseId, path))).then((urls) => {
      if (active) setSrcs(urls);
    });
    return () => {
      active = false;
    };
  }, [courseId, paths.join("|")]);

  return srcs;
}
