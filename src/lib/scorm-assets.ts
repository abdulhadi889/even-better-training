import { unpackedStoragePath } from "@/lib/scorm-files";
import { createClient } from "@/lib/supabase/client";

/** Browser-side SCORM asset URL (replaces /scorm-runtime Next proxy for FastHosts). */
export async function scormAssetUrl(courseId: string, relativePath: string) {
  const relative = relativePath.replace(/^\/+/, "");
  const supabase = createClient();
  const objectPath = unpackedStoragePath(courseId, relative);
  const { data, error } = await supabase.storage.from("scorm").createSignedUrl(objectPath, 60 * 60);
  if (error || !data?.signedUrl) {
    // Fallback: public object URL if bucket policies allow authenticated read via download
    const { data: pub } = supabase.storage.from("scorm").getPublicUrl(objectPath);
    return pub.publicUrl;
  }
  return data.signedUrl;
}

const urlCache = new Map<string, string>();

export async function cachedScormAssetUrl(courseId: string, relativePath: string) {
  const key = `${courseId}:${relativePath}`;
  const hit = urlCache.get(key);
  if (hit) return hit;
  const url = await scormAssetUrl(courseId, relativePath);
  urlCache.set(key, url);
  return url;
}
