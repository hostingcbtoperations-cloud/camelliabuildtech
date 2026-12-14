/* -------------------------------------------------------------------------- */
/*  Environment variables (read statically so Next.js can inline them)         */
/* -------------------------------------------------------------------------- */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const BLOG_BUCKET = process.env.SUPABASE_BLOG_BUCKET || "blog-images";

/** Live website URL, no trailing slash — used for canonical URLs, sitemap and robots.txt */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://camelliabuildtech.com").replace(/\/+$/, "");

/** Throws a clear error when a required variable is missing. */
export function assertEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Add it to .env.local (see .env.example).`);
  }
  return value;
}

/** Emails allowed into the admin panel (ADMIN_EMAILS). Empty list = any signed-in Supabase user. */
export function isAllowedAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  const allowed = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowed.length === 0 || allowed.includes(email.toLowerCase());
}
