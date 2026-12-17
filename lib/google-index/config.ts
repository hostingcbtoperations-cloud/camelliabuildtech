import "server-only";

/** Env keys the feature cannot work without. */
const REQUIRED = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "GOOGLE_SERVICE_ACCOUNT_EMAIL",
  "GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY",
  "GSC_SITE_URL",
  "GSC_SITEMAP_URL",
] as const;

export function missingEnv(): string[] {
  return REQUIRED.filter((k) => !process.env[k]?.trim());
}

export function env(name: string): string {
  const v = process.env[name]?.trim();
  if (!v) throw new Error(`Missing env key: ${name}`);
  return v;
}

const bareHost = (h: string) => h.toLowerCase().replace(/^www\./, "");

/** True when the URL is on our production site (www and non-www both count). */
export function isOwnUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) && bareHost(u.hostname) === bareHost(new URL(env("GSC_SITEMAP_URL")).hostname);
  } catch {
    return false;
  }
}

/** Same key for http/https, www/non-www, trailing slash and #hash variants. */
export function urlKey(url: string): string {
  const u = new URL(url);
  return bareHost(u.hostname) + (u.pathname.replace(/\/+$/, "") || "/") + u.search;
}
