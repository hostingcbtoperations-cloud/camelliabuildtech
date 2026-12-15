"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { PageSeo } from "@/lib/seo-shared";
import { Badge, Card, CardHead, field, labelCls, Tabs } from "../ui";

/* -------------------------------------------------------------------------- */
/*  SEO section inside the blog editor.                                        */
/*  Empty field = automatic value from the post (title, excerpt, cover).      */
/*  Saved together with the post → page_seo row for /blog/<slug>.             */
/* -------------------------------------------------------------------------- */

export type BlogSeo = {
  title: string;
  description: string;
  canonical: string;
  robots_index: boolean;
  robots_follow: boolean;
  og_title: string;
  og_description: string;
  og_image: string;
  schema: string; // raw JSON text
  in_sitemap: boolean;
};

export const blogSeoFrom = (row: PageSeo | null): BlogSeo => ({
  title: row?.title ?? "",
  description: row?.description ?? "",
  canonical: row?.canonical ?? "",
  robots_index: row?.robots_index ?? true,
  robots_follow: row?.robots_follow ?? true,
  og_title: row?.og_title ?? "",
  og_description: row?.og_description ?? "",
  og_image: row?.og_image ?? "",
  schema: row?.schema_json ? JSON.stringify(row.schema_json, null, 2) : "",
  in_sitemap: row?.in_sitemap ?? true,
});

/** "" if valid, else the error message */
export function schemaError(text: string) {
  if (!text.trim()) return "";
  try {
    const v: unknown = JSON.parse(text);
    return v && typeof v === "object" ? "" : "Schema must be a JSON object or array";
  } catch (e) {
    return e instanceof Error ? e.message : "Invalid JSON";
  }
}

type Tab = "meta" | "social" | "schema";

function Counter({ n, min = 0, max }: { n: number; min?: number; max: number }) {
  const tone = n === 0 ? "text-slate-400" : n > max ? "text-red-600" : n < min ? "text-amber-600" : "text-emerald-600";
  return (
    <span className={cn("text-xs font-medium tabular-nums", tone)}>
      {n} / {max}
    </span>
  );
}

function Switch({
  on,
  onChange,
  label,
  desc,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={cn(
        "flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition",
        on ? "border-slate-200 hover:bg-slate-50" : "border-amber-300 bg-amber-50/60",
      )}
    >
      <span>
        <span className="block text-sm font-semibold text-slate-800">{label}</span>
        <span className="block text-xs text-slate-500">{desc}</span>
      </span>
      <span
        className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-accent" : "bg-slate-300")}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-[#FAF9F6] shadow transition-transform",
            on && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}

export default function BlogSeoPanel({
  value,
  onChange,
  slug,
  postTitle,
  excerpt,
  cover,
  siteUrl,
}: {
  value: BlogSeo;
  onChange: (v: BlogSeo) => void;
  slug: string;
  postTitle: string;
  excerpt: string;
  cover: string;
  siteUrl: string;
}) {
  const [tab, setTab] = useState<Tab>("meta");
  const set = <K extends keyof BlogSeo>(k: K, v: BlogSeo[K]) => onChange({ ...value, [k]: v });

  // automatic values (what the blog page uses when a field is empty)
  const autoTitle = postTitle ? `${postTitle} | Camellia Buildtech` : "";
  const effTitle = value.title || autoTitle;
  const effDesc = value.description || excerpt;
  const url = `${siteUrl}/blog/${slug || "post-url"}`;
  const err = useMemo(() => schemaError(value.schema), [value.schema]);

  const edited =
    !!(
      value.title ||
      value.description ||
      value.canonical ||
      value.og_title ||
      value.og_description ||
      value.og_image ||
      value.schema
    ) ||
    !value.robots_index ||
    !value.robots_follow ||
    !value.in_sitemap;

  return (
    <Card>
      <CardHead
        title="SEO"
        desc="Empty fields are filled automatically from the post"
        action={
          <div className="flex gap-1.5">
            {!value.robots_index && <Badge tone="amber">noindex</Badge>}
            {edited && <Badge tone="blue">Customised</Badge>}
          </div>
        }
      />

      <div className="space-y-5 p-5 sm:p-6">
        {/* Google preview */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="truncate text-xs text-slate-500">{url.replace(/^https?:\/\//, "").replaceAll("/", " › ")}</p>
          <p className="mt-1 line-clamp-2 text-lg leading-snug text-[#1a0dab]">{effTitle || "Post title"}</p>
          <p className="mt-0.5 line-clamp-2 text-sm text-slate-600">
            {effDesc || "Your short description will appear here."}
          </p>
        </div>

        <div className="overflow-x-auto">
          <Tabs<Tab>
            value={tab}
            onChange={setTab}
            items={[
              { value: "meta", label: "Meta & robots" },
              { value: "social", label: "Open Graph" },
              { value: "schema", label: "Schema" },
            ]}
          />
        </div>

        {/* ---------- meta + robots ---------- */}
        {tab === "meta" && (
          <div className="space-y-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className={cn(labelCls, "mb-0")}>Meta title</span>
                <Counter n={effTitle.length} min={30} max={60} />
              </div>
              <input
                value={value.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder={autoTitle || "Post title | Camellia Buildtech"}
                className={field}
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className={cn(labelCls, "mb-0")}>Meta description</span>
                <Counter n={effDesc.length} min={70} max={160} />
              </div>
              <textarea
                value={value.description}
                onChange={(e) => set("description", e.target.value)}
                rows={3}
                placeholder={excerpt || "Defaults to the short description"}
                className={cn(field, "h-auto resize-y py-2.5")}
              />
            </div>
            <div>
              <span className={labelCls}>Canonical URL</span>
              <input
                value={value.canonical}
                onChange={(e) => set("canonical", e.target.value)}
                placeholder={url}
                className={field}
              />
              <p className="mt-1.5 text-xs text-slate-500">
                Empty = this post’s own URL. Use when the article was first published elsewhere.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Switch
                on={value.robots_index}
                onChange={(v) => set("robots_index", v)}
                label={value.robots_index ? "index" : "noindex"}
                desc={value.robots_index ? "Shown in Google" : "Hidden from Google"}
              />
              <Switch
                on={value.robots_follow}
                onChange={(v) => set("robots_follow", v)}
                label={value.robots_follow ? "follow" : "nofollow"}
                desc={value.robots_follow ? "Google follows links" : "Links are ignored"}
              />
            </div>
            <Switch
              on={value.in_sitemap}
              onChange={(v) => set("in_sitemap", v)}
              label={value.in_sitemap ? "Included in sitemap.xml" : "Excluded from sitemap.xml"}
              desc="noindex posts are always left out"
            />
          </div>
        )}

        {/* ---------- open graph ---------- */}
        {tab === "social" && (
          <div className="space-y-5">
            <p className="text-sm text-slate-500">
              Shown when the post is shared on WhatsApp, LinkedIn, Facebook or X.
            </p>
            <div>
              <span className={labelCls}>OG title</span>
              <input
                value={value.og_title}
                onChange={(e) => set("og_title", e.target.value)}
                placeholder={effTitle}
                className={field}
              />
            </div>
            <div>
              <span className={labelCls}>OG description</span>
              <textarea
                value={value.og_description}
                onChange={(e) => set("og_description", e.target.value)}
                rows={3}
                placeholder={effDesc}
                className={cn(field, "h-auto resize-y py-2.5")}
              />
            </div>
            <div>
              <span className={labelCls}>OG image URL</span>
              <input
                value={value.og_image}
                onChange={(e) => set("og_image", e.target.value)}
                placeholder={cover || "Defaults to the cover image"}
                className={field}
              />
              <p className="mt-1.5 text-xs text-slate-500">Recommended 1200 × 630. Empty = cover image.</p>
            </div>
            {/* share card preview */}
            <div className="overflow-hidden rounded-xl border border-slate-200">
              {value.og_image || cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={value.og_image || cover}
                  alt=""
                  className="aspect-[1200/630] w-full bg-slate-100 object-cover"
                />
              ) : (
                <div className="grid aspect-[1200/630] place-items-center bg-slate-100 text-xs text-slate-400">
                  No image
                </div>
              )}
              <div className="bg-slate-50 p-3">
                <p className="line-clamp-1 text-sm font-semibold">{value.og_title || effTitle || "Post title"}</p>
                <p className="line-clamp-2 text-xs text-slate-500">{value.og_description || effDesc}</p>
              </div>
            </div>
          </div>
        )}

        {/* ---------- schema ---------- */}
        {tab === "schema" && (
          <div className="space-y-3">
            <p className="text-sm text-slate-500">
              Empty = automatic <b>BlogPosting + Breadcrumb</b> schema. Paste your own JSON-LD to replace it.
            </p>
            <textarea
              value={value.schema}
              onChange={(e) => set("schema", e.target.value)}
              spellCheck={false}
              rows={14}
              placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "BlogPosting",\n  "headline": "…"\n}'}
              className={cn(
                field,
                "h-auto resize-y py-3 font-mono text-[13px] leading-relaxed",
                err && "border-red-400",
              )}
            />
            {err ? (
              <p className="text-sm font-medium text-red-600">✖ {err}</p>
            ) : value.schema.trim() ? (
              <p className="text-sm font-medium text-emerald-600">✔ Valid JSON</p>
            ) : null}
          </div>
        )}
      </div>
    </Card>
  );
}
