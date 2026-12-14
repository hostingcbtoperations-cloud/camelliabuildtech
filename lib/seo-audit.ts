import "server-only";

/* -------------------------------------------------------------------------- */
/*  SEO audit — fetches a page of YOUR site and checks on-page SEO.            */
/*  No dependencies: a light HTML scan good enough for SEO checks.             */
/* -------------------------------------------------------------------------- */

export type IssueLevel = "error" | "warning" | "info";
export type AuditIssue = { level: IssueLevel; code: string; message: string };

export type AuditResult = {
  path: string;
  url: string;
  status_code: number | null;
  score: number;
  response_ms: number | null;
  html_kb: number | null;
  title: string | null;
  title_len: number;
  description: string | null;
  description_len: number;
  h1: string | null;
  h1_count: number;
  word_count: number;
  images_total: number;
  images_no_alt: number;
  internal_links: number;
  external_links: number;
  canonical: string | null;
  noindex: boolean;
  has_og: boolean;
  has_schema: boolean;
  has_viewport: boolean;
  issues: AuditIssue[];
  checked_at: string;
};

/** How to fix each issue (shown in the admin) */
export const FIX_HINTS: Record<string, string> = {
  http_error: "The page does not load correctly. Check the URL or fix the page error.",
  slow: "Compress images (WebP), remove unused scripts and avoid large videos above the fold.",
  very_slow: "The page is very slow. Optimise images and heavy sections first.",
  heavy: "The HTML is very large. Move long content or inline data out of the page.",
  no_title: "Add a meta title in Admin → Pages SEO.",
  title_long: "Shorten the meta title to 60 characters or less so Google doesn't cut it.",
  title_short: "Make the meta title more descriptive (30–60 characters, include the main keyword).",
  duplicate_title: "Another page has the same title. Give every page a unique title.",
  no_description: "Add a meta description in Admin → Pages SEO.",
  description_long: "Shorten the description to 160 characters or less.",
  description_short: "Write a fuller description (120–160 characters) with a call to action.",
  duplicate_description: "Another page uses the same description. Make each one unique.",
  no_h1: "Add one main heading (<h1>) that describes the page.",
  multiple_h1: "Use only one <h1> per page; make the others <h2>.",
  missing_alt: "Add alt text to the images in Admin → Pages SEO → Image alt text.",
  no_canonical: "Add a canonical URL (pages using buildMetadata() get one automatically).",
  noindex: "This page is hidden from Google. Turn on “index” if it should rank.",
  no_og: "Add Open Graph title and image so links look good on WhatsApp / LinkedIn.",
  no_schema: "Add JSON-LD schema (Admin → Pages SEO → Schema) for rich results.",
  thin_content: "Very little text. Pages with 300+ useful words usually rank better.",
  no_viewport: "Add a viewport meta tag so the page works on mobile.",
  no_lang: 'Add lang="en" to the <html> tag.',
};

const PENALTY: Record<IssueLevel, number> = { error: 15, warning: 6, info: 2 };

/* ---------- tiny HTML helpers ---------- */
function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([^\s=/<>"']+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m: RegExpExecArray | null;
  const inner = tag.replace(/^<\w+/, "").replace(/\/?>$/, "");
  while ((m = re.exec(inner))) {
    if (m[1]) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return out;
}
const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
const stripTags = (s: string) => decode(s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));

export function analyseHtml(html: string, baseUrl: string) {
  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] ?? html;
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map((m) => attrs(m[0]));
  const meta = (name: string) =>
    metas.find((a) => (a.name ?? a.property ?? "").toLowerCase() === name)?.content ?? null;

  const titleRaw = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const title = titleRaw ? decode(titleRaw) : null;
  const description = meta("description");
  const robots = (meta("robots") ?? "").toLowerCase();
  const canonicalTag = [...head.matchAll(/<link\b[^>]*>/gi)]
    .map((m) => attrs(m[0]))
    .find((a) => a.rel?.toLowerCase() === "canonical");

  // body: drop scripts/styles/noscript for text + links
  const body = (html.match(/<body[\s\S]*<\/body>/i)?.[0] ?? html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");

  const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1] ?? "")).filter(Boolean);
  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => attrs(m[0]));
  const imagesNoAlt = imgs.filter(
    (a) => a.alt === undefined || (a.alt.trim() === "" && a["aria-hidden"] !== "true" && a.role !== "presentation"),
  ).length;

  let internal = 0;
  let external = 0;
  const host = new URL(baseUrl).host;
  for (const m of body.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const href = m[1] ?? "";
    if (/^(mailto:|tel:|#|javascript:)/i.test(href)) continue;
    try {
      const u = new URL(href, baseUrl);
      if (u.host === host) internal++;
      else external++;
    } catch {
      /* ignore */
    }
  }

  const text = stripTags(body);
  return {
    title,
    description,
    noindex: robots.includes("noindex"),
    canonical: canonicalTag?.href ?? null,
    has_og: !!(meta("og:title") && meta("og:image")),
    has_schema: /<script[^>]+application\/ld\+json/i.test(html),
    has_viewport: !!meta("viewport"),
    has_lang: /<html[^>]*\slang\s*=/i.test(html),
    h1s,
    images_total: imgs.length,
    images_no_alt: imagesNoAlt,
    internal_links: internal,
    external_links: external,
    word_count: text ? text.split(/\s+/).length : 0,
  };
}

/** Fetch + analyse one page */
export async function auditPage(origin: string, path: string): Promise<AuditResult> {
  const url = `${origin}${path}`;
  const issues: AuditIssue[] = [];
  const add = (level: IssueLevel, code: string, message: string) => issues.push({ level, code, message });

  let status: number | null = null;
  let html = "";
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "CamelliaSEOAudit/1.0 (bot)", Accept: "text/html" },
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
    });
    status = res.status;
    html = await res.text();
  } catch (e) {
    add("error", "http_error", `Could not load the page (${e instanceof Error ? e.message : "network error"})`);
  }
  const responseMs = Date.now() - t0;
  const htmlKb = html ? Math.round(new TextEncoder().encode(html).length / 1024) : null;

  const base: AuditResult = {
    path,
    url,
    status_code: status,
    score: 0,
    response_ms: status ? responseMs : null,
    html_kb: htmlKb,
    title: null,
    title_len: 0,
    description: null,
    description_len: 0,
    h1: null,
    h1_count: 0,
    word_count: 0,
    images_total: 0,
    images_no_alt: 0,
    internal_links: 0,
    external_links: 0,
    canonical: null,
    noindex: false,
    has_og: false,
    has_schema: false,
    has_viewport: false,
    issues,
    checked_at: new Date().toISOString(),
  };

  if (status !== null && status >= 400) add("error", "http_error", `Page returns HTTP ${status}`);

  if (html && status !== null && status < 400) {
    const a = analyseHtml(html, url);
    Object.assign(base, {
      title: a.title,
      title_len: a.title?.length ?? 0,
      description: a.description,
      description_len: a.description?.length ?? 0,
      h1: a.h1s[0] ?? null,
      h1_count: a.h1s.length,
      word_count: a.word_count,
      images_total: a.images_total,
      images_no_alt: a.images_no_alt,
      internal_links: a.internal_links,
      external_links: a.external_links,
      canonical: a.canonical,
      noindex: a.noindex,
      has_og: a.has_og,
      has_schema: a.has_schema,
      has_viewport: a.has_viewport,
    });

    if (!a.title) add("error", "no_title", "Missing meta title");
    else if (a.title.length > 60) add("warning", "title_long", `Title is ${a.title.length} characters (max 60)`);
    else if (a.title.length < 30) add("warning", "title_short", `Title is only ${a.title.length} characters`);

    if (!a.description) add("error", "no_description", "Missing meta description");
    else if (a.description.length > 160)
      add("warning", "description_long", `Description is ${a.description.length} characters (max 160)`);
    else if (a.description.length < 70)
      add("warning", "description_short", `Description is only ${a.description.length} characters`);

    if (a.h1s.length === 0) add("error", "no_h1", "No H1 heading");
    else if (a.h1s.length > 1) add("warning", "multiple_h1", `${a.h1s.length} H1 headings (use one)`);

    if (a.images_no_alt > 0)
      add("warning", "missing_alt", `${a.images_no_alt} of ${a.images_total} images have no alt text`);
    if (!a.canonical) add("warning", "no_canonical", "No canonical URL");
    if (a.noindex) add("info", "noindex", "Page is set to noindex (hidden from Google)");
    if (!a.has_og) add("warning", "no_og", "Open Graph title or image missing");
    if (!a.has_schema) add("info", "no_schema", "No JSON-LD schema");
    if (a.word_count < 300) add("warning", "thin_content", `Only ${a.word_count} words of text`);
    if (!a.has_viewport) add("error", "no_viewport", "No mobile viewport tag");
    if (!a.has_lang) add("info", "no_lang", "<html> has no lang attribute");
  }

  if (status && responseMs > 3000) add("error", "very_slow", `Server response took ${(responseMs / 1000).toFixed(1)}s`);
  else if (status && responseMs > 1500)
    add("warning", "slow", `Server response took ${(responseMs / 1000).toFixed(1)}s`);
  if (htmlKb && htmlKb > 500) add("warning", "heavy", `HTML is ${htmlKb} KB`);

  base.score = Math.max(0, Math.min(100, 100 - issues.reduce((n, i) => n + PENALTY[i.level], 0)));
  return base;
}

/** Run with limited concurrency */
export async function auditMany(origin: string, paths: string[], concurrency = 4) {
  const out: AuditResult[] = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, paths.length) }, async () => {
      while (i < paths.length) {
        const p = paths[i++]!;
        out.push(await auditPage(origin, p));
      }
    }),
  );
  return out;
}
