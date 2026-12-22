"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import {
  Badge,
  btn,
  Card,
  CardHead,
  Empty,
  ErrorBox,
  field,
  SkeletonRows,
  Tabs,
} from "../ui";
import { api, Toast, useToast } from "../Toast";
import {
  IconAlert,
  IconChevronRight,
  IconClock,
  IconEdit,
  IconExternal,
  IconGauge,
  IconRefresh,
  IconSearch,
} from "../icons";


/* types mirror lib/seo-audit.ts (kept local so this client file has no server imports) */
type Issue = {
  level: "error" | "warning" | "info";
  code: string;
  message: string;
};
type Result = {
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
  issues: Issue[];
  checked_at: string;
};
type Summary = {
  pages: number;
  audited: number;
  score: number | null;
  errors: number;
  warnings: number;
  notices: number;
  avg_response_ms: number | null;
  last_checked: string | null;
  issue_types: { code: string; level: Issue["level"]; pages: number }[];
};
type Payload = {
  targets: { path: string; label: string }[];
  results: Result[];
  summary: Summary;
};

const FIX: Record<string, string> = {
  http_error:
    "The page does not load correctly. Check the URL or fix the page error.",
  slow: "Compress images (WebP), remove unused scripts, avoid large videos above the fold.",
  very_slow: "The page is very slow. Optimise images and heavy sections first.",
  heavy:
    "The HTML is very large. Move long content or inline data out of the page.",
  no_title: "Add a meta title in Pages SEO.",
  title_long: "Shorten the meta title to 60 characters or less.",
  title_short:
    "Make the title more descriptive (30–60 characters, main keyword first).",
  duplicate_title: "Give every page a unique title.",
  no_description: "Add a meta description in Pages SEO.",
  description_long: "Shorten the description to 160 characters or less.",
  description_short: "Write 120–160 characters with a clear call to action.",
  duplicate_description: "Make each page's description unique.",
  no_h1: "Add one main heading (<h1>) that describes the page.",
  multiple_h1: "Keep one <h1>; turn the others into <h2>.",
  missing_alt: "Add alt text in Pages SEO → Image alt text.",
  no_canonical:
    "Use buildMetadata() on this page — it adds the canonical automatically.",
  noindex:
    "Hidden from Google. Turn on “index” in Pages SEO if it should rank.",
  no_og: "Add an OG title and image so shared links look good.",
  no_schema: "Add JSON-LD schema in Pages SEO → Schema.",
  thin_content: "Add more useful text — 300+ words usually rank better.",
  no_viewport: "Add a viewport meta tag so the page works on mobile.",
  no_lang: 'Add lang="en" to the <html> tag in app/layout.tsx.',
};

const LABEL: Record<string, string> = {
  http_error: "Page not loading",
  slow: "Slow response",
  very_slow: "Very slow response",
  heavy: "Heavy HTML",
  no_title: "Missing title",
  title_long: "Title too long",
  title_short: "Title too short",
  duplicate_title: "Duplicate title",
  no_description: "Missing description",
  description_long: "Description too long",
  description_short: "Description too short",
  duplicate_description: "Duplicate description",
  no_h1: "Missing H1",
  multiple_h1: "Multiple H1",
  missing_alt: "Images without alt",
  no_canonical: "No canonical",
  noindex: "Noindex",
  no_og: "Missing Open Graph",
  no_schema: "No schema",
  thin_content: "Thin content",
  no_viewport: "No mobile viewport",
  no_lang: "No lang attribute",
};

/* -------------------------------------------------------------------------- */
/*  Categories (SEO Checker jaisa breakdown) — har issue code ek category me.  */
/*  Category score = kitne % audited pages me us category ka koi issue NAHI.   */
/* -------------------------------------------------------------------------- */
type CatKey = "meta" | "content" | "speed" | "social" | "access" | "tech";
const CATS: { key: CatKey; label: string; codes: string[] }[] = [
  {
    key: "meta",
    label: "Meta tags",
    codes: [
      "no_title",
      "title_long",
      "title_short",
      "duplicate_title",
      "no_description",
      "description_long",
      "description_short",
      "duplicate_description",
    ],
  },
  {
    key: "content",
    label: "Content",
    codes: ["no_h1", "multiple_h1", "thin_content"],
  },
  { key: "speed", label: "Speed", codes: ["slow", "very_slow", "heavy"] },
  { key: "social", label: "Social & Schema", codes: ["no_og", "no_schema"] },
  { key: "access", label: "Accessibility", codes: ["missing_alt", "no_lang"] },
  {
    key: "tech",
    label: "Technical",
    codes: ["http_error", "no_viewport", "no_canonical", "noindex"],
  },
];
const catOf = (code: string) => CATS.find((c) => c.codes.includes(code))?.key;

const scoreTone = (s: number | null) =>
  s === null
    ? "text-slate-400"
    : s >= 90
      ? "text-emerald-600"
      : s >= 70
        ? "text-amber-600"
        : "text-red-600";
const barTone = (s: number) =>
  s >= 90 ? "bg-emerald-500" : s >= 70 ? "bg-amber-500" : "bg-red-500";
const scoreBg = (s: number) =>
  s >= 90
    ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
    : s >= 70
      ? "bg-amber-50 text-amber-700 ring-amber-600/20"
      : "bg-red-50 text-red-700 ring-red-600/20";
const levelDot = {
  error: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-sky-500",
} as const;
const ago = (iso: string | null) => {
  if (!iso) return "never";
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} days ago`;
};
const secs = (ms: number | null) => (ms ? `${(ms / 1000).toFixed(2)}s` : "—");
const pct = (part: number, total: number) =>
  total ? Math.round((part / total) * 100) : 0;

function ScoreRing({ score }: { score: number | null }) {
  const s = score ?? 0;
  const color =
    score === null
      ? "#cbd5e1"
      : s >= 90
        ? "#10b981"
        : s >= 70
          ? "#f59e0b"
          : "#ef4444";
  return (
    <div
      className="relative grid size-32 shrink-0 place-items-center rounded-full sm:size-40"
      style={{
        background: `conic-gradient(${color} ${s * 3.6}deg, #e2e8f0 0deg)`,
      }}
    >
      <div className="grid size-[100px] place-items-center rounded-full bg-[#FAF9F6] text-center sm:size-[124px]">
        <div>
          <p
            className={cn(
              "text-[34px] leading-none font-bold tracking-[-0.04em] sm:text-[40px]",
              scoreTone(score),
            )}
          >
            {score ?? "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">SEO score</p>
        </div>
      </div>
    </div>
  );
}

/** label · value · progress bar (SEO Checker ke URLS / PAGES / ASSETS jaisa) */
function StatRow({
  label,
  value,
  bar,
  tone = "bg-accent",
}: {
  label: string;
  value: ReactNode;
  bar?: number;
  tone?: string;
}) {
  return (
    <div className="py-2.5">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="min-w-0 truncate font-medium text-slate-700">
          {label}
        </span>
        <span className="shrink-0 font-semibold tabular-nums text-slate-900">
          {value}
        </span>
      </div>
      {bar !== undefined && (
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              tone,
            )}
            style={{ width: `${Math.min(100, bar)}%` }}
          />
        </div>
      )}
    </div>
  );
}

function StatGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-xs font-bold tracking-[0.08em] text-slate-400 uppercase">
        {title}
      </p>
      <div className="divide-y divide-slate-100">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Export: fields chuno + CSV ya PDF                                         */
/*  PDF = print-ready report naye tab me khulta hai → "Save as PDF"            */
/*  (koi extra library nahi chahiye)                                          */
/* -------------------------------------------------------------------------- */
type Ctx = { labels: Map<string, string> };
type ExportField = {
  key: string;
  label: string;
  get: (r: Result, c: Ctx) => string | number;
  on?: boolean;
};

const yesNo = (b: boolean) => (b ? "Yes" : "No");
const EXPORT_FIELDS: ExportField[] = [
  {
    key: "page",
    label: "Page name",
    get: (r, c) => c.labels.get(r.path) ?? r.path,
    on: true,
  },
  { key: "path", label: "Path", get: (r) => r.path, on: true },
  { key: "url", label: "Full URL", get: (r) => r.url },
  { key: "score", label: "Score", get: (r) => r.score, on: true },
  {
    key: "status",
    label: "Status code",
    get: (r) => r.status_code ?? "—",
    on: true,
  },
  {
    key: "response",
    label: "Response (s)",
    get: (r) => (r.response_ms ? (r.response_ms / 1000).toFixed(2) : "—"),
    on: true,
  },
  { key: "html", label: "HTML size (KB)", get: (r) => r.html_kb ?? "—" },
  { key: "title", label: "Meta title", get: (r) => r.title ?? "" },
  { key: "title_len", label: "Title length", get: (r) => r.title_len },
  {
    key: "description",
    label: "Meta description",
    get: (r) => r.description ?? "",
  },
  {
    key: "description_len",
    label: "Description length",
    get: (r) => r.description_len,
  },
  { key: "h1", label: "H1 text", get: (r) => r.h1 ?? "" },
  { key: "h1_count", label: "H1 count", get: (r) => r.h1_count },
  { key: "words", label: "Word count", get: (r) => r.word_count },
  { key: "images", label: "Images", get: (r) => r.images_total },
  {
    key: "images_no_alt",
    label: "Images without alt",
    get: (r) => r.images_no_alt,
  },
  { key: "internal", label: "Internal links", get: (r) => r.internal_links },
  { key: "external", label: "External links", get: (r) => r.external_links },
  { key: "canonical", label: "Canonical URL", get: (r) => r.canonical ?? "" },
  { key: "noindex", label: "Noindex", get: (r) => yesNo(r.noindex) },
  { key: "og", label: "Open Graph", get: (r) => yesNo(r.has_og) },
  { key: "schema", label: "Schema", get: (r) => yesNo(r.has_schema) },
  {
    key: "viewport",
    label: "Mobile viewport",
    get: (r) => yesNo(r.has_viewport),
  },
  {
    key: "errors",
    label: "Errors",
    get: (r) => r.issues.filter((i) => i.level === "error").length,
    on: true,
  },
  {
    key: "warnings",
    label: "Warnings",
    get: (r) => r.issues.filter((i) => i.level === "warning").length,
    on: true,
  },
  {
    key: "issues",
    label: "Issues list",
    get: (r) => r.issues.map((i) => LABEL[i.code] ?? i.code).join("; "),
    on: true,
  },
  {
    key: "fixes",
    label: "How to fix",
    get: (r) =>
      [...new Set(r.issues.map((i) => FIX[i.code]).filter(Boolean))].join(" "),
  },
  {
    key: "checked",
    label: "Checked at",
    get: (r) => new Date(r.checked_at).toLocaleString(),
  },
];
const DEFAULT_FIELDS = EXPORT_FIELDS.filter((f) => f.on).map((f) => f.key);

const fileDate = () => new Date().toISOString().slice(0, 10);
const escHtml = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ]!,
  );

function exportCsv(results: Result[], fields: ExportField[], ctx: Ctx) {
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    fields.map((f) => esc(f.label)),
    ...results.map((r) => fields.map((f) => esc(f.get(r, ctx)))),
  ];
  // ﻿ = BOM -> Excel me Hindi/special characters sahi dikhte hain
  const blob = new Blob(["﻿" + lines.map((l) => l.join(",")).join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `seo-audit-${fileDate()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** PDF: naye tab me print-ready report; browser ka "Save as PDF" se download. false = popup block hua */
function exportPdf(
  results: Result[],
  fields: ExportField[],
  ctx: Ctx,
  summary: Summary,
): boolean {
  const w = window.open("", "_blank");
  if (!w) return false;
  const wide = fields.length > 7; // zyada columns -> landscape
  const cells = (r: Result) =>
    fields
      .map((f) => {
        const v = f.get(r, ctx);
        const cls =
          f.key === "score"
            ? ` class="score ${Number(v) >= 90 ? "good" : Number(v) >= 70 ? "mid" : "bad"}"`
            : "";
        return `<td${cls}>${escHtml(v)}</td>`;
      })
      .join("");
  w.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>SEO Audit — ${fileDate()}</title>
<style>
  @page { size: A4 ${wide ? "landscape" : "portrait"}; margin: 12mm; }
  * { box-sizing: border-box; }
  body { font: 11px/1.45 -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #0f172a; margin: 0; padding: 24px; }
  h1 { font-size: 22px; margin: 0 0 4px; letter-spacing: -0.02em; }
  .muted { color: #64748b; }
  .kpis { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 18px; }
  .kpi { border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; min-width: 110px; }
  .kpi b { display: block; font-size: 18px; }
  table { width: 100%; border-collapse: collapse; table-layout: auto; }
  th, td { border: 1px solid #e2e8f0; padding: 5px 6px; text-align: left; vertical-align: top; word-break: break-word; }
  th { background: #f1f5f9; font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em; }
  tr { break-inside: avoid; }
  thead { display: table-header-group; }
  .score { font-weight: 700; text-align: center; }
  .good { color: #059669; } .mid { color: #d97706; } .bad { color: #dc2626; }
  .bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
  button { font: inherit; padding: 8px 14px; border: 0; border-radius: 8px; background: #0f172a; color: #fff; cursor: pointer; }
  @media print { .bar button { display: none; } body { padding: 0; } }
</style></head><body>
  <div class="bar">
    <div><h1>SEO Audit Report</h1><div class="muted">${escHtml(new Date().toLocaleString())} · ${results.length} page(s)</div></div>
    <button onclick="window.print()">Save as PDF</button>
  </div>
  <div class="kpis">
    <div class="kpi"><b>${summary.score ?? "—"}</b><span class="muted">SEO score</span></div>
    <div class="kpi"><b>${summary.errors}</b><span class="muted">Errors</span></div>
    <div class="kpi"><b>${summary.warnings}</b><span class="muted">Warnings</span></div>
    <div class="kpi"><b>${summary.notices}</b><span class="muted">Notices</span></div>
    <div class="kpi"><b>${summary.audited}/${summary.pages}</b><span class="muted">Pages checked</span></div>
  </div>
  <table>
    <thead><tr>${fields.map((f) => `<th>${escHtml(f.label)}</th>`).join("")}</tr></thead>
    <tbody>${results.map((r) => `<tr>${cells(r)}</tr>`).join("")}</tbody>
  </table>
  <script>window.addEventListener("load", function () { setTimeout(function () { window.print(); }, 300); });</script>
</body></html>`);
  w.document.close();
  return true;
}

/** Export popup: fields select + format (CSV / PDF) + kaunse pages */
function ExportDialog({
  open,
  onClose,
  allCount,
  filteredCount,
  onExport,
}: {
  open: boolean;
  onClose: () => void;
  allCount: number;
  filteredCount: number;
  onExport: (o: {
    fields: string[];
    format: "csv" | "pdf";
    scope: "all" | "filtered";
  }) => void;
}) {
  const [fields, setFields] = useState<string[]>(DEFAULT_FIELDS);
  const [format, setFormat] = useState<"csv" | "pdf">("csv");
  const [scope, setScope] = useState<"all" | "filtered">("all");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const toggle = (k: string) =>
    setFields((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k]));
  const radio = (on: boolean) =>
    cn(
      "flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm ring-1 transition",
      on
        ? "bg-accent/6 font-semibold ring-accent"
        : "ring-slate-200 hover:ring-slate-300",
    );

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-slate-900/40 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-[#FAF9F6] shadow-xl sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-4 py-4 sm:px-6">
          <div>
            <h2
              id="export-title"
              className="text-lg font-bold tracking-[-0.03em]"
            >
              Export audit
            </h2>
            <p className="text-xs text-slate-500">
              Choose the fields and format you want.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-6">
          {/* format */}
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.08em] text-slate-400 uppercase">
              Format
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className={radio(format === "csv")}>
                <input
                  type="radio"
                  name="fmt"
                  className="accent-current"
                  checked={format === "csv"}
                  onChange={() => setFormat("csv")}
                />
                CSV{" "}
                <span className="hidden text-xs font-normal text-slate-400 min-[420px]:inline">
                  (Excel / Sheets)
                </span>
              </label>
              <label className={radio(format === "pdf")}>
                <input
                  type="radio"
                  name="fmt"
                  className="accent-current"
                  checked={format === "pdf"}
                  onChange={() => setFormat("pdf")}
                />
                PDF{" "}
                <span className="hidden text-xs font-normal text-slate-400 min-[420px]:inline">
                  (report)
                </span>
              </label>
            </div>
          </div>

          {/* scope */}
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.08em] text-slate-400 uppercase">
              Pages
            </p>
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              <label className={radio(scope === "all")}>
                <input
                  type="radio"
                  name="scope"
                  checked={scope === "all"}
                  onChange={() => setScope("all")}
                />
                All pages{" "}
                <span className="text-xs font-normal text-slate-400">
                  ({allCount})
                </span>
              </label>
              <label className={radio(scope === "filtered")}>
                <input
                  type="radio"
                  name="scope"
                  checked={scope === "filtered"}
                  onChange={() => setScope("filtered")}
                />
                Current filter{" "}
                <span className="text-xs font-normal text-slate-400">
                  ({filteredCount})
                </span>
              </label>
            </div>
          </div>

          {/* fields */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold tracking-[0.08em] text-slate-400 uppercase">
                Fields{" "}
                <span className="normal-case tracking-normal">
                  ({fields.length} selected)
                </span>
              </p>
              <div className="flex gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setFields(EXPORT_FIELDS.map((f) => f.key))}
                  className="text-accent hover:underline"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={() => setFields(DEFAULT_FIELDS)}
                  className="text-slate-500 hover:underline"
                >
                  Default
                </button>
                <button
                  type="button"
                  onClick={() => setFields([])}
                  className="text-slate-500 hover:underline"
                >
                  None
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2 sm:grid-cols-3">
              {EXPORT_FIELDS.map((f) => (
                <label
                  key={f.key}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={fields.includes(f.key)}
                    onChange={() => toggle(f.key)}
                    className="size-4 shrink-0"
                  />
                  <span className="min-w-0 truncate">{f.label}</span>
                </label>
              ))}
            </div>
            {format === "pdf" && fields.length > 10 && (
              <p className="mt-2 text-xs text-amber-600">
                Tip: PDF me 10 se zyada fields hone pe table bahut tight ho
                jayega.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 px-4 py-3 sm:flex-row sm:justify-end sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className={cn(btn.secondary, "justify-center")}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={
              !fields.length ||
              (scope === "filtered" ? !filteredCount : !allCount)
            }
            onClick={() => onExport({ fields, format, scope })}
            className={cn(btn.primary, "justify-center")}
          >
            Export {format.toUpperCase()}
          </button>
        </div>
      </div>
    </div>
  );
}

type Filter = "all" | "errors" | "warnings" | "good";

export default function SeoAudit() {
  const [data, setData] = useState<Payload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [running, setRunning] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [issueFilter, setIssueFilter] = useState<string | null>(null);
  const [catFilter, setCatFilter] = useState<CatKey | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [toast, showToast] = useToast();

  const load = useCallback(async () => {
    setError("");
    try {
      setData(await api<Payload>("/api/admin/seo-audit"));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load audit");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  /** audit pages in batches of 4 so it never times out */
  const run = async (paths: string[]) => {
    if (!paths.length) return;
    setRunning({ done: 0, total: paths.length });
    let failed = 0;
    for (let i = 0; i < paths.length; i += 4) {
      try {
        await api("/api/admin/seo-audit", {
          method: "POST",
          body: JSON.stringify({ paths: paths.slice(i, i + 4) }),
        });
      } catch {
        failed++;
      }
      setRunning({ done: Math.min(i + 4, paths.length), total: paths.length });
    }
    setRunning(null);
    await load();
    showToast(
      failed
        ? `Audit finished with ${failed} failed batch(es)`
        : `Audit complete — ${paths.length} page(s) checked`,
      failed ? "error" : "ok",
    );
  };

  const labels = useMemo(
    () => new Map(data?.targets.map((t) => [t.path, t.label]) ?? []),
    [data],
  );

  /* ---------- category scores (Meta / Content / Speed / Social / Accessibility / Technical) ---------- */
  const catScores = useMemo(() => {
    const R = data?.results ?? [];
    return CATS.map((c) => {
      const affected = R.filter((r) =>
        r.issues.some((i) => c.codes.includes(i.code)),
      ).length;
      const issues = R.reduce(
        (n, r) => n + r.issues.filter((i) => c.codes.includes(i.code)).length,
        0,
      );
      return {
        ...c,
        affected,
        issues,
        score: R.length ? pct(R.length - affected, R.length) : null,
      };
    });
  }, [data]);

  /* ---------- site stats (Pages / Links & assets / Status codes / On-page) ---------- */
  const stats = useMemo(() => {
    const R = data?.results ?? [];
    const n = R.length;
    const sum = (f: (r: Result) => number) => R.reduce((t, r) => t + f(r), 0);
    const status = (lo: number, hi: number) =>
      R.filter(
        (r) =>
          r.status_code !== null && r.status_code >= lo && r.status_code < hi,
      ).length;
    const images = sum((r) => r.images_total);
    const internal = sum((r) => r.internal_links);
    const external = sum((r) => r.external_links);
    const links = internal + external;
    const sized = R.filter((r) => r.html_kb !== null);
    return {
      n,
      indexable: R.filter(
        (r) => !r.noindex && r.status_code !== null && r.status_code < 300,
      ).length,
      noindex: R.filter((r) => r.noindex).length,
      noCanonical: R.filter((r) => !r.canonical).length,
      internal,
      external,
      links,
      images,
      imagesNoAlt: sum((r) => r.images_no_alt),
      s2xx: status(200, 300),
      s3xx: status(300, 400),
      s4xx: status(400, 500),
      s5xx: status(500, 600),
      failed: R.filter((r) => r.status_code === null).length,
      avgWords: n ? Math.round(sum((r) => r.word_count) / n) : 0,
      thin: R.filter((r) => r.word_count < 300).length,
      avgKb: sized.length
        ? Math.round(
            sized.reduce((t, r) => t + (r.html_kb ?? 0), 0) / sized.length,
          )
        : 0,
      withSchema: R.filter((r) => r.has_schema).length,
      withOg: R.filter((r) => r.has_og).length,
      withViewport: R.filter((r) => r.has_viewport).length,
      titleOk: R.filter((r) => r.title_len >= 30 && r.title_len <= 60).length,
      descOk: R.filter(
        (r) => r.description_len >= 120 && r.description_len <= 160,
      ).length,
      oneH1: R.filter((r) => r.h1_count === 1).length,
    };
  }, [data]);

  const rows = useMemo(() => {
    if (!data) return [];
    const s = q.trim().toLowerCase();
    const catCodes = catFilter
      ? (CATS.find((c) => c.key === catFilter)?.codes ?? [])
      : null;
    return [...data.results]
      .filter((r) => {
        const errs = r.issues.some((i) => i.level === "error");
        const warns = r.issues.some((i) => i.level === "warning");
        if (filter === "errors" && !errs) return false;
        if (filter === "warnings" && !warns) return false;
        if (filter === "good" && r.score < 90) return false;
        if (issueFilter && !r.issues.some((i) => i.code === issueFilter))
          return false;
        if (catCodes && !r.issues.some((i) => catCodes.includes(i.code)))
          return false;
        return (
          !s ||
          r.path.toLowerCase().includes(s) ||
          (labels.get(r.path) ?? "").toLowerCase().includes(s)
        );
      })
      .sort((a, b) => a.score - b.score);
  }, [data, filter, issueFilter, catFilter, q, labels]);

  const notAudited = data
    ? data.targets.filter((t) => !data.results.some((r) => r.path === t.path))
    : [];
  const s = data?.summary;
  const anyFilter = !!(issueFilter || catFilter);
  const clearFilters = () => {
    setIssueFilter(null);
    setCatFilter(null);
  };

  const doExport = ({
    fields,
    format,
    scope,
  }: {
    fields: string[];
    format: "csv" | "pdf";
    scope: "all" | "filtered";
  }) => {
    if (!data || !s) return;
    // field order wahi jo list me hai (click order nahi)
    const chosen = EXPORT_FIELDS.filter((f) => fields.includes(f.key));
    const list =
      scope === "filtered"
        ? rows
        : [...data.results].sort((x, y) => x.score - y.score);
    const ctx = { labels };
    if (format === "csv") {
      exportCsv(list, chosen, ctx);
      showToast(`CSV downloaded — ${list.length} page(s)`, "ok");
    } else if (!exportPdf(list, chosen, ctx, s)) {
      showToast(
        "Popup blocked — allow popups for this site to export PDF",
        "error",
      );
      return;
    }
    setExportOpen(false);
  };

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">
      {/* ---------- header ---------- */}
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[24px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">
            SEO Audit
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-[15px]">
            Checks every page for on-page SEO problems and tells you how to fix
            them. Last run {ago(s?.last_checked ?? null)}.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
          {data && data.results.length > 0 && (
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className={cn(btn.secondary, "justify-center")}
            >
              Export
            </button>
          )}
          {notAudited.length > 0 && !running && (
            <button
              type="button"
              onClick={() => run(notAudited.map((t) => t.path))}
              className={cn(btn.secondary, "justify-center")}
            >
              Audit {notAudited.length} new page
              {notAudited.length > 1 ? "s" : ""}
            </button>
          )}
          <button
            type="button"
            disabled={!!running || !data}
            onClick={() => data && run(data.targets.map((t) => t.path))}
            className={cn(
              btn.primary,
              "justify-center min-[420px]:col-span-2 sm:col-span-1",
            )}
          >
            <IconRefresh
              width={16}
              height={16}
              className={cn(running && "animate-spin")}
            />
            {running
              ? `Checking ${running.done}/${running.total}…`
              : "Run full audit"}
          </button>
        </div>
      </div>

      {running && (
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${(running.done / running.total) * 100}%` }}
          />
        </div>
      )}

      {error && (
        <Card>
          <ErrorBox message={error} onRetry={load} />
        </Card>
      )}

      {loading ? (
        <Card>
          <SkeletonRows rows={6} />
        </Card>
      ) : data && s ? (
        <>
          {/* ---------- overview: score + counts ---------- */}
          <div className="grid gap-4 sm:gap-6 xl:grid-cols-[minmax(340px,2fr)_minmax(0,3fr)]">
            {/* ring + counts: chhoti/medium screen pe side-by-side, xl pe (column patla) ring upar */}
            <Card className="flex flex-col items-center gap-5 p-4 sm:flex-row sm:p-6 xl:flex-col">
              <ScoreRing score={s.score} />
              <div className="grid w-full grid-cols-2 gap-2 sm:gap-3">
                {[
                  {
                    label: "Errors",
                    value: s.errors,
                    tone: "text-red-600",
                    dot: "bg-red-500",
                  },
                  {
                    label: "Warnings",
                    value: s.warnings,
                    tone: "text-amber-600",
                    dot: "bg-amber-500",
                  },
                  {
                    label: "Notices",
                    value: s.notices,
                    tone: "text-sky-600",
                    dot: "bg-sky-500",
                  },
                  {
                    label: "Pages checked",
                    value: `${s.audited}/${s.pages}`,
                    tone: "text-slate-900",
                    dot: "bg-slate-400",
                  },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="min-w-0 rounded-xl bg-slate-50 px-3 py-2.5 sm:px-4 sm:py-3"
                  >
                    {/* value kabhi box se bahar na jaye: size jagah ke hisaab se + break */}
                    <p
                      className={cn(
                        "text-[clamp(18px,4.5vw,24px)] leading-tight font-bold break-all tabular-nums xl:text-[clamp(18px,1.4vw,24px)]",
                        k.tone,
                      )}
                    >
                      {k.value}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs leading-snug text-slate-500">
                      <span
                        className={cn("size-1.5 shrink-0 rounded-full", k.dot)}
                      />{" "}
                      {k.label}
                    </p>
                  </div>
                ))}
                <div className="col-span-2 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-600 sm:px-4 sm:py-3">
                  <IconClock
                    width={15}
                    height={15}
                    className="shrink-0 text-slate-400"
                  />
                  Avg. server response:{" "}
                  <b className="tabular-nums">{secs(s.avg_response_ms)}</b>
                </div>
              </div>
            </Card>

            {/* ---------- category scores ---------- */}
            <Card className="p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold tracking-[-0.02em]">
                    Score by category
                  </p>
                  <p className="text-xs text-slate-500">
                    % of checked pages with no issue in that area. Click to
                    filter pages.
                  </p>
                </div>
                {anyFilter && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    Clear filter
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                {catScores.map((c) => {
                  const on = catFilter === c.key;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      disabled={!c.issues}
                      onClick={() => {
                        setIssueFilter(null);
                        setCatFilter(on ? null : c.key);
                      }}
                      className={cn(
                        "min-w-0 rounded-xl px-3 py-3 text-left ring-1 transition sm:px-4",
                        on
                          ? "bg-accent/6 ring-accent"
                          : "bg-slate-50 ring-transparent hover:ring-slate-200",
                        !c.issues && "cursor-default",
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-xs font-semibold text-slate-600 sm:text-sm">
                          {c.label}
                        </span>
                        <span
                          className={cn(
                            "shrink-0 text-lg font-bold tabular-nums sm:text-xl",
                            scoreTone(c.score),
                          )}
                        >
                          {c.score === null ? "—" : `${c.score}%`}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            c.score === null
                              ? "bg-slate-300"
                              : barTone(c.score),
                          )}
                          style={{ width: `${c.score ?? 0}%` }}
                        />
                      </div>
                      <p className="mt-1.5 truncate text-[11px] text-slate-500">
                        {c.issues
                          ? `${c.issues} issue${c.issues > 1 ? "s" : ""} · ${c.affected} page${c.affected > 1 ? "s" : ""}`
                          : "All good"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* ---------- site stats ---------- */}
          {stats.n > 0 && (
            <Card className="p-4 sm:p-6">
              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
                <StatGroup title="Pages">
                  <StatRow
                    label="Pages checked"
                    value={stats.n}
                    bar={100}
                    tone="bg-slate-400"
                  />
                  <StatRow
                    label="Indexable pages"
                    value={stats.indexable}
                    bar={pct(stats.indexable, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="Noindex pages"
                    value={stats.noindex}
                    bar={pct(stats.noindex, stats.n)}
                    tone="bg-violet-500"
                  />
                  <StatRow
                    label="Missing canonical"
                    value={stats.noCanonical}
                    bar={pct(stats.noCanonical, stats.n)}
                    tone="bg-amber-500"
                  />
                </StatGroup>

                <StatGroup title="Status codes">
                  <StatRow
                    label="2xx — Success"
                    value={stats.s2xx}
                    bar={pct(stats.s2xx, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="3xx — Redirect"
                    value={stats.s3xx}
                    bar={pct(stats.s3xx, stats.n)}
                    tone="bg-amber-500"
                  />
                  <StatRow
                    label="4xx — Client error"
                    value={stats.s4xx}
                    bar={pct(stats.s4xx, stats.n)}
                    tone="bg-red-500"
                  />
                  <StatRow
                    label="5xx / failed"
                    value={stats.s5xx + stats.failed}
                    bar={pct(stats.s5xx + stats.failed, stats.n)}
                    tone="bg-red-600"
                  />
                </StatGroup>

                <StatGroup title="Links & assets">
                  <StatRow
                    label="Internal links"
                    value={stats.internal}
                    bar={pct(stats.internal, stats.links)}
                  />
                  <StatRow
                    label="External links"
                    value={stats.external}
                    bar={pct(stats.external, stats.links)}
                    tone="bg-sky-500"
                  />
                  <StatRow
                    label="Images"
                    value={stats.images}
                    bar={100}
                    tone="bg-slate-400"
                  />
                  <StatRow
                    label="Images without alt"
                    value={stats.imagesNoAlt}
                    bar={pct(stats.imagesNoAlt, stats.images)}
                    tone="bg-red-500"
                  />
                </StatGroup>

                <StatGroup title="On-page">
                  <StatRow
                    label="Title 30–60 chars"
                    value={`${stats.titleOk}/${stats.n}`}
                    bar={pct(stats.titleOk, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="Description 120–160"
                    value={`${stats.descOk}/${stats.n}`}
                    bar={pct(stats.descOk, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="Exactly one H1"
                    value={`${stats.oneH1}/${stats.n}`}
                    bar={pct(stats.oneH1, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="Has schema"
                    value={`${stats.withSchema}/${stats.n}`}
                    bar={pct(stats.withSchema, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="Has Open Graph"
                    value={`${stats.withOg}/${stats.n}`}
                    bar={pct(stats.withOg, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow
                    label="Mobile viewport"
                    value={`${stats.withViewport}/${stats.n}`}
                    bar={pct(stats.withViewport, stats.n)}
                    tone="bg-emerald-500"
                  />
                  <StatRow label="Avg. words / page" value={stats.avgWords} />
                  <StatRow
                    label="Thin pages (< 300 words)"
                    value={stats.thin}
                    bar={pct(stats.thin, stats.n)}
                    tone="bg-amber-500"
                  />
                  <StatRow
                    label="Avg. HTML size"
                    value={stats.avgKb ? `${stats.avgKb} KB` : "—"}
                  />
                </StatGroup>
              </div>
            </Card>
          )}

          {/* ---------- top issues ---------- */}
          <Card>
            <CardHead
              title="Top issues across the site"
              desc="Click an issue to see the affected pages"
              action={
                anyFilter && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    Clear filter
                  </button>
                )
              }
            />
            {s.issue_types.length === 0 ? (
              <Empty
                icon={<IconGauge />}
                title={s.audited ? "No issues found 🎉" : "No audit yet"}
                desc={
                  s.audited
                    ? "Every checked page passes."
                    : "Click “Run full audit” to check all pages."
                }
              />
            ) : (
              <ul className="divide-y divide-slate-100">
                {s.issue_types.slice(0, 10).map((t) => {
                  const cat = CATS.find((c) => c.key === catOf(t.code));
                  return (
                    <li key={t.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setCatFilter(null);
                          setIssueFilter(
                            issueFilter === t.code ? null : t.code,
                          );
                        }}
                        className={cn(
                          "flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-slate-50 sm:items-center sm:px-6",
                          issueFilter === t.code && "bg-accent/6",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-1.5 size-2 shrink-0 rounded-full sm:mt-0",
                            levelDot[t.level],
                          )}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="text-sm font-semibold">
                              {LABEL[t.code] ?? t.code}
                            </span>
                            {cat && (
                              <span className="text-[11px] text-slate-400">
                                {cat.label}
                              </span>
                            )}
                          </span>
                          <span className="block text-xs text-slate-500 sm:truncate">
                            {FIX[t.code]}
                          </span>
                        </span>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums">
                          {t.pages} page{t.pages > 1 ? "s" : ""}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          {/* ---------- pages ---------- */}
          <Card>
            <div className="flex flex-col gap-3 border-b border-slate-100 p-3 sm:p-4 xl:flex-row xl:items-center">
              {/* tabs: chhoti screen pe side-scroll, tootte nahi */}
              <div className="-mx-1 min-w-0 overflow-x-auto px-1 pb-1 xl:pb-0">
                <Tabs<Filter>
                  value={filter}
                  onChange={setFilter}
                  items={[
                    { value: "all", label: "All", count: data.results.length },
                    {
                      value: "errors",
                      label: "Errors",
                      count: data.results.filter((r) =>
                        r.issues.some((i) => i.level === "error"),
                      ).length,
                    },
                    {
                      value: "warnings",
                      label: "Warnings",
                      count: data.results.filter((r) =>
                        r.issues.some((i) => i.level === "warning"),
                      ).length,
                    },
                    {
                      value: "good",
                      label: "Score 90+",
                      count: data.results.filter((r) => r.score >= 90).length,
                    },
                  ]}
                />
              </div>
              <label className="relative w-full xl:ml-auto xl:max-w-xs">
                <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search page…"
                  className={`${field} w-full pl-10`}
                />
              </label>
            </div>

            {/* active filter chip */}
            {anyFilter && (
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-xs text-slate-500 sm:px-5">
                Showing pages with:
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent">
                  {issueFilter
                    ? (LABEL[issueFilter] ?? issueFilter)
                    : CATS.find((c) => c.key === catFilter)?.label}
                </span>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-semibold text-slate-600 hover:text-accent"
                >
                  ✕ Clear
                </button>
              </div>
            )}

            {rows.length === 0 ? (
              <Empty
                icon={<IconGauge />}
                title={
                  data.results.length
                    ? "No pages match"
                    : "No pages audited yet"
                }
                desc={
                  data.results.length
                    ? "Try another filter."
                    : "Click “Run full audit”."
                }
              />
            ) : (
              <ul className="divide-y divide-slate-100">
                {rows.map((r) => {
                  const isOpen = open === r.path;
                  const errs = r.issues.filter(
                    (i) => i.level === "error",
                  ).length;
                  const warns = r.issues.filter(
                    (i) => i.level === "warning",
                  ).length;
                  const badges = (
                    <>
                      {errs > 0 && (
                        <Badge tone="amber">
                          {errs} error{errs > 1 ? "s" : ""}
                        </Badge>
                      )}
                      {warns > 0 && (
                        <Badge tone="gray">
                          {warns} warning{warns > 1 ? "s" : ""}
                        </Badge>
                      )}
                      {r.noindex && <Badge tone="violet">noindex</Badge>}
                    </>
                  );
                  return (
                    <li key={r.path}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpen(isOpen ? null : r.path)}
                        className="flex w-full items-center gap-3 px-3 py-3 text-left transition hover:bg-slate-50/70 sm:gap-4 sm:px-5 sm:py-3.5"
                      >
                        <span
                          className={cn(
                            "grid size-10 shrink-0 place-items-center rounded-xl text-sm font-bold ring-1 ring-inset sm:size-11",
                            scoreBg(r.score),
                          )}
                        >
                          {r.score}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">
                            {labels.get(r.path) ?? r.path}
                          </span>
                          <span className="block truncate text-xs text-slate-400">
                            {r.path}
                          </span>
                          {/* mobile: badges naam ke neeche */}
                          {(errs > 0 || warns > 0 || r.noindex) && (
                            <span className="mt-1.5 flex flex-wrap gap-1.5 sm:hidden">
                              {badges}
                            </span>
                          )}
                        </span>
                        <span className="hidden shrink-0 items-center gap-2 sm:flex">
                          {badges}
                        </span>
                        <span className="hidden w-16 shrink-0 text-right text-xs text-slate-400 tabular-nums md:block">
                          {secs(r.response_ms)}
                        </span>
                        <IconChevronRight
                          className={cn(
                            "shrink-0 text-slate-300 transition-transform",
                            isOpen && "rotate-90",
                          )}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 bg-slate-50/60 px-3 py-4 sm:px-6 sm:py-5">
                          {/* facts */}
                          <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4 xl:grid-cols-8">
                            {[
                              ["Status", r.status_code ?? "—"],
                              ["Response", secs(r.response_ms)],
                              [
                                "HTML size",
                                r.html_kb ? `${r.html_kb} KB` : "—",
                              ],
                              ["Words", r.word_count],
                              ["H1", r.h1_count],
                              [
                                "Images",
                                `${r.images_total - r.images_no_alt}/${r.images_total} with alt`,
                              ],
                              [
                                "Links",
                                `${r.internal_links} in · ${r.external_links} out`,
                              ],
                              ["Schema", r.has_schema ? "Yes" : "No"],
                              ["Title", `${r.title_len} chars`],
                              ["Description", `${r.description_len} chars`],
                              ["Open Graph", r.has_og ? "Yes" : "No"],
                              ["Viewport", r.has_viewport ? "Yes" : "No"],
                              ["Canonical", r.canonical ? "Yes" : "No"],
                              ["Indexing", r.noindex ? "noindex" : "index"],
                            ].map(([k, v]) => (
                              <div
                                key={String(k)}
                                className="min-w-0 rounded-lg bg-[#FAF9F6] px-3 py-2 ring-1 ring-slate-200/70"
                              >
                                <p className="truncate text-slate-400">{k}</p>
                                <p className="mt-0.5 truncate font-semibold text-slate-800">
                                  {String(v)}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* google preview */}
                          <div className="mt-4 rounded-xl bg-[#FAF9F6] p-3 ring-1 ring-slate-200/70 sm:p-4">
                            <p className="text-xs break-all text-slate-500">
                              {r.url}
                            </p>
                            <p className="mt-1 line-clamp-2 text-base text-[#1a0dab] sm:truncate sm:text-lg">
                              {r.title || "— no title —"}
                            </p>
                            <p className="line-clamp-2 text-sm text-slate-600">
                              {r.description || "— no description —"}
                            </p>
                            {r.h1 && (
                              <p className="mt-2 truncate text-xs text-slate-400">
                                H1: {r.h1}
                              </p>
                            )}
                          </div>

                          {/* issues */}
                          {r.issues.length === 0 ? (
                            <p className="mt-4 text-sm font-medium text-emerald-600">
                              ✔ No issues on this page.
                            </p>
                          ) : (
                            <ul className="mt-4 space-y-2">
                              {r.issues.map((i, idx) => (
                                <li
                                  key={idx}
                                  className="flex gap-3 rounded-xl bg-[#FAF9F6] p-3 ring-1 ring-slate-200/70"
                                >
                                  <span
                                    className={cn(
                                      "mt-1.5 size-2 shrink-0 rounded-full",
                                      levelDot[i.level],
                                    )}
                                  />
                                  <div className="min-w-0">
                                    <p className="text-sm font-semibold break-words">
                                      {i.message}
                                    </p>
                                    <p className="mt-0.5 text-xs text-slate-500">
                                      {FIX[i.code]}
                                    </p>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* actions: mobile pe poori width, desktop pe ek line */}
                          <div className="mt-4 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 sm:flex sm:flex-wrap sm:items-center">
                            <Link
                              href={`/admin/seo/edit?path=${encodeURIComponent(r.path)}`}
                              className={cn(btn.primary, "h-9 justify-center")}
                            >
                              <IconEdit width={15} height={15} /> Fix in Pages
                              SEO
                            </Link>
                            <button
                              type="button"
                              disabled={!!running}
                              onClick={() => run([r.path])}
                              className={cn(
                                btn.secondary,
                                "h-9 justify-center",
                              )}
                            >
                              <IconRefresh width={15} height={15} /> Re-check
                            </button>
                            <a
                              href={r.path}
                              target="_blank"
                              rel="noreferrer"
                              className={cn(
                                btn.secondary,
                                "h-9 justify-center",
                              )}
                            >
                              <IconExternal width={15} height={15} /> Open page
                            </a>
                            <span className="text-center text-xs text-slate-400 min-[420px]:col-span-3 sm:ml-auto sm:text-right">
                              Checked {ago(r.checked_at)}
                            </span>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <p className="flex items-start justify-center gap-1.5 px-2 text-center text-xs text-slate-400 sm:items-center">
            <IconAlert
              width={13}
              height={13}
              className="mt-0.5 shrink-0 sm:mt-0"
            />{" "}
            Checks on-page SEO from your page HTML. For Google rankings &amp;
            clicks, connect Google Search Console.
          </p>
        </>
      ) : null}

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        allCount={data?.results.length ?? 0}
        filteredCount={rows.length}
        onExport={doExport}
      />

      <Toast toast={toast} />
    </div>
  );
}
