import type { IndexPage } from "@/lib/google-index/types";

/* Suggestions ke rules. Do hisse:
   1) ideasFor  -> Search Console ke data se: kis page par pehle kaam karna hai
   2) checkHtml -> page ka HTML padh kar: chune hue keyword ke liye kya missing hai */

export type Priority = "High" | "Medium" | "Low";
export interface Idea { priority: Priority; problem: string; fix: string }
export interface PageIdeas { page: IndexPage; priority: Priority; ideas: Idea[] }
export interface Check { ok: boolean; label: string; fix: string }

const ORDER: Record<Priority, number> = { High: 0, Medium: 1, Low: 2 };
const nf = (n: number) => n.toLocaleString("en-IN");

export function ideasFor(p: IndexPage): Idea[] {
  const out: Idea[] = [];
  const add = (priority: Priority, problem: string, fix: string) => out.push({ priority, problem, fix });
  const state = (p.coverage_state ?? "").toLowerCase();
  const http = p.http_status ?? 200;

  // Purana URL: yahan content sudharne ka fayda nahi, naya page sudharna hai
  if (state.includes("redirect") || (http >= 300 && http < 400)) {
    add("Low", "Old URL that redirects", "Normal for an old URL. Check that it goes to the right page, and improve that page instead.");
    return out;
  }
  if (http >= 400 || state.includes("not found")) {
    add("High", "Page does not open (404 or error)", "Restore the page, or add a 301 redirect to the closest matching page.");
    return out;
  }
  if (p.site_noindex) add("High", "Noindex tag on the page", "Remove the noindex tag if this page should appear in Google.");
  else if (p.status === "not_indexed") {
    if (state.includes("canonical") || state.includes("duplicate")) add("Low", p.coverage_state!, "Google shows another version of this page. Check that the canonical URL is the one you want.");
    else add("High", p.coverage_state ?? "Not in Google", "Add useful, original content and links from other pages, then click “Request indexing in Google”.");
  }

  const { position, prev_position, impressions, clicks } = p;
  if (position !== null) {
    if (position > 3 && position <= 20 && impressions >= 100) {
      add(impressions >= 1000 ? "High" : "Medium", `Close to the top: position ${position.toFixed(1)} with ${nf(impressions)} impressions`,
        "Open the page here, fix what is missing for its main keyword, and link to it from related blogs and services.");
    } else if (position > 20 && impressions >= 300) {
      add("Low", `Far from page 1: position ${position.toFixed(1)}`, "Needs deeper content than the pages ranking now, plus links from other websites.");
    }
    if (position <= 10 && impressions >= 200 && clicks / impressions < 0.01) {
      add("Medium", `Seen but not clicked: ${nf(clicks)} clicks from ${nf(impressions)} impressions`, "Rewrite the title and meta description so they answer the search clearly.");
    }
    if (prev_position !== null && position - prev_position >= 3 && impressions >= 100) {
      add("Medium", `Dropped ${(position - prev_position).toFixed(1)} places`, "Update old information, and compare with the pages that now rank above it.");
    }
  }
  if (!p.in_sitemap && !p.site_noindex) add("Low", "Not in sitemap", "If this is a current page, add it to the sitemap. If it is an old URL, redirect it to the new one.");
  return out.sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
}

export function rankIdeas(pages: IndexPage[]): PageIdeas[] {
  return pages
    .map((page) => ({ page, ideas: ideasFor(page) }))
    .flatMap((x) => { const top = x.ideas[0]; return top ? [{ ...x, priority: top.priority }] : []; })
    .sort((a, b) => ORDER[a.priority] - ORDER[b.priority] || b.page.impressions - a.page.impressions);
}

/* ---------- Page ka HTML check ---------- */

const STOP = new Set(["a", "an", "the", "to", "in", "of", "for", "and", "or", "is", "are", "on", "with", "what", "how", "why", "vs", "by", "from", "near", "me"]);
/* har bhasha ke akshar/ank ke alawa sab kuch */
const NON_WORD = new RegExp("[^\\p{L}\\p{M}\\p{N}]+", "gu");
const compact = (s: string) => s.toLowerCase().replace(NON_WORD, "");
/** keyword ke zaroori shabd; "services" aur "service" ek maane jate hain */
function words(keyword: string) {
  const all = keyword.toLowerCase().split(NON_WORD).filter(Boolean);
  const main = all.filter((w) => !STOP.has(w));
  return (main.length ? main : all).map((w) => (w.length > 4 ? w.replace(/s$/, "") : w));
}

export function checkHtml(html: string, keyword: string, path: string): Check[] {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const title = (doc.querySelector("title")?.textContent ?? "").trim();
  const desc = (doc.querySelector('meta[name="description"]')?.getAttribute("content") ?? "").trim();
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href");
  const schema = !!doc.querySelector('script[type="application/ld+json"]');

  const root = doc.querySelector("main") ?? doc.body;
  root.querySelectorAll("script,style,noscript,template,nav,header#header,footer").forEach((e) => e.remove());
  root.querySelectorAll("p,h1,h2,h3,h4,li,td,th,div,section,br").forEach((e) => e.append(" "));
  const textOf = (e: Element) => `${e.getAttribute("aria-label") ?? ""} ${e.textContent ?? ""}`.trim();
  const h1 = Array.from(root.querySelectorAll("h1")).map(textOf).filter(Boolean);
  const mainH1 = h1[0] ?? "";
  const subs = Array.from(root.querySelectorAll("h2,h3")).map(textOf);
  const body = (root.textContent ?? "").split(/\s+/).filter(Boolean);
  const noAlt = Array.from(root.querySelectorAll("img")).filter((i) => !i.hasAttribute("alt")).length;
  const links = new Set(Array.from(root.querySelectorAll("a[href]")).map((a) => (a.getAttribute("href") ?? "").replace(/^https?:\/\/(www\.)?camelliabuildtech\.com/, "").replace(/[?#].*$/, "")).filter((h) => h.startsWith("/") && h !== "/" && h !== path));
  const robots = doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.toLowerCase() ?? "";

  const need = words(keyword);
  const missing = (text: string) => { const t = compact(text); return need.filter((w) => !t.includes(w)); };
  const has = (text: string) => missing(text).length === 0;
  const out: Check[] = [];
  const add = (ok: boolean, label: string, fix: string) => out.push({ ok, label, fix });

  if (robots.includes("noindex")) add(false, "Allowed in Google", "This page has a noindex tag. Remove it, or it can never rank.");
  if (keyword) {
    add(has(title), "Keyword in title", title ? `Title now: “${title}”. Missing: ${missing(title).join(", ")}.` : "The page has no title.");
    add(h1.some(has), "Keyword in main heading (H1)", mainH1 ? `H1 now: “${mainH1}”. Missing: ${missing(mainH1).join(", ")}.` : "The page has no H1 heading.");
    add(has(body.slice(0, 150).join(" ")), "Keyword in the opening text", "Mention it naturally in the first two or three sentences.");
    add(subs.some(has), "Keyword in a sub-heading (H2/H3)", "Add a section that covers this topic directly.");
    add(has(desc), "Keyword in meta description", desc ? `Missing: ${missing(desc).join(", ")}.` : "The page has no meta description.");
  }
  add(title.length >= 30 && title.length <= 65, "Title length", `${title.length} characters now. Aim for about 30–65, so Google does not cut it.`);
  add(desc.length >= 70 && desc.length <= 165, "Meta description length", `${desc.length} characters now. Aim for about 70–165.`);
  add(h1.length === 1, "One main heading (H1)", `${h1.length} found. Keep exactly one.`);
  add(body.length >= 600, "Enough detail", `About ${nf(body.length)} words now. Answer the questions that the top-ranking pages answer. Do not add filler.`);
  add(links.size >= 3, "Links to your other pages", `${links.size} found. Link to related services and blogs, and link back from them.`);
  add(noAlt === 0, "Image descriptions (alt text)", `${noAlt} images have no alt text.`);
  add(schema, "Structured data (schema)", "Add Article, Service or FAQ schema that matches the page.");
  if (canonical) {
    const c = new URL(canonical, "https://x.invalid").pathname.replace(/\/$/, "");
    add(c === path.replace(/\?.*$/, "").replace(/\/$/, ""), "Canonical points to this page", `It points to ${c || "/"}, so Google may rank that page instead.`);
  } else add(false, "Canonical URL", "The page has no canonical tag.");
  return out.sort((a, b) => Number(a.ok) - Number(b.ok));
}