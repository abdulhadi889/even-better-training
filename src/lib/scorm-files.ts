const TYPES: Record<string, string> = {
  html: "text/html; charset=utf-8",
  htm: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  mjs: "text/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  json: "application/json",
  xml: "application/xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
  webp: "image/webp",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  webm: "video/webm",
  ogg: "audio/ogg",
  wav: "audio/wav",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  otf: "font/otf",
  pdf: "application/pdf",
  txt: "text/plain; charset=utf-8",
  vtt: "text/vtt",
  wasm: "application/wasm",
  map: "application/json",
};

export function contentType(path: string) {
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  return TYPES[ext] ?? "application/octet-stream";
}

export function unpackedStoragePath(id: string, relativePath: string) {
  return `unpacked/${id}/${relativePath.replace(/^\/+/, "")}`;
}

export function safeCoursePath(parts: string[] | undefined) {
  if (!parts?.length) return "";
  const relative = parts.map((part) => decodeURIComponent(part)).join("/");
  if (!relative || relative.includes("..") || relative.includes("\\") || relative.startsWith("/")) return "";
  return relative;
}
