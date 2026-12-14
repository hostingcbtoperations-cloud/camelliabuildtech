"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { PageSeo } from "@/lib/seo-shared";
import { Badge, btn, Card, Empty, ErrorBox, field, SkeletonRows, Tabs } from "../ui";
import { api, Toast, useToast } from "../Toast";
import { IconAlert, IconChevronRight, IconGlobe, IconPlus, IconSearch, IconX } from "../icons";

type Row = Pick<
  PageSeo,
  | "path"
  | "label"
  | "group_name"
  | "title"
  | "description"
  | "default_title"
  | "default_description"
  | "canonical"
  | "robots_index"
  | "robots_follow"
  | "og_image"
  | "schema_json"
  | "in_sitemap"
  | "updated_at"
>;
type Filter = "all" | "edited" | "issues" | "noindex";

/* length checks Google cares about */
export const TITLE_MAX = 60;
export const DESC_MIN = 70;
export const DESC_MAX = 160;

const issuesOf = (r: Row, missingAlts: number) => {
  const t = r.title || r.default_title || "";
  const d = r.description || r.default_description || "";
  const list: string[] = [];
  if (!t) list.push("No title");
  else if (t.length > TITLE_MAX) list.push("Title too long");
  if (!d) list.push("No description");
  else if (d.length > DESC_MAX) list.push("Description too long");
  else if (d.length < DESC_MIN) list.push("Description short");
  if (missingAlts) list.push(`${missingAlts} images without alt`);
  return list;
};

export default function SeoList() {
  const [rows, setRows] = useState<Row[]>([]);
  const [missingAlts, setMissingAlts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [group, setGroup] = useState("");
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [newPath, setNewPath] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [toast, showToast] = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api<{ data: Row[]; missingAlts: Record<string, number> }>("/api/admin/seo");
      setRows(res.data);
      setMissingAlts(res.missingAlts);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load pages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const groups = useMemo(() => [...new Set(rows.map((r) => r.group_name))].sort(), [rows]);
  const isEdited = (r: Row) =>
    !!(r.title || r.description || r.canonical || r.schema_json || r.og_image || !r.robots_index || !r.robots_follow);

  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (group && r.group_name !== group) return false;
      if (filter === "edited" && !isEdited(r)) return false;
      if (filter === "noindex" && r.robots_index) return false;
      if (filter === "issues" && issuesOf(r, missingAlts[r.path] ?? 0).length === 0) return false;
      if (!s) return true;
      return [r.path, r.label, r.title, r.default_title].some((v) => v?.toLowerCase().includes(s));
    });
  }, [rows, group, filter, q, missingAlts]);

  const addPage = async () => {
    try {
      await api("/api/admin/seo", { method: "POST", body: JSON.stringify({ path: newPath, label: newLabel }) });
      setAdding(false);
      setNewPath("");
      setNewLabel("");
      showToast("Page added");
      void load();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Could not add page", "error");
    }
  };

  const editHref = (path: string) => `/admin/seo/edit?path=${encodeURIComponent(path)}`;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">Pages SEO</h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-[15px]">
            Meta tags, robots, Open Graph, schema and image alt text for every page.
          </p>
        </div>
        <button type="button" onClick={() => setAdding((a) => !a)} className={btn.secondary}>
          {adding ? <IconX width={16} height={16} /> : <IconPlus width={16} height={16} />}
          {adding ? "Cancel" : "Add page"}
        </button>
      </div>

      {adding && (
        <Card className="mb-6 p-5">
          <p className="mb-3 text-sm text-slate-600">
            Service pages are added automatically. Use this for other pages (e.g. <code>/about</code>).
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={newPath}
              onChange={(e) => setNewPath(e.target.value)}
              placeholder="/about"
              className={field}
            />
            <input
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Page name (e.g. About us)"
              className={field}
            />
            <button type="button" onClick={addPage} className={cn(btn.primary, "shrink-0")}>
              Add
            </button>
          </div>
        </Card>
      )}

      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center">
          <Tabs<Filter>
            value={filter}
            onChange={setFilter}
            items={[
              { value: "all", label: "All", count: rows.length },
              { value: "edited", label: "Edited", count: rows.filter(isEdited).length },
              {
                value: "issues",
                label: "Needs work",
                count: rows.filter((r) => issuesOf(r, missingAlts[r.path] ?? 0).length).length,
              },
              { value: "noindex", label: "Noindex", count: rows.filter((r) => !r.robots_index).length },
            ]}
          />
          <div className="flex flex-1 flex-col gap-3 sm:flex-row xl:justify-end">
            <label className="relative min-w-0 flex-1 xl:max-w-xs">
              <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search page, URL, title…"
                className={`${field} pl-10`}
              />
            </label>
            <select value={group} onChange={(e) => setGroup(e.target.value)} className={`${field} sm:w-44`}>
              <option value="">All sections</option>
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <SkeletonRows rows={8} />
        ) : error ? (
          <ErrorBox message={error} onRetry={load} />
        ) : visible.length === 0 ? (
          rows.length === 0 ? (
            <Empty
              icon={<IconGlobe />}
              title="No pages yet"
              desc="Run “npx tsx scripts/seed-seo.ts” once to add all service pages, or open any page on the site."
            />
          ) : (
            <Empty icon={<IconGlobe />} title="No pages found" desc="Try a different filter or search term." />
          )
        ) : (
          <ul className="divide-y divide-slate-100">
            {visible.map((r) => {
              const title = r.title || r.default_title || "";
              const desc = r.description || r.default_description || "";
              const issues = issuesOf(r, missingAlts[r.path] ?? 0);
              return (
                <li key={r.path}>
                  <Link
                    href={editHref(r.path)}
                    className="group flex items-center gap-4 px-4 py-4 transition hover:bg-slate-50/70 sm:px-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-semibold text-slate-900">{r.label || r.path}</p>
                        {isEdited(r) && <Badge tone="blue">Edited</Badge>}
                        {!r.robots_index && <Badge tone="amber">noindex</Badge>}
                        {!r.robots_follow && <Badge tone="amber">nofollow</Badge>}
                        {!r.in_sitemap && <Badge tone="gray">Not in sitemap</Badge>}
                        {!!r.schema_json && <Badge tone="violet">Schema</Badge>}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{r.path}</p>
                      <p className="mt-2 truncate text-sm text-[#1a0dab]">{title || "— no title —"}</p>
                      <p className="line-clamp-1 text-sm text-slate-500">{desc || "— no description —"}</p>
                      {issues.length > 0 && (
                        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-medium text-amber-700">
                          <IconAlert width={14} height={14} /> {issues.join(" · ")}
                        </p>
                      )}
                    </div>
                    <div className="hidden shrink-0 text-right text-xs text-slate-400 sm:block">
                      <p className={cn(title.length > TITLE_MAX && "text-red-600")}>
                        Title {title.length}/{TITLE_MAX}
                      </p>
                      <p className={cn((desc.length > DESC_MAX || desc.length < DESC_MIN) && "text-amber-600")}>
                        Desc {desc.length}/{DESC_MAX}
                      </p>
                    </div>
                    <IconChevronRight className="shrink-0 text-slate-300 transition group-hover:text-slate-500" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {!loading && !error && (
          <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
            Showing {visible.length} of {rows.length} pages
          </div>
        )}
      </Card>
      <Toast toast={toast} />
    </>
  );
}
