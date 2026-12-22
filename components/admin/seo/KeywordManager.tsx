"use client";

import { useEffect, useState } from "react";
import { Card, CardHead } from "@/components/admin/ui";
import {
  SEO_PAGES,
  splitKeywords,
  type KeywordTargetType,
  type SeoKeyword,
} from "@/lib/admin/seo-keywords";


type BlogOption = { id: string | number; title: string; slug?: string | null; published?: boolean };
type Notice = { kind: "ok" | "err"; text: string } | null;

const CUSTOM = "__custom__";
const field =
  "w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-neutral-500 dark:border-neutral-700 dark:focus:border-neutral-400";
const btn =
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-50";
const btnPrimary = `${btn} bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-[#FAF9F6] dark:text-neutral-900 dark:hover:bg-neutral-200`;
const pill = "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium";

async function api<T = any>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || json.message || `Request failed (${res.status})`);
  return json as T;
}

const numOrNull = (v: string) => (v.trim() === "" ? null : Math.round(Number(v)));

export default function KeywordManager() {
  const [rows, setRows] = useState<SeoKeyword[]>([]);
  const [blogs, setBlogs] = useState<BlogOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<Notice>(null);

  // add form
  const [type, setType] = useState<KeywordTargetType>("page");
  const [pageSel, setPageSel] = useState<string>(SEO_PAGES[0].path);
  const [customPath, setCustomPath] = useState("");
  const [blogSel, setBlogSel] = useState("");
  const [text, setText] = useState("");
  const [primary, setPrimary] = useState(false);
  const [volume, setVolume] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [saving, setSaving] = useState(false);

  // list filters
  const [filter, setFilter] = useState<"all" | KeywordTargetType>("all");
  const [search, setSearch] = useState("");

  const flash = (kind: "ok" | "err", text: string) => setNotice({ kind, text });
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(t);
  }, [notice]);

  async function load() {
    try {
      const [k, b] = await Promise.all([
        api<{ data: SeoKeyword[] }>("/api/admin/seo-keywords"),
        api<{ data: BlogOption[] }>("/api/admin/blogs?limit=500"),
      ]);
      setRows(k.data ?? []);
      setBlogs(b.data ?? []);
    } catch (e) {
      flash("err", (e as Error).message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);

  const blogById = new Map(blogs.map((b) => [String(b.id), b]));
  const pageByPath = new Map<string, string>(SEO_PAGES.map((p) => [p.path, p.label]));

  const target = type === "page" ? (pageSel === CUSTOM ? customPath.trim() : pageSel) : blogSel;

  const labelFor = (t: KeywordTargetType, tg: string) =>
    t === "page" ? pageByPath.get(tg) ?? tg : blogById.get(tg)?.title ?? "Unknown post";

  const urlFor = (t: KeywordTargetType, tg: string) => {
    if (t === "page") return tg;
    const slug = blogById.get(tg)?.slug;
    return slug ? `/blog/${slug}` : null;
  };

  const existingForTarget = rows.filter((r) => r.target_type === type && r.target === target);
  const pending = splitKeywords(text);

  // ---------- actions ----------
  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!target) return flash("err", type === "page" ? "Enter a page path" : "Choose a blog post");
    if (pending.length === 0) return flash("err", "Type at least one keyword");
    setSaving(true);
    try {
      const out = await api<{ added: number; skipped: number }>("/api/admin/seo-keywords", {
        method: "POST",
        body: JSON.stringify({
          target_type: type,
          target,
          keywords: pending,
          is_primary: primary,
          search_volume: numOrNull(volume),
          difficulty: numOrNull(difficulty),
        }),
      });
      setText("");
      setPrimary(false);
      setVolume("");
      setDifficulty("");
      await load();
      flash(
        "ok",
        `${out.added} keyword${out.added === 1 ? "" : "s"} added` +
          (out.skipped ? `, ${out.skipped} already existed` : ""),
      );
    } catch (e) {
      flash("err", (e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function patch(r: SeoKeyword, body: Partial<SeoKeyword>) {
    try {
      await api(`/api/admin/seo-keywords/${r.id}`, { method: "PATCH", body: JSON.stringify(body) });
      await load();
    } catch (e) {
      flash("err", (e as Error).message);
    }
  }

  async function remove(r: SeoKeyword) {
    if (!window.confirm(`Delete keyword "${r.keyword}"?`)) return;
    try {
      await api(`/api/admin/seo-keywords/${r.id}`, { method: "DELETE" });
      setRows((p) => p.filter((x) => x.id !== r.id));
      flash("ok", "Keyword deleted");
    } catch (e) {
      flash("err", (e as Error).message);
    }
  }

  // ---------- grouping ----------
  const s = search.trim().toLowerCase();
  const groups = new Map<string, { type: KeywordTargetType; target: string; items: SeoKeyword[] }>();
  for (const r of rows) {
    if (filter !== "all" && r.target_type !== filter) continue;
    if (s && !r.keyword.includes(s) && !labelFor(r.target_type, r.target).toLowerCase().includes(s))
      continue;
    const key = `${r.target_type}:${r.target}`;
    if (!groups.has(key)) groups.set(key, { type: r.target_type, target: r.target, items: [] });
    groups.get(key)!.items.push(r);
  }
  const groupList = [...groups.values()].sort((a, b) =>
    a.type === b.type
      ? labelFor(a.type, a.target).localeCompare(labelFor(b.type, b.target))
      : a.type === "page" ? -1 : 1,
  );

  const pagesCovered = new Set(rows.filter((r) => r.target_type === "page").map((r) => r.target)).size;
  const blogsCovered = new Set(rows.filter((r) => r.target_type === "blog").map((r) => r.target));
  const blogsMissing = blogs.filter((b) => b.published !== false && !blogsCovered.has(String(b.id)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">SEO Keywords</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Assign target keywords to site pages and blog posts. The primary keyword (★) is the main
          term that page should rank for.
        </p>
      </div>

      {notice && (
        <div
          className={`rounded-lg px-4 py-2 text-sm ${
            notice.kind === "ok"
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
              : "bg-red-500/10 text-red-700 dark:text-red-400"
          }`}
        >
          {notice.text}
        </div>
      )}

      {/* stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Total keywords", rows.length],
          ["Pages covered", pagesCovered],
          ["Posts covered", blogsCovered.size],
          ["Posts without keywords", blogsMissing.length],
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
            <div className="text-xs text-neutral-500">{label}</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">{loading ? "–" : value}</div>
          </div>
        ))}
      </div>

      {/* add form */}
      <Card>
        <CardHead
          title="Add keywords"
          desc="One or many at once — separate with commas or new lines. Duplicates are skipped."
        />
        <form onSubmit={add} className="space-y-4 p-5 sm:p-6">
          <div className="flex gap-2">
            {(["page", "blog"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`${btn} border ${
                  type === t
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-[#FAF9F6] dark:text-neutral-900"
                    : "border-neutral-300 dark:border-neutral-700"
                }`}
              >
                {t === "page" ? "Page" : "Blog post"}
              </button>
            ))}
          </div>

          {type === "page" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Page</span>
                <select className={field} value={pageSel} onChange={(e) => setPageSel(e.target.value)}>
                  {SEO_PAGES.map((p) => (
                    <option key={p.path} value={p.path}>
                      {p.label} ({p.path})
                    </option>
                  ))}
                  <option value={CUSTOM}>Other page… (type path)</option>
                </select>
              </label>
              {pageSel === CUSTOM && (
                <label className="block text-sm">
                  <span className="mb-1 block font-medium">Page path</span>
                  <input
                    className={field}
                    placeholder="/services/interior-design"
                    value={customPath}
                    onChange={(e) => setCustomPath(e.target.value)}
                  />
                </label>
              )}
            </div>
          ) : (
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Blog post</span>
              <select className={field} value={blogSel} onChange={(e) => setBlogSel(e.target.value)}>
                <option value="">— Select a post —</option>
                {blogs.map((b) => (
                  <option key={String(b.id)} value={String(b.id)}>
                    {b.title}
                    {b.published === false ? " (draft)" : ""}
                    {blogsCovered.has(String(b.id)) ? "" : "  • no keywords"}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="block text-sm">
            <span className="mb-1 block font-medium">Keywords</span>
            <textarea
              className={`${field} min-h-[96px]`}
              placeholder={"construction company in pune\nresidential builders pune, turnkey construction"}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </label>

          {pending.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {pending.map((k, i) => (
                <span key={k} className={`${pill} bg-neutral-100 dark:bg-neutral-800`}>
                  {primary && i === 0 ? "★ " : ""}
                  {k}
                </span>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Monthly searches (optional)</span>
              <input className={field} type="number" min={0} value={volume} onChange={(e) => setVolume(e.target.value)} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Difficulty 0–100 (optional)</span>
              <input
                className={field}
                type="number"
                min={0}
                max={100}
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              />
            </label>
            <label className="flex items-end gap-2 pb-2 text-sm">
              <input type="checkbox" checked={primary} onChange={(e) => setPrimary(e.target.checked)} />
              Make the first keyword primary
            </label>
          </div>

          {target && existingForTarget.length > 0 && (
            <p className="text-xs text-neutral-500">
              Already on this {type === "page" ? "page" : "post"}:{" "}
              {existingForTarget.map((r) => (r.is_primary ? `★ ${r.keyword}` : r.keyword)).join(", ")}
            </p>
          )}

          <button type="submit" className={btnPrimary} disabled={saving}>
            {saving ? "Saving…" : `Add ${pending.length || ""} keyword${pending.length === 1 ? "" : "s"}`}
          </button>
        </form>
      </Card>

      {/* list */}
      <Card>
        <CardHead
          title="All keywords"
          desc="Click ★ to set the primary keyword. Edit numbers and click away to save."
          action={
            <div className="flex gap-2">
              <select
                className={`${field} w-auto`}
                value={filter}
                onChange={(e) => setFilter(e.target.value as typeof filter)}
              >
                <option value="all">All</option>
                <option value="page">Pages</option>
                <option value="blog">Blog posts</option>
              </select>
              <input
                className={`${field} w-44`}
                placeholder="Search…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          }
        />
        <div className="space-y-5 p-5 sm:p-6">
          {loading && <p className="text-sm text-neutral-500">Loading…</p>}
          {!loading && groupList.length === 0 && (
            <p className="text-sm text-neutral-500">No keywords yet. Add some above.</p>
          )}

          {groupList.map((g) => {
            const url = urlFor(g.type, g.target);
            const blogTitle = g.type === "blog" ? blogById.get(g.target)?.title?.toLowerCase() ?? "" : "";
            return (
              <div key={`${g.type}:${g.target}`} className="rounded-xl border border-neutral-200 dark:border-neutral-800">
                <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
                  <span
                    className={`${pill} ${
                      g.type === "page"
                        ? "bg-sky-500/10 text-sky-700 dark:text-sky-400"
                        : "bg-violet-500/10 text-violet-700 dark:text-violet-400"
                    }`}
                  >
                    {g.type === "page" ? "Page" : "Blog"}
                  </span>
                  <span className="font-medium">{labelFor(g.type, g.target)}</span>
                  {g.type === "page" && <span className="text-xs text-neutral-500">{g.target}</span>}
                  <span className="text-xs text-neutral-500">· {g.items.length}</span>
                  {!g.items.some((i) => i.is_primary) && (
                    <span className={`${pill} bg-amber-500/10 text-amber-700 dark:text-amber-400`}>no primary</span>
                  )}
                  {url && (
                    <a href={url} target="_blank" rel="noreferrer" className="ml-auto text-xs underline">
                      View ↗
                    </a>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="text-left text-xs text-neutral-500">
                      <tr>
                        <th className="w-10 px-4 py-2"></th>
                        <th className="px-2 py-2">Keyword</th>
                        <th className="w-28 px-2 py-2">Searches/mo</th>
                        <th className="w-24 px-2 py-2">Difficulty</th>
                        {g.type === "blog" && <th className="w-24 px-2 py-2">In title</th>}
                        <th className="w-16 px-4 py-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.items.map((r) => (
                        <tr key={r.id} className="border-t border-neutral-100 dark:border-neutral-900">
                          <td className="px-4 py-1.5">
                            <button
                              type="button"
                              title={r.is_primary ? "Primary keyword" : "Set as primary"}
                              onClick={() => patch(r, { is_primary: !r.is_primary })}
                              className={r.is_primary ? "text-amber-500" : "text-neutral-300 hover:text-amber-400 dark:text-neutral-700"}
                            >
                              ★
                            </button>
                          </td>
                          <td className="px-2 py-1.5 font-medium">{r.keyword}</td>
                          <td className="px-2 py-1.5">
                            <input
                              key={`v-${r.id}-${r.search_volume}`}
                              type="number"
                              min={0}
                              defaultValue={r.search_volume ?? ""}
                              className={`${field} py-1`}
                              onBlur={(e) => {
                                const v = numOrNull(e.target.value);
                                if (v !== r.search_volume) patch(r, { search_volume: v });
                              }}
                            />
                          </td>
                          <td className="px-2 py-1.5">
                            <input
                              key={`d-${r.id}-${r.difficulty}`}
                              type="number"
                              min={0}
                              max={100}
                              defaultValue={r.difficulty ?? ""}
                              className={`${field} py-1`}
                              onBlur={(e) => {
                                const v = numOrNull(e.target.value);
                                if (v !== r.difficulty) patch(r, { difficulty: v });
                              }}
                            />
                          </td>
                          {g.type === "blog" && (
                            <td className="px-2 py-1.5">
                              {blogTitle.includes(r.keyword) ? (
                                <span className={`${pill} bg-emerald-500/10 text-emerald-700 dark:text-emerald-400`}>yes</span>
                              ) : (
                                <span className={`${pill} bg-neutral-100 text-neutral-500 dark:bg-neutral-800`}>no</span>
                              )}
                            </td>
                          )}
                          <td className="px-4 py-1.5 text-right">
                            <button
                              type="button"
                              onClick={() => remove(r)}
                              className="text-xs text-red-600 hover:underline dark:text-red-400"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
