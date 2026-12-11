import { publishedCourses } from "@/data/published-courses";
import { plainTitle } from "@/lib/scorm-files";
import type { ScormRecord } from "@/lib/scorm-library";
import { createClient } from "@/lib/supabase/server";

type PackageRow = {
  id: string;
  title: string;
  description: string | null;
  scorm_version: string | null;
  launch_href: string | null;
  lessons: string[] | null;
  file_name: string;
  storage_path: string;
  size_bytes: number;
  created_at: string;
};

function toRecord(row: PackageRow): ScormRecord {
  return {
    id: row.id,
    title: plainTitle(row.title),
    description: row.description ?? "",
    scormVersion: row.scorm_version ?? "1.2",
    launchHref: row.launch_href ?? "",
    lessons: row.lessons ?? [],
    fileName: row.file_name,
    size: row.size_bytes,
    uploadedAt: row.created_at,
    storagePath: row.storage_path,
  };
}

function mergeCourses(cloud: ScormRecord[]): ScormRecord[] {
  if (cloud.length === 0) return publishedCourses;
  const seen = new Set(cloud.map((course) => course.id));
  const extras = publishedCourses.filter((course) => !seen.has(course.id));
  return extras.length ? [...cloud, ...extras] : cloud;
}

export async function listCatalogueCourses(): Promise<{
  courses: ScormRecord[];
  error: string | null;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("scorm_packages")
      .select(
        "id, title, description, scorm_version, launch_href, lessons, file_name, storage_path, size_bytes, created_at",
      )
      .order("created_at", { ascending: false });

    if (error) {
      return { courses: publishedCourses, error: null };
    }
    return {
      courses: mergeCourses(((data as PackageRow[] | null) ?? []).map(toRecord)),
      error: null,
    };
  } catch {
    return {
      courses: publishedCourses,
      error: null,
    };
  }
}

export async function getCatalogueCourse(id: string): Promise<ScormRecord | null> {
  const { courses } = await listCatalogueCourses();
  const match =
    courses.find((course) => course.id === id) ??
    publishedCourses.find((course) => course.id === id) ??
    null;
  if (!match) return null;
  if (match.storagePath) return match;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("scorm_packages")
      .select("storage_path")
      .eq("id", id)
      .maybeSingle();
    if (data?.storage_path) {
      return { ...match, storagePath: String(data.storage_path) };
    }
  } catch {
    // Keep the catalogue metadata even if storage_path lookup fails.
  }
  return match;
}
