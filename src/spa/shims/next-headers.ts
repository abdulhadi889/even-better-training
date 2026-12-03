/** Cookie jar backed by document.cookie for SPA mode (FastHosts static hosting). */

function readCookie(name: string) {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

function writeCookie(name: string, value: string, maxAge?: number) {
  if (typeof document === "undefined") return;
  const parts = [`${name}=${encodeURIComponent(value)}`, "path=/", "SameSite=Lax"];
  if (typeof maxAge === "number") parts.push(`max-age=${maxAge}`);
  document.cookie = parts.join("; ");
}

function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export async function cookies() {
  return {
    get(name: string) {
      const value = readCookie(name);
      return value === undefined ? undefined : { name, value };
    },
    getAll() {
      if (typeof document === "undefined") return [];
      return document.cookie
        .split("; ")
        .filter(Boolean)
        .map((part) => {
          const i = part.indexOf("=");
          return {
            name: part.slice(0, i),
            value: decodeURIComponent(part.slice(i + 1)),
          };
        });
    },
    set(name: string, value: string, options?: { maxAge?: number }) {
      writeCookie(name, value, options?.maxAge);
    },
    delete(name: string) {
      deleteCookie(name);
    },
  };
}

export async function headers() {
  return new Headers();
}
