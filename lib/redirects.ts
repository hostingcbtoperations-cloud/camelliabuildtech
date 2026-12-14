/* -------------------------------------------------------------------------- */
/*  lib/redirects.ts — shared helpers (admin UI, API aur middleware teeno me)   */
/*  Koi server/Node import nahi — middleware (edge) me bhi chalta hai.         */
/* -------------------------------------------------------------------------- */

export const REDIRECT_CODES = [301, 302, 307, 308] as const;
export type RedirectCode = (typeof REDIRECT_CODES)[number];

export const REDIRECT_CODE_LABEL: Record<RedirectCode, string> = {
  301: "301 · Permanent (SEO)",
  308: "308 · Permanent",
  302: "302 · Temporary",
  307: "307 · Temporary",
};

export type RedirectRule = { source: string; destination: string; status_code: RedirectCode };

export type RedirectRow = RedirectRule & {
  id: string;
  enabled: boolean;
  note: string | null;
  auto: boolean;
  created_at: string;
  updated_at: string;
};

const BLOCKED = ["/admin", "/api", "/_next"];

/** Old URL ko saaf karo: domain, ?query, #hash, trailing slash hatao, lowercase.
 *  "https://www.site.com/Services/Old-Page/?x=1" → "/services/old-page" */
export function normalizeSource(input: string): string {
  let s = input.trim();
  if (/^https?:\/\//i.test(s)) {
    try {
      s = new URL(s).pathname;
    } catch {
      /* jaisa hai waisa */
    }
  }
  s = (s.split("#")[0] ?? "").split("?")[0] ?? "";
  try {
    s = decodeURI(s);
  } catch {
    /* ignore */
  }
  if (!s.startsWith("/")) s = `/${s}`;
  s = s.replace(/\/{2,}/g, "/");
  if (s.length > 1) s = s.replace(/\/+$/, "");
  return s.toLowerCase();
}

/** Target URL: full https://... jaisa hai waisa, warna "/path" bana do (same site) */
export function normalizeDestination(input: string): string {
  const d = input.trim();
  if (!d) return "";
  if (/^https?:\/\//i.test(d)) {
    // apni hi site ka full URL ho to path me badal do
    try {
      const u = new URL(d);
      if (/(^|\.)camelliabuildtech\.com$/i.test(u.hostname) || u.hostname === "localhost") {
        return `${u.pathname.replace(/(.)\/+$/, "$1")}${u.search}${u.hash}` || "/";
      }
    } catch {
      /* ignore */
    }
    return d;
  }
  let s = d.startsWith("/") ? d : `/${d}`;
  s = s.replace(/\/{2,}/g, "/");
  return s.replace(/^(\/[^?#]*?)\/+(?=$|[?#])/, "$1") || "/";
}

/** Galti ho to message, sahi ho to null */
export function validateRedirect(source: string, destination: string): string | null {
  if (!source || source === "/") return "Enter an old URL (the homepage cannot be redirected)";
  if (BLOCKED.some((b) => source === b || source.startsWith(`${b}/`)))
    return "/admin, /api and /_next URLs cannot be redirected";
  if (source.includes("*") && !source.endsWith("/*")) return "Wildcard is only allowed at the end: /blog/old/*";
  if (!destination) return "Enter a target URL";
  if (destination.includes("*") && !source.endsWith("/*"))
    return "Use * in the target only when the old URL ends with /*";
  if (!/^https?:\/\//i.test(destination) && normalizeSource(destination) === source)
    return "Old URL and target URL are the same";
  return null;
}

/** Pathname ke liye matching rule dhoondo. Exact match pehle, phir wildcard (/old/*). */
export function matchRedirect(
  pathname: string,
  rules: readonly RedirectRule[],
): { destination: string; status_code: RedirectCode } | null {
  const p = normalizeSource(pathname);

  const exact = rules.find((r) => !r.source.endsWith("/*") && r.source === p);
  if (exact) return { destination: exact.destination, status_code: exact.status_code };

  // lambe prefix wala wildcard pehle (/blog/2024/* , /blog/*)
  const wild = rules
    .filter((r) => r.source.endsWith("/*"))
    .sort((a, b) => b.source.length - a.source.length);
  for (const r of wild) {
    const prefix = r.source.slice(0, -2);
    if (p === prefix || p.startsWith(`${prefix}/`)) {
      const rest = p.slice(prefix.length).replace(/^\//, "");
      const destination = r.destination.includes("*")
        ? r.destination.replace("*", rest).replace(/\/+$/, "") || "/"
        : r.destination;
      return { destination, status_code: r.status_code };
    }
  }
  return null;
}

/** Redirect loop / chain check: source se chal kar kahan pahunchte hain */
export function findLoop(start: string, rules: readonly RedirectRule[]): string | null {
  const seen = new Set<string>([normalizeSource(start)]);
  let cur = start;
  for (let i = 0; i < 10; i++) {
    const hit = matchRedirect(cur, rules);
    if (!hit || /^https?:\/\//i.test(hit.destination)) return null;
    const next = normalizeSource(hit.destination);
    if (seen.has(next)) return `Redirect loop: ${[...seen, next].join(" → ")}`;
    seen.add(next);
    cur = next;
  }
  return "Redirect chain is too long (10+ hops)";
}
