import { createClient } from "@/lib/supabase/client";
import { contentType, plainTitle, unpackedStoragePath } from "@/lib/scorm-files";
import type { ScormPackageInfo } from "@/lib/scorm-package";
import type { ScormRecord } from "@/lib/scorm-library";

const BUCKET = "scorm";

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

export function explainScormCloudError(error: { message?: string; code?: string } | null) {
  const message = error?.message ?? "Supabase could not store the package.";
  const code = error?.code ?? "";
  if (code === "PGRST205" || /schema cache|could not find the table/i.test(message)) {
    return "Supabase does not have the course library table yet.";
  }
  if (/bucket not found/i.test(message)) {
    return "Supabase storage does not have the scorm bucket yet.";
  }
  if (/row-level security|not allowed|403/i.test(message)) {
    return "This account is not allowed to store course files in Supabase.";
  }
  if (/payload too large|entity too large|413/i.test(message)) {
    return "Supabase rejected the file because it is too large.";
  }
  return message;
}

export async function listCloudScormPackages(): Promise<ScormRecord[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("scorm_packages")
    .select(
      "id, title, description, scorm_version, launch_href, lessons, file_name, storage_path, size_bytes, created_at",
    )
    .order("created_at", { ascending: false });

  if (error) throw new Error(explainScormCloudError(error));
  return (data as PackageRow[] | null)?.map(toRecord) ?? [];
}

export async function saveScormToCloud(input: ScormPackageInfo & { id: string; file: Blob; fileName: string }) {
  const supabase = createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Sign in again before uploading a course file.");
  }

  const storagePath = `${user.id}/${input.id}.zip`;
  const uploaded = await supabase.storage.from(BUCKET).upload(storagePath, input.file, {
    contentType: "application/zip",
    upsert: false,
  });

  if (uploaded.error) {
    throw new Error(explainScormCloudError(uploaded.error));
  }

  const { data, error } = await supabase
    .from("scorm_packages")
    .insert({
      id: input.id,
      title: input.title,
      description: input.description,
      scorm_version: input.scormVersion,
      launch_href: input.launchHref,
      lessons: input.lessons,
      file_name: input.fileName,
      storage_path: storagePath,
      size_bytes: input.file.size,
      uploaded_by: user.id,
    })
    .select(
      "id, title, description, scorm_version, launch_href, lessons, file_name, storage_path, size_bytes, created_at",
    )
    .single();

  if (error) {
    await supabase.storage.from(BUCKET).remove([storagePath]);
    throw new Error(explainScormCloudError(error));
  }

  return toRecord(data as PackageRow);
}

export async function uploadUnpackedCourse(id: string, files: { path: string; data: Uint8Array }[]) {
  const supabase = createClient();
  const pending = files.filter((file) => file.path && !file.path.endsWith("/"));
  let cursor = 0;
  let failed = 0;

  async function worker() {
    while (cursor < pending.length) {
      const file = pending[cursor];
      cursor += 1;
      const bytes = file.data.buffer.slice(
        file.data.byteOffset,
        file.data.byteOffset + file.data.byteLength,
      ) as ArrayBuffer;
      const uploaded = await supabase.storage.from(BUCKET).upload(unpackedStoragePath(id, file.path), new Blob([bytes]), {
        contentType: contentType(file.path),
        upsert: true,
      });
      if (uploaded.error) failed += 1;
    }
  }

  await Promise.all(Array.from({ length: 4 }, () => worker()));
  if (failed > 0) {
    throw new Error("The course was saved, but some of its files could not be prepared for playback.");
  }
}

export async function downloadCloudScorm(storagePath: string, fileName: string) {
  const supabase = createClient();
  const { data, error } = await supabase.storage.from(BUCKET).download(storagePath);
  if (error || !data) throw new Error(explainScormCloudError(error));
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

export async function deleteCloudScorm(id: string, storagePath: string) {
  const supabase = createClient();
  const removed = await supabase.storage.from(BUCKET).remove([storagePath]);
  if (removed.error) throw new Error(explainScormCloudError(removed.error));
  const { error } = await supabase.from("scorm_packages").delete().eq("id", id);
  if (error) throw new Error(explainScormCloudError(error));
}
