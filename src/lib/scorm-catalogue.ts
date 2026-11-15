import { createClient } from "@/lib/supabase/server";
import type { ScormRecord } from "@/lib/scorm-library";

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
    title: row.title,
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

    if (error) return { courses: [], error: error.message };
    return { courses: ((data as PackageRow[] | null) ?? []).map(toRecord), error: null };
  } catch (cause) {
    return {
      courses: [],
      error: cause instanceof Error ? cause.message : "Courses could not be loaded.",
    };
  }
}
