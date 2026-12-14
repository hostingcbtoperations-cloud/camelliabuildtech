"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge, btn, Card, field, labelCls, Tabs } from "../ui";
import { api, Toast, useToast } from "../Toast";
import { IconArrowLeft, IconExternal, IconGlobe, IconRefresh, IconTrash } from "../icons";
import StructuredEditor, { humanize, sortEntries, type Json } from "./StructuredEditor";

type Obj = { [k: string]: Json };
export type ServiceRowClient = {
  id: string;
  slug: string;
  label: string;
  template: string;
  status: "published" | "draft" | "archived";
  source: string;
  data: Obj;
  updated_at: string;
  /** purane URLs (DB trigger bharta hai) — inse naye URL par 301 redirect hota hai */
  old_slugs?: string[] | null;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const statusTone = { published: "green", draft: "gray", archived: "amber" } as const;

/* CTA me "image" + "overlay" field hamesha dikhe (purane data me nahi the) —
   editor me form field ban jaate hain, admin se badal sakte ho */
const withCtaDefaults = (d: Obj): Obj => {
  const cta = d.cta;
  if (!cta || typeof cta !== "object" || Array.isArray(cta)) return d;
  return { ...d, cta: { image: "", overlay: 75, ...(cta as Obj) } };
};

export default function ServiceEditor({
  initial,
  hasCodeFile,
}: {
  initial: ServiceRowClient;
  hasCodeFile: boolean;
}) {
  const router = useRouter();
  // CTA defaults row aur data dono me — warna page khulte hi "Unsaved changes" dikhta
  const [row, setRow] = useState(() => ({ ...initial, data: withCtaDefaults(initial.data) }));
  const [label, setLabel] = useState(initial.label);
  const [slug, setSlug] = useState(initial.slug);
  const [status, setStatus] = useState(initial.status);
  const [data, setData] = useState<Obj>(() => withCtaDefaults(initial.data));
  const [tab, setTab] = useState<"form" | "json">("form");
  const [jsonText, setJsonText] = useState("");
  const [jsonErr, setJsonErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirm, setConfirm] = useState<null | "archive" | "delete" | "reset">(null);
  const [toast, showToast] = useToast();

  const dirty = useMemo(
    () =>
      label !== row.label ||
      slug !== row.slug ||
      status !== row.status ||
      JSON.stringify(data) !== JSON.stringify(row.data),
    [label, slug, status, data, row],
  );

  // warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  useEffect(() => {
    if (!confirm) return;
    const t = setTimeout(() => setConfirm(null), 4000);
    return () => clearTimeout(t);
  }, [confirm]);

  const save = useCallback(async () => {
    if (tab === "json" && jsonErr) return showToast(`JSON: ${jsonErr}`, "error");
    if (!slug) return showToast("URL khaali nahi ho sakta", "error");
    setSaving(true);
    try {
      // update hamesha ID se — slug se nahi
      const res = await api<{ data: ServiceRowClient }>(`/api/admin/services/${row.id}`, {
        method: "PATCH",
        body: JSON.stringify({ label, slug, status, data }),
      });
      const saved = { ...res.data, data: withCtaDefaults(res.data.data) };
      setRow(saved);
      setLabel(saved.label);
      setSlug(saved.slug);
      setStatus(saved.status);
      setData(saved.data);
      showToast(status === "published" ? "Saved — live on the website" : "Saved");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  }, [tab, jsonErr, row.id, label, slug, status, data, router, showToast]);

  // Ctrl/Cmd + S
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!saving && dirty) void save();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [save, saving, dirty]);

  const openJson = () => {
    setJsonText(JSON.stringify(data, null, 2));
    setJsonErr("");
    setTab("json");
  };
  const onJson = (t: string) => {
    setJsonText(t);
    try {
      const v: unknown = JSON.parse(t);
      if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error("Must be a JSON object { … }");
      setData(v as Obj);
      setJsonErr("");
    } catch (e) {
      setJsonErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const archive = async () => {
    if (confirm !== "archive") return setConfirm("archive");
    try {
      await api(`/api/admin/services/${row.id}`, { method: "DELETE" });
      setStatus("archived");
      setRow((r) => ({ ...r, status: "archived" }));
      showToast("Archived — hidden from the website");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", "error");
    }
    setConfirm(null);
  };

  const hardDelete = async () => {
    if (confirm !== "delete") return setConfirm("delete");
    try {
      await api(`/api/admin/services/${row.id}?hard=1`, { method: "DELETE" });
      router.replace("/admin/services");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", "error");
    }
  };

  const resetToCode = async () => {
    if (confirm !== "reset") return setConfirm("reset");
    try {
      await api("/api/admin/services/import", {
        method: "POST",
        body: JSON.stringify({ slugs: [row.slug], overwrite: true }),
      });
      showToast("Reset to the code file version");
      window.location.reload();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", "error");
    }
    setConfirm(null);
  };

  const sections = sortEntries(
    Object.entries(data).filter(([k, v]) => v !== null && typeof v === "object" && k !== "template"),
    [
      "seo",
      "hero",
      "intro",
      "banner",
      "stats",
      "showcase",
      "capabilities",
      "deliverables",
      "conversion",
      "modeling",
      "approach",
      "whatSets",
      "scope",
      "process",
      "why",
      "benefits",
      "dataFormats",
      "industries",
      "projects",
      "lod",
      "testimonials",
      "matters",
      "faq",
      "insights",
      "cta",
    ],
  );

  return (
    <>
      {/* ---------- header ---------- */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/admin/services" aria-label="Back" className={btn.icon}>
            <IconArrowLeft />
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-[24px] leading-tight font-bold tracking-[-0.04em] sm:text-[28px]">
                {label || "Service"}
              </h1>
              <Badge tone={statusTone[status]}>{status}</Badge>
              <Badge tone="violet">{row.template}</Badge>
            </div>
            <p className="truncate text-sm text-slate-500">
              /services/{slug}
              {dirty && <span className="ml-2 font-medium text-amber-600">• Unsaved changes</span>}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`/services/${row.slug}`} target="_blank" rel="noreferrer" className={btn.secondary}>
            <IconExternal width={16} height={16} /> View
          </a>
          <button type="button" onClick={save} disabled={saving || !dirty} className={btn.primary}>
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        {/* ---------- content ---------- */}
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs<"form" | "json">
              value={tab}
              onChange={(t) => (t === "json" ? openJson() : setTab("form"))}
              items={[
                { value: "form", label: "Content editor" },
                { value: "json", label: "JSON (advanced)" },
              ]}
            />
            <span className="text-xs text-slate-400">Tip: Ctrl + S saves</span>
          </div>

          {tab === "form" ? (
            <StructuredEditor value={data} onChange={setData} />
          ) : (
            <Card className="p-4">
              <textarea
                value={jsonText}
                onChange={(e) => onJson(e.target.value)}
                spellCheck={false}
                className={cn(
                  field,
                  "h-[70vh] resize-y py-3 font-mono text-[12.5px] leading-relaxed",
                  jsonErr && "border-red-400",
                )}
              />
              <p className={cn("mt-2 text-sm font-medium", jsonErr ? "text-red-600" : "text-emerald-600")}>
                {jsonErr ? `✖ ${jsonErr}` : "✔ Valid JSON — changes apply to the editor"}
              </p>
            </Card>
          )}
        </div>

        {/* ---------- sidebar ---------- */}
        <aside className="space-y-5 xl:sticky xl:top-0 xl:self-start">
          <Card className="space-y-4 p-5">
            <div>
              <label className={labelCls} htmlFor="label">
                Service name <span className="font-normal text-slate-400">(menu & breadcrumb)</span>
              </label>
              <input id="label" value={label} onChange={(e) => setLabel(e.target.value)} className={field} />
            </div>
            <div>
              <label className={labelCls} htmlFor="slug">
                URL
              </label>
              <div className="flex overflow-hidden rounded-xl border border-slate-200 focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
                <span className="flex items-center border-r border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-500">
                  /services/
                </span>
                <input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  className="h-10 min-w-0 flex-1 px-3 text-sm outline-none"
                />
              </div>
              {slug !== row.slug && (
                <p className="mt-1.5 text-xs text-amber-600">
                  Old URL /services/{row.slug} will 301-redirect to the new one.
                </p>
              )}
              {!!row.old_slugs?.length && (
                <p className="mt-1.5 text-xs text-slate-500">
                  Redirects from: {row.old_slugs.map((s) => `/services/${s}`).join(", ")}
                </p>
              )}
            </div>
            <div>
              <span className={labelCls}>Status</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(["published", "draft", "archived"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={cn(
                      "h-9 rounded-lg border text-xs font-semibold capitalize transition",
                      status === s
                        ? "border-accent bg-accent/8 text-accent"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">Draft & archived pages are hidden from the website (404).</p>
            </div>
          </Card>

          {tab === "form" && sections.length > 0 && (
            <Card className="hidden p-3 xl:block">
              <p className="px-2 pb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">Sections</p>
              <nav className="max-h-[40vh] space-y-0.5 overflow-y-auto">
                {sections.map(([k]) => (
                  <a
                    key={k}
                    href={`#sec-${k}`}
                    className="block truncate rounded-lg px-2 py-1.5 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                  >
                    {humanize(k)}
                  </a>
                ))}
              </nav>
            </Card>
          )}

          <Card className="space-y-2 p-5">
            <Link
              href={`/admin/seo/edit?path=${encodeURIComponent(`/services/${row.slug}`)}`}
              className={cn(btn.secondary, "w-full")}
            >
              <IconGlobe width={15} height={15} /> Edit SEO (meta, OG, schema)
            </Link>
            <Link href={`/admin/services/new?copy=${row.slug}`} className={cn(btn.secondary, "w-full")}>
              ⧉ Duplicate as new service
            </Link>
            {hasCodeFile && (
              <button
                type="button"
                onClick={resetToCode}
                className={cn(
                  btn.secondary,
                  "w-full",
                  confirm === "reset" && "border-amber-400 bg-amber-50 text-amber-800",
                )}
              >
                <IconRefresh width={15} height={15} />{" "}
                {confirm === "reset" ? "Click again — your edits will be lost" : "Reset to code file version"}
              </button>
            )}
            {status !== "archived" ? (
              <button
                type="button"
                onClick={archive}
                className={cn(
                  btn.secondary,
                  "w-full text-amber-700",
                  confirm === "archive" && "border-amber-400 bg-amber-50",
                )}
              >
                {confirm === "archive" ? "Click again to archive" : "Archive (hide from website)"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setStatus("published");
                }}
                className={cn(btn.secondary, "w-full text-emerald-700")}
              >
                Restore (set to published, then Save)
              </button>
            )}
            <button
              type="button"
              onClick={hardDelete}
              className={cn(
                "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition",
                confirm === "delete"
                  ? "border-red-600 bg-red-600 text-white"
                  : "border-red-200 text-red-600 hover:bg-red-50",
              )}
            >
              <IconTrash width={15} height={15} />{" "}
              {confirm === "delete" ? "Click again to delete forever" : "Delete permanently"}
            </button>
            {hasCodeFile && (
              <p className="text-[11px] leading-snug text-slate-400">
                Deleting permanently brings back the old .ts file version. Use Archive to hide the page.
              </p>
            )}
          </Card>
        </aside>
      </div>

      <Toast toast={toast} />
    </>
  );
}