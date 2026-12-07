export type ScormPackageInfo = {
  title: string;
  description: string;
  scormVersion: "1.2" | "2004";
  launchHref: string;
  lessons: string[];
};

export type PackedFile = { path: string; data: Uint8Array };

/** The live library already holds course zips up to about 145 MB. */
const MAX_BYTES = 150 * 1024 * 1024;
/** A real course unpacks to a few times its zip size; far more means a zip bomb. */
const MAX_UNPACKED = 400 * 1024 * 1024;
const MAX_ENTRIES = 10000;

const DAMAGED = "This zip is damaged or incomplete. Export the course again and upload the new zip.";
const BOMB = "This zip unpacks to far more data than a course needs, so it was refused for safety.";
const PROGRAM = /\.(exe|msi|bat|cmd|com|scr|pif|ps1|vbs|vbe|wsf|jar|dll|sys|sh|apk|dmg|php\d?|phtml|asp|aspx|jsp|cgi|py|pl|lnk|reg|hta)$/i;

function u16(bytes: Uint8Array, offset: number) {
  return bytes[offset] | (bytes[offset + 1] << 8);
}

function u32(bytes: Uint8Array, offset: number) {
  return (
    (bytes[offset] |
      (bytes[offset + 1] << 8) |
      (bytes[offset + 2] << 16) |
      (bytes[offset + 3] << 24)) >>>
    0
  );
}

function findEndOfCentralDirectory(bytes: Uint8Array) {
  const min = Math.max(0, bytes.length - 22 - 0xffff);
  for (let index = bytes.length - 22; index >= min; index -= 1) {
    if (
      bytes[index] === 0x50 &&
      bytes[index + 1] === 0x4b &&
      bytes[index + 2] === 0x05 &&
      bytes[index + 3] === 0x06
    ) {
      return index;
    }
  }
  return -1;
}

type ZipEntry = {
  name: string;
  method: number;
  flags: number;
  compressedSize: number;
  size: number;
  localOffset: number;
};

function zip64Values(
  bytes: Uint8Array,
  extraStart: number,
  extraLength: number,
  compressedSize: number,
  uncompressedSize: number,
  localOffset: number,
) {
  let size = uncompressedSize;
  let compressed = compressedSize;
  let offset = localOffset;
  if (compressed !== 0xffffffff && size !== 0xffffffff && offset !== 0xffffffff) {
    return { size, compressed, offset };
  }
  let cursor = extraStart;
  const end = extraStart + extraLength;
  while (cursor + 4 <= end) {
    const id = u16(bytes, cursor);
    const length = u16(bytes, cursor + 2);
    if (id === 1) {
      let pointer = cursor + 4;
      if (size === 0xffffffff) {
        size = u32(bytes, pointer);
        pointer += 8;
      }
      if (compressed === 0xffffffff) {
        compressed = u32(bytes, pointer);
        pointer += 8;
      }
      if (offset === 0xffffffff) offset = u32(bytes, pointer);
      break;
    }
    cursor += 4 + length;
  }
  return { size, compressed, offset };
}

function listZipEntries(bytes: Uint8Array) {
  const end = bytes.length >= 22 ? findEndOfCentralDirectory(bytes) : -1;
  if (end < 0) throw new Error("This file is not a zip archive.");
  const count = u16(bytes, end + 10);
  let offset = u32(bytes, end + 16);
  if (count > MAX_ENTRIES) throw new Error(`This zip has more than ${MAX_ENTRIES} files, which is not a course bundle.`);
  const entries: ZipEntry[] = [];

  for (let index = 0; index < count; index += 1) {
    if (offset + 46 > end || u32(bytes, offset) !== 0x02014b50) throw new Error(DAMAGED);
    const nameLength = u16(bytes, offset + 28);
    const extraLength = u16(bytes, offset + 30);
    const commentLength = u16(bytes, offset + 32);
    if (offset + 46 + nameLength + extraLength > end) throw new Error(DAMAGED);
    const sized = zip64Values(
      bytes,
      offset + 46 + nameLength,
      extraLength,
      u32(bytes, offset + 20),
      u32(bytes, offset + 24),
      u32(bytes, offset + 42),
    );
    entries.push({
      name: new TextDecoder().decode(bytes.subarray(offset + 46, offset + 46 + nameLength)),
      method: u16(bytes, offset + 10),
      flags: u16(bytes, offset + 8),
      compressedSize: sized.compressed,
      size: sized.size,
      localOffset: sized.offset,
    });
    offset += 46 + nameLength + extraLength + commentLength;
  }

  return entries;
}

async function inflateRaw(data: Uint8Array, limit: number) {
  const copy = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
  const reader = new Blob([copy]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const step = await reader.read();
      if (step.done) break;
      total += step.value.byteLength;
      // Stop as soon as a file grows past what the zip said it holds, before it fills memory.
      if (total > limit) {
        void reader.cancel();
        throw new Error(BOMB);
      }
      chunks.push(step.value);
    }
  } catch (cause) {
    if (cause instanceof Error && cause.message === BOMB) throw cause;
    throw new Error("A file inside the course package could not be unpacked.");
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

async function readZipEntry(bytes: Uint8Array, entry: ZipEntry) {
  if (entry.flags & 1) throw new Error("This zip is password-protected. Upload a zip saved without a password.");
  const local = entry.localOffset;
  if (local + 30 > bytes.length || u32(bytes, local) !== 0x04034b50) throw new Error(DAMAGED);
  const start = local + 30 + u16(bytes, local + 26) + u16(bytes, local + 28);
  if (start + entry.compressedSize > bytes.length) throw new Error(DAMAGED);
  const compressed = bytes.subarray(start, start + entry.compressedSize);
  if (entry.method === 0) return compressed;
  if (entry.method === 8) return inflateRaw(compressed, entry.size);
  throw new Error(`The zip uses an unsupported compression method (${entry.method}). Save it as a standard zip.`);
}

/** The entry's path inside the course, or "" when it could escape the course folder. */
function safeZipPath(name: string) {
  const path = name.replaceAll("\\", "/").replace(/^(\.\/)+/, "");
  if (!path || path.startsWith("/") || /^[a-z]:/i.test(path) || /[\u0000-\u001f]/.test(path)) return "";
  if (path.split("/").some((part) => part === "..")) return "";
  return path;
}

function decodeText(bytes: Uint8Array) {
  return new TextDecoder("utf-8").decode(bytes).replace(/^\uFEFF/, "");
}

function tagValues(xml: string, tag: string) {
  const pattern = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
  return [...xml.matchAll(pattern)]
    .map((match) =>
      match[1]
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/<[^>]+>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

function unique(values: string[]) {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }
  return result;
}

function findFile(files: PackedFile[], fileName: string) {
  const target = fileName.toLowerCase();
  return (
    files.find((file) => file.path.toLowerCase() === target) ??
    files.find((file) => file.path.toLowerCase().endsWith(`/${target}`))
  );
}

function scormVersion(manifest: string): "1.2" | "2004" {
  if (/adlcp_v1p3|imscp_v1p1|2004 4th|cam 1\.3/i.test(manifest)) return "2004";
  return "1.2";
}

function launchHref(manifest: string) {
  const resources = [...manifest.matchAll(/<resource\b[^>]*>/gi)].map((match) => match[0]);
  const sco =
    resources.find((resource) => /scormtype\s*=\s*["']sco["']/i.test(resource)) ?? resources[0];
  const href = sco?.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
  return href?.trim() || "";
}

function lessonsFromManifest(manifest: string) {
  const items = [...manifest.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];
  const titles = items.flatMap((item) => tagValues(item[1], "title"));
  return unique(titles).slice(0, 24);
}

function lessonsFromInformation(xml: string) {
  return unique(tagValues(xml, "Section")).slice(0, 24);
}

function descriptionFrom(manifest: string, lessons: string[]) {
  const described = tagValues(manifest, "description")[0];
  if (described) return described.slice(0, 280);
  if (lessons.length > 1) return lessons.slice(0, 6).join(" · ");
  return "";
}

/**
 * Checks an uploaded course zip completely and unpacks it, before anything is saved.
 * Throws a message for the uploader when the file is not a safe, complete SCORM bundle.
 */
export async function readScormPackage(file: File): Promise<{ info: ScormPackageInfo; files: PackedFile[] }> {
  if (!file.name.toLowerCase().endsWith(".zip")) {
    throw new Error("SCORM packages must be .zip files.");
  }
  if (file.size === 0) throw new Error("That file is empty.");
  if (file.size > MAX_BYTES) {
    throw new Error("That file is larger than 150 MB.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (u32(bytes, 0) !== 0x04034b50) {
    throw new Error("This file is not a real zip archive. It may be another file type renamed to .zip.");
  }
  const files = await extractZip(bytes, { strict: true });
  const manifestFile = findFile(files, "imsmanifest.xml");
  if (!manifestFile) {
    throw new Error("This zip has no SCORM manifest (imsmanifest.xml).");
  }

  const manifest = decodeText(manifestFile.data);
  if (!/<manifest\b/i.test(manifest)) {
    throw new Error("imsmanifest.xml in this zip is not a SCORM manifest.");
  }
  const titles = tagValues(manifest, "title");
  const title = (titles[0] || file.name.replace(/\.zip$/i, "")).slice(0, 200);
  let lessons = lessonsFromManifest(manifest);

  if (lessons.length <= 1) {
    const information = findFile(files, "xml/information.xml");
    if (information) {
      const sections = lessonsFromInformation(decodeText(information.data));
      if (sections.length > lessons.length) lessons = sections;
    }
  }

  const href = launchHref(manifest);
  if (!href) {
    throw new Error("The SCORM manifest does not say which file to launch.");
  }
  const launchFile = href.split(/[?#]/)[0];
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//") || !safeZipPath(launchFile)) {
    throw new Error("The SCORM manifest launches a file outside the course, so it was refused.");
  }
  if (!findFile(files, launchFile.replace(/^(\.\/)+/, ""))) {
    throw new Error(`The SCORM manifest launches ${launchFile}, but that file is not in the zip.`);
  }

  return {
    info: {
      title,
      description: descriptionFrom(manifest, lessons),
      scormVersion: scormVersion(manifest),
      launchHref: href,
      lessons,
    },
    files,
  };
}

/**
 * Unpacks a zip. Paths that could leave the course folder are never returned.
 * strict (upload checks) refuses the whole zip for any unsafe, program, or damaged file;
 * otherwise (playing a stored course) one damaged file is skipped so the rest still plays.
 */
export async function extractZip(bytes: Uint8Array, { strict = false } = {}) {
  const entries = listZipEntries(bytes).filter((entry) => entry.name && !entry.name.endsWith("/"));
  const declared = entries.reduce((sum, entry) => sum + entry.size, 0);
  if (declared > MAX_UNPACKED) throw new Error(BOMB);

  const files: PackedFile[] = [];
  for (const entry of entries) {
    const path = safeZipPath(entry.name);
    if (!path) {
      if (strict) throw new Error(`This zip contains a file path that points outside the course (${entry.name.slice(0, 80)}), so it was refused.`);
      continue;
    }
    if (strict && PROGRAM.test(path)) {
      throw new Error(`This zip contains a program file (${path.split("/").pop()}). Course bundles cannot include programs.`);
    }
    try {
      files.push({ path, data: await readZipEntry(bytes, entry) });
    } catch (cause) {
      if (strict || (cause instanceof Error && cause.message === BOMB)) throw cause;
      // One damaged file should not hide the rest of a stored course.
    }
  }
  return files;
}
