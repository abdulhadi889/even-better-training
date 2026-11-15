export function formatCourseSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export type ScormRecord = {
  id: string;
  title: string;
  description?: string;
  scormVersion?: string;
  launchHref?: string;
  lessons?: string[];
  accreditation?: string;
  fileName: string;
  size: number;
  uploadedAt: string;
  storagePath?: string;
};

const DB_NAME = "ebt-scorm-library";
const STORE = "packages";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function listScormPackages(): Promise<ScormRecord[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, "readonly").objectStore(STORE).getAll();
    request.onsuccess = () => {
      const rows = (request.result as (ScormRecord & { blob: Blob })[])
        .map(({ blob: _blob, ...record }) => record)
        .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
      resolve(rows);
    };
    request.onerror = () => reject(request.error);
  });
}

export async function saveScormPackage(input: {
  id?: string;
  title: string;
  description?: string;
  scormVersion?: string;
  launchHref?: string;
  lessons?: string[];
  file: Blob;
  fileName?: string;
}): Promise<ScormRecord> {
  const db = await openDb();
  const fileName =
    input.fileName ?? (input.file instanceof File ? input.file.name : "package.zip");
  const record = {
    id: input.id ?? crypto.randomUUID(),
    title: input.title.trim(),
    description: input.description?.trim() || "",
    scormVersion: input.scormVersion || "1.2",
    launchHref: input.launchHref || "",
    lessons: input.lessons ?? [],
    fileName,
    size: input.file.size,
    uploadedAt: new Date().toISOString(),
    blob: input.file,
  };
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction(STORE, "readwrite").objectStore(STORE).put(record);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
  const { blob: _blob, ...saved } = record;
  return saved;
}

export async function getScormBlob(id: string): Promise<Blob | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, "readonly").objectStore(STORE).get(id);
    request.onsuccess = () => {
      const row = request.result as { blob?: Blob } | undefined;
      resolve(row?.blob ?? null);
    };
    request.onerror = () => reject(request.error);
  });
}

export async function deleteScormPackage(id: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction(STORE, "readwrite").objectStore(STORE).delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
