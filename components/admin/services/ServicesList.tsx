"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lib/admin/format";
import { Badge, btn, Card, Empty, ErrorBox, field, SkeletonRows, Tabs } from "../ui";
import { api, Toast, useToast } from "../Toast";
import { IconChevronRight, IconFile, IconPlus, IconRefresh, IconSearch } from "../icons";

type Row = {
  id: string;
  slug: string;
  label: string;
  template: string;
  status: "published" | "draft" | "archived";
  source: string;
  updated_at: string;
};
type NotImported = { slug: string; label: string; hasContent: boolean };
type Filter = "all" | "published" | "draft" | "archived";

const statusTone = { published: "green", draft: "gray", archived: "amber" } as const;

export default function ServicesList() {
  const [rows, setRows] = useState<Row[]>([]);
  const [pending, setPending] = useState<NotImported[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [importing, setImporting] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [template, setTemplate] = useState("");
  const [q, setQ] = useState("");
  const [toast, showToast] = useToast();

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await api<{ data: Row[]; notImported: NotImported[] }>("/api/admin/services");
      setRows(res.data);
      setPending(res.notImported);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load services");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const importAll = async () => {
    setImporting(true);
    try {
      const r = await api<{ imported: number; skipped: number; noContent: string[] }>("/api/admin/services/import", {
        method: "POST",
        body: "{}",
      });
      showToast(`Imported ${r.imported} service${r.imported === 1 ? "" : "s"} from code files`);
      await load();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Import failed", "error");
    } finally {
      setImporting(false);
    }
  };

  const templates = useMemo(() => [...new Set(rows.map((r) => r.template))].sort(), [rows]);
  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (filter === "all" ? r.status !== "archived" : r.status === filter) &&
        (!template || r.template === template) &&
        (!s || r.label.toLowerCase().includes(s) || r.slug.includes(s)),
    );
  }, [rows, filter, template, q]);

  const importable = pending.filter((p) => p.hasContent).length;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">Services</h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-[15px]">
            Edit every service page, add new ones, or hide old ones.
          </p>
        </div>
        <Link href="/admin/services/new" className={btn.primary}>
          <IconPlus width={16} height={16} /> New service
        </Link>
      </div>

      {/* one-time import banner */}
      {!loading && importable > 0 && (
        <Card className="mb-6 overflow-hidden">
          <div className="flex flex-col gap-4 bg-gradient-to-r from-accent/8 to-transparent p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">
                {importable} service page{importable > 1 ? "s are" : " is"} still only in code files
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Import them once to make them editable here. Your website keeps working exactly the same.
              </p>
            </div>
            <button type="button" onClick={importAll} disabled={importing} className={cn(btn.primary, "shrink-0")}>
              <IconRefresh width={16} height={16} className={cn(importing && "animate-spin")} />
              {importing ? "Importing…" : `Import ${importable} from code files`}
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
              { value: "all", label: "Active", count: rows.filter((r) => r.status !== "archived").length },
              { value: "published", label: "Published", count: rows.filter((r) => r.status === "published").length },
              { value: "draft", label: "Drafts", count: rows.filter((r) => r.status === "draft").length },
              { value: "archived", label: "Archived", count: rows.filter((r) => r.status === "archived").length },
            ]}
          />
          <div className="flex flex-1 flex-col gap-3 sm:flex-row xl:justify-end">
            <label className="relative min-w-0 flex-1 xl:max-w-xs">
              <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search services…"
                className={`${field} pl-10`}
              />
            </label>
            <select value={template} onChange={(e) => setTemplate(e.target.value)} className={`${field} sm:w-44`}>
              <option value="">All templates</option>
              {templates.map((t) => (
                <option key={t} value={t}>
                  {t}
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
          <Empty
            icon={<IconFile />}
            title={rows.length ? "No services found" : "No services in the database yet"}
            desc={
              rows.length
                ? "Try a different filter."
                : "Click “Import from code files” above to bring in your existing pages."
            }
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {visible.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/admin/services/${r.id}`}
                  className="group flex items-center gap-4 px-4 py-3.5 transition hover:bg-slate-50/70 sm:px-5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 text-sm font-bold text-white">
                    {r.label.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{r.label}</span>
                    <span className="block truncate text-xs text-slate-400">/services/{r.slug}</span>
                  </span>
                  <span className="hidden items-center gap-2 sm:flex">
                    <Badge tone="violet">{r.template}</Badge>
                    <Badge tone={statusTone[r.status]}>{r.status}</Badge>
                  </span>
                  <span className="hidden w-32 text-right text-xs text-slate-400 lg:block">
                    {formatDateTime(r.updated_at)}
                  </span>
                  <IconChevronRight className="shrink-0 text-slate-300 transition group-hover:text-slate-500" />
                </Link>
              </li>
            ))}
          </ul>
        )}

        {!loading && pending.length > 0 && (
          <details className="border-t border-slate-100 px-5 py-3 text-sm">
            <summary className="cursor-pointer text-slate-500">
              {pending.length} menu link{pending.length > 1 ? "s" : ""} not in the database
              {pending.length - importable > 0 &&
                ` (${pending.length - importable} have no content yet — they show a “coming soon” page)`}
            </summary>
            <ul className="mt-3 grid gap-1 text-xs text-slate-500 sm:grid-cols-2">
              {pending.map((p) => (
                <li key={p.slug} className="truncate">
                  {p.hasContent ? "📄" : "⚪"} {p.label} — /services/{p.slug}
                </li>
              ))}
            </ul>
          </details>
        )}
      </Card>
      <Toast toast={toast} />
    </>
  );
}
