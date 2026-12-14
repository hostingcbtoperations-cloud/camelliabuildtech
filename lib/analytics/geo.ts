import "server-only";

/* -------------------------------------------------------------------------- */
/*  Visitor IP + location                                                      */
/*   1. Hosting headers (free, instant): Vercel, Cloudflare, Netlify           */
/*   2. Fallback: ipwho.is lookup (free, no key) — cached in memory            */
/* -------------------------------------------------------------------------- */

export type Geo = { country: string | null; country_code: string | null; region: string | null; city: string | null };

const EMPTY: Geo = { country: null, country_code: null, region: null, city: null };

export function getClientIp(h: Headers): string | null {
  const ip =
    h.get("cf-connecting-ip") ||
    h.get("x-real-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-client-ip") ||
    null;
  return ip ? ip.replace(/^::ffff:/, "") : null;
}

const isPrivate = (ip: string) =>
  ip === "::1" ||
  ip === "127.0.0.1" ||
  ip.startsWith("10.") ||
  ip.startsWith("192.168.") ||
  /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ||
  ip.startsWith("fc") ||
  ip.startsWith("fd") ||
  ip.startsWith("fe80");

const regionNames = (() => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    return null;
  }
})();
const countryName = (code: string) => {
  try {
    return regionNames?.of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
};
const decode = (v: string | null) => {
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

/** Location from hosting-provider headers (no network call) */
function fromHeaders(h: Headers): Geo | null {
  const code = h.get("x-vercel-ip-country") || h.get("cf-ipcountry") || h.get("x-country-code");
  if (!code || code === "XX" || code === "T1") return null;
  return {
    country_code: code.toUpperCase(),
    country: countryName(code),
    region: decode(h.get("x-vercel-ip-country-region") || h.get("cf-region")),
    city: decode(h.get("x-vercel-ip-city") || h.get("cf-ipcity")),
  };
}

const cache = new Map<string, { geo: Geo; at: number }>();
const DAY = 24 * 60 * 60 * 1000;

/** Location for an IP (headers first, then ipwho.is). Never throws. */
export async function lookupGeo(ip: string | null, h: Headers): Promise<Geo> {
  const header = fromHeaders(h);
  if (header) return header;
  if (!ip) return EMPTY;
  if (isPrivate(ip)) return { country: "Local network", country_code: null, region: null, city: "Localhost" };

  const hit = cache.get(ip);
  if (hit && Date.now() - hit.at < DAY) return hit.geo;

  try {
    const res = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,country_code,region,city`,
      {
        signal: AbortSignal.timeout(1500),
        cache: "no-store",
      },
    );
    const j = (await res.json()) as {
      success?: boolean;
      country?: string;
      country_code?: string;
      region?: string;
      city?: string;
    };
    const geo: Geo = j.success
      ? {
          country: j.country ?? null,
          country_code: j.country_code ?? null,
          region: j.region ?? null,
          city: j.city ?? null,
        }
      : EMPTY;
    if (cache.size > 5000) cache.clear();
    cache.set(ip, { geo, at: Date.now() });
    return geo;
  } catch {
    return EMPTY;
  }
}
