import { getSiteSettings, getSiteUrl } from "@/lib/seo";
import { DEFAULT_ROBOTS_TXT } from "@/lib/seo-shared";

/* -------------------------------------------------------------------------- */
/*  /robots.txt — edited in Admin → SEO → Site settings                        */
/*  {{SITE_URL}} is replaced with your site URL.                              */
/*  If you have app/robots.ts or public/robots.txt, delete it (they conflict). */
/* -------------------------------------------------------------------------- */

export const revalidate = false;

export async function GET() {
  const [settings, base] = await Promise.all([getSiteSettings(), getSiteUrl()]);
  const body = (settings.robots_txt?.trim() || DEFAULT_ROBOTS_TXT).replaceAll("{{SITE_URL}}", base);
  return new Response(body + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
