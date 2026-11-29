export type ScormPackageInfo = {
  title: string;
  description: string;
  scormVersion: "1.2" | "2004";
  launchHref: string;
  lessons: string[];
};

const MAX_BYTES = 150 * 1024 * 1024;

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
  compressedSize: number;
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
  let size = compressedSize;
  let offset = localOffset;
  if (size !== 0xffffffff && uncompressedSize !== 0xffffffff && offset !== 0xffffffff) {
    return { size, offset };
  }
  let cursor = extraStart;
  const end = extraStart + extraLength;
  while (cursor + 4 <= end) {
    const id = u16(bytes, cursor);
    const length = u16(bytes, cursor + 2);
    if (id === 1) {
      let pointer = cursor + 4;
      if (uncompressedSize === 0xffffffff) pointer += 8;
      if (size === 0xffffffff) {
        size = u32(bytes, pointer);
        pointer += 8;
      }
      if (offset === 0xffffffff) offset = u32(bytes, pointer);
      break;
    }
    cursor += 4 + length;
  }
  return { size, offset };
}

function listZipEntries(bytes: Uint8Array) {
  const end = findEndOfCentralDirectory(bytes);
  if (end < 0) throw new Error("This file is not a zip archive.");
  const count = u16(bytes, end + 10);
  let offset = u32(bytes, end + 16);
  const entries: ZipEntry[] = [];

  for (let index = 0; index < count; index += 1) {
    if (u32(bytes, offset) !== 0x02014b50) break;
    const method = u16(bytes, offset + 10);
    const compressedSize = u32(bytes, offset + 20);
    const uncompressedSize = u32(bytes, offset + 24);
    const nameLength = u16(bytes, offset + 28);
    const extraLength = u16(bytes, offset + 30);
    const commentLength = u16(bytes, offset + 32);
    const localOffset = u32(bytes, offset + 42);
    const name = new TextDecoder().decode(bytes.subarray(offset + 46, offset + 46 + nameLength));
    const sized = zip64Values(
      bytes,
      offset + 46 + nameLength,
      extraLength,
      compressedSize,
      uncompressedSize,
      localOffset,
    );
    entries.push({ name, method, compressedSize: sized.size, localOffset: sized.offset });
    offset += 46 + nameLength + extraLength + commentLength;
  }

  return entries;
}

async function inflateRaw(data: Uint8Array) {
  const copy = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
  try {
    const stream = new Blob([copy]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    const reader = stream.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const step = await reader.read();
      if (step.done) break;
      chunks.push(step.value);
      total += step.value.byteLength;
    }
    const out = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return out;
  } catch {
    throw new Error("A file inside the course package could not be unpacked.");
  }
}

async function readZipEntry(bytes: Uint8Array, entry: ZipEntry) {
  const nameLength = u16(bytes, entry.localOffset + 26);
  const extraLength = u16(bytes, entry.localOffset + 28);
  const start = entry.localOffset + 30 + nameLength + extraLength;
  const compressed = bytes.subarray(start, start + entry.compressedSize);
  if (entry.method === 0) return compressed;
  if (entry.method === 8) return inflateRaw(compressed);
  throw new Error(`The zip uses an unsupported compression method (${entry.method}).`);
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

function findEntry(entries: ZipEntry[], fileName: string) {
  const target = fileName.toLowerCase();
  return (
    entries.find((entry) => entry.name.replaceAll("\\", "/").toLowerCase() === target) ??
    entries.find((entry) => entry.name.replaceAll("\\", "/").toLowerCase().endsWith(`/${target}`))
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

export async function readScormPackage(file: File): Promise<ScormPackageInfo> {
  if (!file.name.toLowerCase().endsWith(".zip")) {
    throw new Error("SCORM packages must be .zip files.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("That file is larger than 150 MB.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const entries = listZipEntries(bytes);
  const manifestEntry = findEntry(entries, "imsmanifest.xml");
  if (!manifestEntry) {
    throw new Error("This zip has no SCORM manifest (imsmanifest.xml).");
  }

  const manifest = decodeText(await readZipEntry(bytes, manifestEntry));
  const titles = tagValues(manifest, "title");
  const title = titles[0] || file.name.replace(/\.zip$/i, "");
  let lessons = lessonsFromManifest(manifest);

  if (lessons.length <= 1) {
    const information = findEntry(entries, "xml/information.xml");
    if (information) {
      const sections = lessonsFromInformation(decodeText(await readZipEntry(bytes, information)));
      if (sections.length > lessons.length) lessons = sections;
    }
  }

  const href = launchHref(manifest);
  if (!href) {
    throw new Error("The SCORM manifest does not say which file to launch.");
  }

  return {
    title,
    description: descriptionFrom(manifest, lessons),
    scormVersion: scormVersion(manifest),
    launchHref: href,
    lessons,
  };
}

export async function extractZip(bytes: Uint8Array) {
  const entries = listZipEntries(bytes);
  const files: { path: string; data: Uint8Array }[] = [];
  for (const entry of entries) {
    if (!entry.name || entry.name.endsWith("/")) continue;
    const path = entry.name.replaceAll("\\", "/").replace(/^\/+/, "");
    try {
      files.push({ path, data: await readZipEntry(bytes, entry) });
    } catch {
      // One damaged file should not hide the rest of the course.
    }
  }
  return files;
}
