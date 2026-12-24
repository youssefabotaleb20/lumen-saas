const BASE = "http://same-site.invalid";

/** Only allow same-site relative paths, so `?next=` can't send users elsewhere. */
export function safeNextPath(value: unknown, fallback = "/dashboard"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  // Resolve it the way a browser would: "/\evil" and "/<tab>/evil" both leave the site.
  if (!URL.canParse(value, BASE)) return fallback;
  const url = new URL(value, BASE);
  if (url.origin !== BASE) return fallback;
  const path = url.pathname + url.search + url.hash;
  return path.startsWith("//") ? fallback : path;
}
