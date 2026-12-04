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

const ROOT_MARKERS = ["xml", "training.htm", "imsmanifest.xml", "content.xml", "index.html", "index.htm"];

function looksLikeCourseFolder(names: string[]) {
  const lower = new Set(names.map((name) => name.toLowerCase()));
  return ROOT_MARKERS.some((name) => lower.has(name));
}

/** Some packages are zipped inside one folder. Playback paths are relative to that folder. */
export async function courseAssetRoot(courseId: string) {
  const supabase = createClient();
  const top = await supabase.storage.from("scorm").list(`unpacked/${courseId}`, { limit: 100 });
  if (top.error || !top.data?.length) return "";
  if (looksLikeCourseFolder(top.data.map((item) => item.name))) return "";

  for (const item of top.data) {
    if (item.id) continue;
    const nested = await supabase.storage
      .from("scorm")
      .list(`unpacked/${courseId}/${item.name}`, { limit: 100 });
    if (!nested.error && nested.data && looksLikeCourseFolder(nested.data.map((entry) => entry.name))) {
      return `${item.name}/`;
    }
  }
  return "";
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
