"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Download, FileArchive, Trash2, Upload } from "lucide-react";
import {
  deleteCloudScorm,
  downloadCloudScorm,
  listCloudScormPackages,
  saveScormToCloud,
  uploadUnpackedCourse,
} from "@/lib/scorm-cloud";
import {
  deleteScormPackage,
  getScormBlob,
  listScormPackages,
  saveScormPackage,
  type ScormRecord,
} from "@/lib/scorm-library";
import { readScormPackage, type ScormPackageInfo } from "@/lib/scorm-package";

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function packageInput(id: string, info: ScormPackageInfo, file: Blob, fileName: string) {
  return {
    id,
    title: info.title,
    description: info.description,
    scormVersion: info.scormVersion,
    launchHref: info.launchHref,
    lessons: info.lessons,
    file,
    fileName,
  };
}

export function ScormUploader({ title }: { title: string }) {
  const [packages, setPackages] = useState<ScormRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<ScormRecord | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const local = await listScormPackages().catch(() => [] as ScormRecord[]);
      try {
        let cloud = await listCloudScormPackages();
        for (const item of local) {
          const already = cloud.some(
            (row) => row.id === item.id || (row.fileName === item.fileName && row.size === item.size),
          );
          if (already || !item.launchHref) continue;
          const blob = await getScormBlob(item.id);
          if (!blob) continue;
          const uploaded = await saveScormToCloud(
            packageInput(
              item.id,
              {
                title: item.title,
                description: item.description ?? "",
                scormVersion: item.scormVersion === "2004" ? "2004" : "1.2",
                launchHref: item.launchHref,
                lessons: item.lessons ?? [],
              },
              blob,
              item.fileName,
            ),
          );
          cloud = [uploaded, ...cloud.filter((row) => row.id !== uploaded.id)];
        }
        if (!cancelled) {
          setPackages(cloud);
          setError(null);
        }
      } catch (cause) {
        if (cancelled) return;
        setPackages(local);
        setError(
          cause instanceof Error
            ? `${cause.message} Files already on this browser are still listed.`
            : "Supabase could not be reached.",
        );
      }
    }

    load().catch(() => {
      if (!cancelled) setError("The course library could not be opened.");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  async function onFile(file: File | null) {
    setError(null);
    setSaved(null);
    if (!file) return;

    setBusy(true);
    let local: ScormRecord | null = null;
    try {
      // The whole zip is checked and unpacked first, so a bad file never leaves a half-saved course.
      const { info, files } = await readScormPackage(file);
      const id = crypto.randomUUID();
      local = await saveScormPackage(packageInput(id, info, file, file.name));
      const cloud = await saveScormToCloud(packageInput(id, info, file, file.name));
      await uploadUnpackedCourse(id, files);
      setPackages((current) => [cloud, ...current.filter((row) => row.id !== id)]);
      setSaved(cloud);
    } catch (cause) {
      if (local) {
        const savedLocal = local;
        setPackages((current) => [
          savedLocal,
          ...current.filter((row) => row.id !== savedLocal.id),
        ]);
      }
      const message = cause instanceof Error ? cause.message : "The package could not be saved.";
      setError(
        local
          ? `${message} A copy is on this browser only until Supabase can store it.`
          : message,
      );
    } finally {
      setBusy(false);
    }
  }

  async function download(item: ScormRecord) {
    if (item.storagePath) {
      await downloadCloudScorm(item.storagePath, item.fileName);
      return;
    }
    const blob = await getScormBlob(item.id);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = item.fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function remove(item: ScormRecord) {
    if (item.storagePath) await deleteCloudScorm(item.id, item.storagePath);
    await deleteScormPackage(item.id).catch(() => undefined);
    setPackages((current) => current.filter((row) => row.id !== item.id));
    if (saved?.id === item.id) setSaved(null);
  }

  return (
    <div className="space-y-6">
      <form className="portal-panel p-6" onSubmit={(event) => event.preventDefault()}>
        <h2 className="font-heading text-xl text-[#f4efe6]">{title}</h2>
        <p className="mt-2 max-w-2xl text-base text-[#cbbfae]">
          Upload each new course as a SCORM zip bundle. Title, version, launch file, and lessons
          are read from the package and stored in Supabase so the course appears in the catalogue
          and learner portals.
        </p>

        <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#d4a574]/40 bg-white/5 px-6 py-10 text-center hover:border-[#d4a574]">
          <Upload className="size-8 text-[#e4c39a]" />
          <span className="mt-3 text-base font-semibold text-[#f4efe6]">
            {busy ? "Saving course bundle…" : "Upload course bundle (.zip)"}
          </span>
          <span className="mt-1 text-sm text-[#cbbfae]">
            SCORM 1.2 / 2004 zip only. Up to 150 MB. Details are filled in automatically.
          </span>
          <input
            type="file"
            accept=".zip,application/zip"
            className="sr-only"
            disabled={busy}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              event.target.value = "";
              void onFile(file);
            }}
          />
        </label>

        {error ? <p className="mt-3 text-sm font-semibold text-[#fb7185]">{error}</p> : null}
        {saved?.storagePath ? (
          <div className="mt-4 rounded-2xl border border-[#d4a574]/30 bg-white/5 p-4">
            <p className="flex items-center gap-2 font-semibold text-[#e4c39a]">
              <CheckCircle2 className="size-4" />
              Saved in Supabase
            </p>
            <p className="mt-2 font-heading text-lg text-[#f4efe6]">{saved.title}</p>
            <p className="mt-1 text-sm text-[#cbbfae]">
              SCORM {saved.scormVersion} · {saved.lessons?.length ?? 0} {saved.lessons?.length === 1 ? "lesson" : "lessons"} · opens{" "}
              {saved.launchHref}
            </p>
            {saved.description ? (
              <p className="mt-2 text-sm text-[#d7cfc3]">{saved.description}</p>
            ) : null}
          </div>
        ) : null}
      </form>

      <section className="portal-panel p-6">
        <h3 className="font-heading text-lg text-[#f4efe6]">SCORM library</h3>
        {packages.length === 0 ? (
          <p className="mt-3 text-sm text-[#cbbfae]">No packages yet. Upload a zip above.</p>
        ) : (
          <div className="mt-4 divide-y divide-[#d4a574]/15">
            {packages.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-[#f4efe6]">{item.title}</p>
                  <p className="text-sm text-[#cbbfae]">
                    <FileArchive className="mr-1 inline size-3.5 text-[#e4c39a]" />
                    {item.fileName} · SCORM {item.scormVersion || "package"} · {formatSize(item.size)} ·{" "}
                    {item.uploadedAt.slice(0, 10)}
                    {item.storagePath ? " · Supabase" : " · this browser only"}
                  </p>
                  {item.lessons && item.lessons.length > 0 ? (
                    <p className="mt-1 text-sm text-[#d7cfc3]">{item.lessons.join(" · ")}</p>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => download(item)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#d4a574]/40 px-3 py-1.5 text-sm font-semibold text-[#f4efe6] hover:bg-[#d4a574]/15"
                  >
                    <Download className="size-3.5" />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(item)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#d4a574]/20 px-3 py-1.5 text-sm font-semibold text-[#cbbfae] hover:text-[#f4efe6]"
                  >
                    <Trash2 className="size-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
