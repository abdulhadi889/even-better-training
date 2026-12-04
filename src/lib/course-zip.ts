import { parseCourseOutline, parseExePackage, type CourseOutline } from "@/lib/course-outline";
import { contentType } from "@/lib/scorm-files";
import { extractZip } from "@/lib/scorm-package";
import { createClient } from "@/lib/supabase/client";

type PackedFile = { path: string; data: Uint8Array };

function findPacked(files: PackedFile[], relativePath: string) {
  const target = relativePath.replace(/^\/+/, "").replaceAll("\\", "/").toLowerCase();
  if (!target) return null;
  return (
    files.find((file) => file.path.toLowerCase() === target) ??
    files.find((file) => file.path.toLowerCase().endsWith(`/${target}`)) ??
    null
  );
}

function blobUrl(file: PackedFile, created: string[]) {
  const copy = file.data.buffer.slice(file.data.byteOffset, file.data.byteOffset + file.data.byteLength) as ArrayBuffer;
  const url = URL.createObjectURL(new Blob([copy], { type: contentType(file.path) }));
  created.push(url);
  return url;
}

function rewriteHtml(html: string, files: PackedFile[], created: string[]) {
  return html.replace(/\b(src|href)=(["'])([^"']+)\2/gi, (full, attr, quote, value) => {
    if (/^(https?:|blob:|data:|#|mailto:)/i.test(value)) return full;
    const file = findPacked(files, value);
    if (!file) return full;
    return `${attr}=${quote}${blobUrl(file, created)}${quote}`;
  });
}

function withPackedMedia(outline: CourseOutline, files: PackedFile[], created: string[]) {
  return {
    modules: outline.modules,
    slides: outline.slides.map((slide) => ({
      ...slide,
      html: rewriteHtml(slide.html, files, created),
      image: slide.image ? (findPacked(files, slide.image) ? blobUrl(findPacked(files, slide.image)!, created) : slide.image) : "",
      video: slide.video ? (findPacked(files, slide.video) ? blobUrl(findPacked(files, slide.video)!, created) : slide.video) : "",
      audio: slide.audio ? (findPacked(files, slide.audio) ? blobUrl(findPacked(files, slide.audio)!, created) : slide.audio) : "",
      narration: slide.narration.map((path) => {
        const file = findPacked(files, path);
        return file ? blobUrl(file, created) : path;
      }),
    })),
  };
}

export async function storagePathForCourse(courseId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("scorm_packages")
    .select("storage_path")
    .eq("id", courseId)
    .maybeSingle();
  if (error || !data?.storage_path) return "";
  return String(data.storage_path);
}

/** Play a course from the original zip when the unpacked copies are missing. */
export async function outlineFromStoredZip(storagePath: string, created: string[]) {
  const supabase = createClient();
  const { data, error } = await supabase.storage.from("scorm").download(storagePath);
  if (error || !data) return null;
  const files = await extractZip(new Uint8Array(await data.arrayBuffer()));
  const information = findPacked(files, "xml/information.xml");
  if (information) {
    const parsed = parseCourseOutline(new TextDecoder("utf-8").decode(information.data));
    if (parsed.slides.length) return withPackedMedia(parsed, files, created);
  }
  const exe = findPacked(files, "content.xml");
  if (exe) {
    const parsed = parseExePackage(new TextDecoder("utf-8").decode(exe.data));
    if (parsed?.slides.length) return withPackedMedia(parsed, files, created);
  }
  return null;
}
