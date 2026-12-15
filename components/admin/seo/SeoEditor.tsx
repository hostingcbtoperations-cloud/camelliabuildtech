"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import type { ImageAlt, PageSeo } from "@/lib/seo-shared";
import { SCHEMA_TEMPLATES } from "@/lib/seo-schema";
import { Badge, btn, Card, CardHead, field, labelCls, Tabs } from "../ui";
import { api, Toast, useToast } from "../Toast";
import {
  IconArrowLeft,
  IconChevronRight,
  IconExternal,
  IconImage,
} from "../icons";
import { DESC_MAX, DESC_MIN, TITLE_MAX } from "./SeoList";

type Tab = "general" | "social" | "schema" | "images" | "sitemap";
const FREQS = [
  "always",
  "hourly",
  "daily",
  "weekly",
  "monthly",
  "yearly",
  "never",
] as const;

/* character counter: green / amber / red */
function Counter({
  n,
  min = 0,
  max,
}: {
  n: number;
  min?: number;
  max: number;
}) {
  const tone =
    n === 0
      ? "text-slate-400"
      : n > max
        ? "text-red-600"
        : n < min
          ? "text-amber-600"
          : "text-emerald-600";
  return (
    <span className={cn("text-xs font-medium tabular-nums", tone)}>
      {n} / {max}
    </span>
  );
}

function Toggle({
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
        on
          ? "border-slate-200 hover:bg-slate-50"
          : "border-amber-300 bg-amber-50/60",
      )}
    >
      <span>
        <span className="block text-sm font-semibold text-slate-800">
          {label}
        </span>
        <span className="block text-xs text-slate-500">{desc}</span>
      </span>
      <span
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          on ? "bg-accent" : "bg-slate-300",
        )}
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

function Field({
  label,
  hint,
  right,
  children,
}: {
  label: string;
  hint?: ReactNode;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className={cn(labelCls, "mb-0")}>{label}</span>
        {right}
      </div>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

const pretty = (v: unknown) => (v ? JSON.stringify(v, null, 2) : "");

/* ---------- keyword helpers ---------- */
const MAX_KEYWORDS = 30;
const MAX_KEYWORD_LEN = 120;
/** "  Best  Builder IN Pune " -> "best builder in pune" */
const normKw = (s: string) =>
  s.normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();
/** "a, b\nc" -> ["a","b","c"] */
const splitKw = (s: string) =>
  s
    .split(/[,\n;]+/)
    .map(normKw)
    .filter((k) => k && k.length <= MAX_KEYWORD_LEN);
const kwSnapshot = (list: string[], primary: string | null) =>
  JSON.stringify({ k: list, p: primary });

/* Collapsible card with an arrow */
function Collapsible({
  title,
  desc,
  open,
  onToggle,
  badge,
  children,
}: {
  title: string;
  desc?: ReactNode;
  open: boolean;
  onToggle: () => void;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-5 py-4 text-left sm:px-6"
      >
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition-transform duration-200",
            open && "rotate-90",
          )}
        >
          <IconChevronRight width={15} height={15} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
            {title} {badge}
          </span>
          {desc && (
            <span className="block truncate text-xs text-slate-500">
              {desc}
            </span>
          )}
        </span>
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-100 p-5 sm:p-6">{children}</div>
        </div>
      </div>
    </Card>
  );
}

/* Tag input: Enter / comma / Tab creates a tag, Backspace removes last */
function KeywordTags({
  tags,
  primary,
  onAdd,
  onRemove,
  onPrimary,
  disabled,
}: {
  tags: string[];
  primary: string | null;
  onAdd: (raw: string) => void;
  onRemove: (k: string) => void;
  onPrimary: (k: string) => void;
  disabled?: boolean;
}) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const full = tags.length >= MAX_KEYWORDS;

  const commit = () => {
    if (!draft.trim()) return false;
    onAdd(draft);
    setDraft("");
    return true;
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit();
    } else if (e.key === "Tab" && draft.trim()) {
      e.preventDefault(); // only steal Tab when there is something to add
      commit();
    } else if (e.key === "Backspace" && !draft) {
      const last = tags.at(-1);
      if (last) onRemove(last);
    }
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (/[,\n;]/.test(text)) {
      e.preventDefault();
      onAdd(text);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={cn(
        field,
        "flex h-auto min-h-11 cursor-text flex-wrap items-center gap-1.5 py-1.5",
        disabled && "opacity-60",
      )}
    >
      {tags.map((k) => {
        const isPrimary = k === primary;
        return (
          <span
            key={k}
            className={cn(
              "inline-flex max-w-full items-center gap-1 rounded-full py-0.5 pr-1.5 pl-1 text-xs font-semibold ring-1",
              isPrimary
                ? "bg-accent/10 text-accent ring-accent/30"
                : "bg-slate-100 text-slate-700 ring-slate-200",
            )}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrimary(k);
              }}
              title={isPrimary ? "Primary keyword" : "Make primary"}
              className={cn(
                "grid size-5 place-items-center rounded-full text-[13px] leading-none transition",
                isPrimary
                  ? "text-amber-500"
                  : "text-slate-300 hover:text-amber-500",
              )}
            >
              ★
            </button>
            <span className="truncate">{k}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(k);
              }}
              aria-label={`Remove ${k}`}
              className="grid size-4 place-items-center rounded-full text-slate-400 transition hover:bg-red-100 hover:text-red-600"
            >
              ✕
            </button>
          </span>
        );
      })}
      <input
        ref={inputRef}
        value={draft}
        disabled={disabled || full}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        onBlur={commit}
        placeholder={
          full
            ? `Max ${MAX_KEYWORDS} keywords`
            : tags.length
              ? "Add another…"
              : "Type a keyword and press Enter"
        }
        className="min-w-[180px] flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-slate-400"
      />
    </div>
  );
}

/* green ✓ / grey ✕ check row */
function Check({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li className="flex items-center gap-2 text-sm">
      <span
        className={cn(
          "grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold",
          ok ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400",
        )}
      >
        {ok ? "✓" : "✕"}
      </span>
      <span className={ok ? "text-slate-700" : "text-slate-500"}>{label}</span>
    </li>
  );
}

/* ---------- schema helpers ---------- */
type Block = Record<string, unknown>;
/** textarea ka JSON -> blocks ki list (ek object = 1 block, array = kai). Invalid JSON -> null */
const toBlocks = (txt: string): Block[] | null => {
  if (!txt.trim()) return [];
  try {
    const v: unknown = JSON.parse(txt);
    const list = Array.isArray(v) ? v : [v];
    return list.filter((x): x is Block => !!x && typeof x === "object");
  } catch {
    return null;
  }
};
/** blocks -> textarea text (1 block ho to plain object, warna array) */
const fromBlocks = (list: Block[]) =>
  list.length
    ? JSON.stringify(list.length === 1 ? list[0] : list, null, 2)
    : "";
/** block ka @type (string ya array) -> "Service" / "FAQPage" ... */
const typeOf = (b: Block) => {
  const t = b["@type"];
  return Array.isArray(t)
    ? t.join(", ")
    : typeof t === "string"
      ? t
      : "Unknown";
};

export default function SeoEditor({
  page,
  images: initialImages,
  prevPath,
  nextPath,
  siteUrl,
}: {
  page: PageSeo;
  images: ImageAlt[];
  prevPath: string | null;
  nextPath: string | null;
  siteUrl: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("general");
  const [toast, showToast] = useToast();
  const [saving, setSaving] = useState(false);

  /* ---------- form state (empty = use default) ---------- */
  const [title, setTitle] = useState(page.title ?? "");
  const [description, setDescription] = useState(page.description ?? "");
  const [canonical, setCanonical] = useState(page.canonical ?? "");
  const [index, setIndex] = useState(page.robots_index);
  const [follow, setFollow] = useState(page.robots_follow);
  const [ogTitle, setOgTitle] = useState(page.og_title ?? "");
  const [ogDescription, setOgDescription] = useState(page.og_description ?? "");
  const [ogImage, setOgImage] = useState(page.og_image ?? "");
  const [schema, setSchema] = useState(pretty(page.schema_json));
  const [inSitemap, setInSitemap] = useState(page.in_sitemap);
  const [priority, setPriority] = useState(
    Number(page.sitemap_priority ?? 0.7),
  );
  const [freq, setFreq] = useState(page.sitemap_changefreq ?? "monthly");
  const [alts, setAlts] = useState<Record<string, string>>(
    Object.fromEntries(initialImages.map((i) => [i.src, i.alt ?? ""])),
  );

  const initial = useMemo(
    () =>
      JSON.stringify({
        t: page.title ?? "",
        d: page.description ?? "",
        c: page.canonical ?? "",
        i: page.robots_index,
        f: page.robots_follow,
        ot: page.og_title ?? "",
        od: page.og_description ?? "",
        oi: page.og_image ?? "",
        s: pretty(page.schema_json),
        m: page.in_sitemap,
        p: Number(page.sitemap_priority ?? 0.7),
        q: page.sitemap_changefreq ?? "monthly",
        a: Object.fromEntries(initialImages.map((i) => [i.src, i.alt ?? ""])),
      }),
    [page, initialImages],
  );
  const current = JSON.stringify({
    t: title,
    d: description,
    c: canonical,
    i: index,
    f: follow,
    ot: ogTitle,
    od: ogDescription,
    oi: ogImage,
    s: schema,
    m: inSitemap,
    p: priority,
    q: freq,
    a: alts,
  });
  /* ---------- SEO keywords (stored in seo_keywords table) ---------- */
  const [kwOpen, setKwOpen] = useState(true);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [primaryKw, setPrimaryKw] = useState<string | null>(null);
  const [kwSaved, setKwSaved] = useState(kwSnapshot([], null));
  const [kwLoaded, setKwLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    setKwLoaded(false);
    (async () => {
      try {
        const res = (await api(
          `/api/admin/seo-keywords?type=page&target=${encodeURIComponent(page.path)}`,
          { method: "GET" },
        )) as unknown as {
          data?: { keyword: string; is_primary: boolean }[];
        };
        if (!alive) return;
        const rows = res?.data ?? [];
        const list = rows.map((r) => r.keyword);
        const p = rows.find((r) => r.is_primary)?.keyword ?? null;
        setKeywords(list);
        setPrimaryKw(p);
        setKwSaved(kwSnapshot(list, p));
      } catch {
        /* table missing or offline — editor still works */
      } finally {
        if (alive) setKwLoaded(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [page.path]);

  const addKeywords = (raw: string) => {
    const incoming = splitKw(raw);
    if (!incoming.length) return;
    const next = [...keywords];
    for (const k of incoming) {
      if (next.length >= MAX_KEYWORDS) break;
      if (!next.includes(k)) next.push(k);
    }
    setKeywords(next);
    // first keyword added becomes primary
    if (!primaryKw) setPrimaryKw(next[0] ?? null);
  };

  const removeKeyword = (k: string) => {
    const next = keywords.filter((x) => x !== k);
    setKeywords(next);
    if (primaryKw === k) setPrimaryKw(next[0] ?? null);
  };

  const kwDirty = kwLoaded && kwSnapshot(keywords, primaryKw) !== kwSaved;
  const dirty = current !== initial || kwDirty;

  /* effective values (what Google sees) */
  const effTitle = title || page.default_title || "";
  const effDesc = description || page.default_description || "";
  const url = `${siteUrl}${page.path}`;

  /* primary keyword checks */
  const kwChecks = useMemo(() => {
    if (!primaryKw) return null;
    const k = primaryKw.toLowerCase();
    const slugK = k.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const path = page.path.toLowerCase();
    const t = effTitle.toLowerCase();
    return {
      inTitle: t.includes(k),
      titleStart: t.indexOf(k) > -1 && t.indexOf(k) < 30,
      inDesc: effDesc.toLowerCase().includes(k),
      inUrl:
        !!slugK &&
        (path.includes(slugK) ||
          k.split(" ").filter((w) => w.length > 2).every((w) => path.includes(w))),
      inOg: (ogTitle || effTitle).toLowerCase().includes(k),
    };
  }, [primaryKw, effTitle, effDesc, ogTitle, page.path]);
  const kwScore = kwChecks ? Object.values(kwChecks).filter(Boolean).length : 0;

  const schemaError = useMemo(() => {
    if (!schema.trim()) return "";
    try {
      const v: unknown = JSON.parse(schema);
      return v && typeof v === "object"
        ? ""
        : "Schema must be a JSON object or array";
    } catch (e) {
      return e instanceof Error ? e.message : "Invalid JSON";
    }
  }, [schema]);

  const altsChanged =
    JSON.stringify(alts) !== JSON.stringify(JSON.parse(initial).a);

  /* ---------- save ---------- */
  const save = useCallback(
    async (goNext = false) => {
      if (schemaError) {
        setTab("schema");
        return showToast(`Schema: ${schemaError}`, "error");
      }
      setSaving(true);
      try {
        await api("/api/admin/seo", {
          method: "PATCH",
          body: JSON.stringify({
            path: page.path,
            // same as the default → store empty so future code changes still apply
            title: title === page.default_title ? "" : title,
            description:
              description === page.default_description ? "" : description,
            canonical,
            robots_index: index,
            robots_follow: follow,
            og_title: ogTitle,
            og_description: ogDescription,
            og_image: ogImage,
            schema_json: schema,
            in_sitemap: inSitemap,
            sitemap_priority: priority,
            sitemap_changefreq: freq,
          }),
        });
        if (altsChanged) {
          await api("/api/admin/seo/alts", {
            method: "PUT",
            body: JSON.stringify({
              path: page.path,
              alts: Object.entries(alts).map(([src, alt]) => ({ src, alt })),
            }),
          });
        }
        if (kwDirty) {
          await api("/api/admin/seo-keywords/sync", {
            method: "PUT",
            body: JSON.stringify({
              target_type: "page",
              target: page.path,
              keywords,
              primary: primaryKw,
            }),
          });
          setKwSaved(kwSnapshot(keywords, primaryKw));
        }
        showToast("Saved — live on the website");
        if (goNext && nextPath)
          router.push(`/admin/seo/edit?path=${encodeURIComponent(nextPath)}`);
        else router.refresh();
      } catch (e) {
        showToast(e instanceof Error ? e.message : "Save failed", "error");
      } finally {
        setSaving(false);
      }
    },
    [
      schemaError,
      page,
      title,
      description,
      canonical,
      index,
      follow,
      ogTitle,
      ogDescription,
      ogImage,
      schema,
      inSitemap,
      priority,
      freq,
      alts,
      altsChanged,
      kwDirty,
      keywords,
      primaryKw,
      nextPath,
      router,
      showToast,
    ],
  );

  // Ctrl/Cmd + S
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!saving) void save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save, saving]);

  /* Schema blocks jo abhi textarea me hain (chips + "already added" ke liye) */
  const blocks = useMemo(() => toBlocks(schema), [schema]);
  const addedTypes = useMemo(
    () => new Set((blocks ?? []).map(typeOf)),
    [blocks],
  );

  /**
   * Template insert:
   *  - same @type pehle se hai -> NAYA NAHI JUDTA, purana REPLACE hota hai (duplicate kabhi nahi)
   *  - JSON galat hai -> pehle user se confirm, phir sirf naya block
   */
  const insertTemplate = (name: keyof typeof SCHEMA_TEMPLATES) => {
    const base = { name: effTitle, description: effDesc, url, siteUrl };
    const block = SCHEMA_TEMPLATES[name](base) as Block;
    const type = typeOf(block);

    let list = blocks;
    if (list === null) {
      if (
        !window.confirm(
          "Current schema is not valid JSON. Replace it with this template?",
        )
      )
        return;
      list = [];
    }

    const at = list.findIndex((b) => typeOf(b) === type);
    if (at >= 0) {
      if (
        !window.confirm(
          `${type} schema is already added. Replace it with a fresh template?`,
        )
      )
        return;
      const next = [...list];
      next[at] = block;
      setSchema(fromBlocks(next));
      showToast(`${type} replaced`);
    } else {
      setSchema(fromBlocks([...list, block]));
      showToast(`${type} added`);
    }
  };

  /** ek block hatao (chip ka ✕) */
  const removeBlock = (i: number) => {
    if (!blocks) return;
    setSchema(fromBlocks(blocks.filter((_, j) => j !== i)));
  };

  const missingAlt = initialImages.filter(
    (i) => !(alts[i.src] || i.default_alt),
  ).length;

  return (
    <>
      {/* ---------- header ---------- */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/admin/seo" aria-label="Back" className={btn.icon}>
            <IconArrowLeft />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-[24px] leading-tight font-bold tracking-[-0.04em] sm:text-[28px]">
              {page.label || page.path}
            </h1>
            <p className="truncate text-sm text-slate-500">
              {page.path}
              {dirty && (
                <span className="ml-2 font-medium text-amber-600">
                  • Unsaved changes
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={page.path}
            target="_blank"
            rel="noreferrer"
            className={btn.secondary}
          >
            <IconExternal width={16} height={16} /> View
          </a>
          <button
            type="button"
            onClick={() => save(false)}
            disabled={saving}
            className={btn.secondary}
          >
            {saving ? "Saving…" : "Save"}
          </button>
          {nextPath && (
            <button
              type="button"
              onClick={() => save(true)}
              disabled={saving}
              className={btn.primary}
            >
              Save & next <IconChevronRight width={16} height={16} />
            </button>
          )}
        </div>
      </div>

      <div className="mb-5 overflow-x-auto">
        <Tabs<Tab>
          value={tab}
          onChange={setTab}
          items={[
            { value: "general", label: "Meta & robots" },
            { value: "social", label: "Open Graph" },
            { value: "schema", label: "Schema" },
            {
              value: "images",
              label: "Image alt text",
              count: initialImages.length,
            },
            { value: "sitemap", label: "Sitemap" },
          ]}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-6">
          {/* ================= 1 + 2: meta & robots ================= */}
          {tab === "general" && (
            <>

              <Card className="space-y-5 p-5 sm:p-6">
                <Field
                  label="Meta title"
                  right={
                    <Counter n={effTitle.length} min={30} max={TITLE_MAX} />
                  }
                  hint={
                    page.default_title && (
                      <>
                        Default from code: “{page.default_title}”. Leave empty
                        to use it.
                      </>
                    )
                  }
                >
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={page.default_title ?? "Page title"}
                    className={field}
                  />
                </Field>
                <Field
                  label="Meta description"
                  right={
                    <Counter n={effDesc.length} min={DESC_MIN} max={DESC_MAX} />
                  }
                  hint="Leave empty to use the default from code. 120–160 characters works best."
                >
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    placeholder={page.default_description ?? "Page description"}
                    className={cn(field, "h-auto resize-y py-2.5")}
                  />
                </Field>
                <Field
                  label="Canonical URL"
                  hint={
                    <>
                      Empty = this page’s own URL ({url}). Use a full URL or a
                      path.
                    </>
                  }
                >
                  <input
                    value={canonical}
                    onChange={(e) => setCanonical(e.target.value)}
                    placeholder={url}
                    className={field}
                  />
                </Field>
              </Card>

              <Collapsible
                title="SEO keywords"
                open={kwOpen}
                onToggle={() => setKwOpen((o) => !o)}
                badge={
                  <>
                    <span
                      className={cn(
                        "rounded-full px-2 text-[11px] leading-5 font-semibold",
                        keywords.length
                          ? "bg-accent/10 text-accent"
                          : "bg-slate-100 text-slate-500",
                      )}
                    >
                      {keywords.length}
                    </span>
                    {kwDirty && (
                      <span className="text-xs font-medium text-amber-600">
                        • unsaved
                      </span>
                    )}
                  </>
                }
                desc={
                  primaryKw
                    ? `Primary: ${primaryKw}`
                    : "Words this page should rank for on Google"
                }
              >
                <div className="space-y-4">
                  <KeywordTags
                    tags={keywords}
                    primary={primaryKw}
                    onAdd={addKeywords}
                    onRemove={removeKeyword}
                    onPrimary={setPrimaryKw}
                    disabled={!kwLoaded}
                  />
                  <p className="text-xs text-slate-500">
                    Press <kbd className="rounded border border-slate-200 px-1">Enter</kbd>,{" "}
                    <kbd className="rounded border border-slate-200 px-1">,</kbd> or{" "}
                    <kbd className="rounded border border-slate-200 px-1">Tab</kbd> to add.
                    Paste a comma list to add many. Click ★ to set the primary keyword.
                  </p>

                  {kwChecks && (
                    <div className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                          Primary keyword check
                        </span>
                        <span
                          className={cn(
                            "text-xs font-bold tabular-nums",
                            kwScore >= 4
                              ? "text-emerald-600"
                              : kwScore >= 2
                                ? "text-amber-600"
                                : "text-red-600",
                          )}
                        >
                          {kwScore} / 5
                        </span>
                      </div>
                      <ul className="grid gap-1.5 sm:grid-cols-2">
                        <Check ok={kwChecks.inTitle} label="In meta title" />
                        <Check ok={kwChecks.titleStart} label="Near start of title" />
                        <Check ok={kwChecks.inDesc} label="In meta description" />
                        <Check ok={kwChecks.inUrl} label="In page URL" />
                        <Check ok={kwChecks.inOg} label="In share (OG) title" />
                      </ul>
                    </div>
                  )}
                </div>
              </Collapsible>

              <Card>
                <CardHead
                  title="Search engine indexing"
                  desc="Robots meta tag for this page"
                />
                <div className="space-y-3 p-5 sm:p-6">
                  <Toggle
                    on={index}
                    onChange={setIndex}
                    label={
                      index
                        ? "index — show in Google"
                        : "noindex — hidden from Google"
                    }
                    desc="Turn off for thank-you pages, duplicates or pages under construction."
                  />
                  <Toggle
                    on={follow}
                    onChange={setFollow}
                    label={
                      follow
                        ? "follow — Google follows links"
                        : "nofollow — Google ignores links"
                    }
                    desc="Usually keep this on."
                  />
                  <p className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600">
                    {`<meta name="robots" content="${index ? "index" : "noindex"}, ${follow ? "follow" : "nofollow"}">`}
                  </p>
                </div>
              </Card>
            </>
          )}

          {/* ================= 3: Open Graph ================= */}
          {tab === "social" && (
            <Card className="space-y-5 p-5 sm:p-6">
              <p className="text-sm text-slate-500">
                Used when the page is shared on WhatsApp, LinkedIn, Facebook, X.
                Empty fields use the meta title, description and the page’s hero
                image.
              </p>
              <Field
                label="OG title"
                right={
                  <Counter
                    n={(ogTitle || effTitle).length}
                    max={TITLE_MAX + 10}
                  />
                }
              >
                <input
                  value={ogTitle}
                  onChange={(e) => setOgTitle(e.target.value)}
                  placeholder={effTitle}
                  className={field}
                />
              </Field>
              <Field
                label="OG description"
                right={
                  <Counter n={(ogDescription || effDesc).length} max={200} />
                }
              >
                <textarea
                  value={ogDescription}
                  onChange={(e) => setOgDescription(e.target.value)}
                  rows={3}
                  placeholder={effDesc}
                  className={cn(field, "h-auto resize-y py-2.5")}
                />
              </Field>
              <Field
                label="OG image URL"
                hint="Recommended 1200 × 630. Full URL or a path like /images/og.jpg"
              >
                <input
                  value={ogImage}
                  onChange={(e) => setOgImage(e.target.value)}
                  placeholder={page.default_og_image ?? "https://…"}
                  className={field}
                />
              </Field>
            </Card>
          )}

          {/* ================= 4: Schema ================= */}
          {tab === "schema" && (
            <Card>
              <CardHead
                title="JSON-LD schema"
                desc="Empty = automatic Service + Breadcrumb + FAQ schema from your page content"
                action={
                  schema && (
                    <button
                      type="button"
                      onClick={() =>
                        !schemaError &&
                        setSchema(JSON.stringify(JSON.parse(schema), null, 2))
                      }
                      className="text-sm font-semibold text-accent hover:underline"
                    >
                      Format
                    </button>
                  )
                }
              />
              <div className="space-y-3 p-5 sm:p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="self-center text-xs text-slate-500">
                    Insert template:
                  </span>
                  {(
                    Object.keys(
                      SCHEMA_TEMPLATES,
                    ) as (keyof typeof SCHEMA_TEMPLATES)[]
                  ).map((k) => {
                    // template ka @type nikal ke dekho ki pehle se add hai ya nahi
                    const t = typeOf(
                      SCHEMA_TEMPLATES[k]({
                        name: "",
                        description: "",
                        url,
                        siteUrl,
                      }) as Block,
                    );
                    const added = addedTypes.has(t);
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => insertTemplate(k)}
                        title={
                          added
                            ? `${t} already added — click to replace`
                            : `Add ${t}`
                        }
                        className={cn(
                          btn.secondary,
                          "h-8 px-3 text-xs",
                          added &&
                            "border-emerald-300 bg-emerald-50 text-emerald-700",
                        )}
                      >
                        {added ? "✓" : "+"} {k}
                      </button>
                    );
                  })}
                </div>

                {/* abhi kaunse blocks hain — har ek ko alag se hata sakte ho */}
                {blocks && blocks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-xs text-slate-500">
                      In this page ({blocks.length} block
                      {blocks.length > 1 ? "s" : ""}):
                    </span>
                    {blocks.map((b, i) => (
                      <span
                        key={`${typeOf(b)}-${i}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
                      >
                        {typeOf(b)}
                        <button
                          type="button"
                          onClick={() => removeBlock(i)}
                          aria-label={`Remove ${typeOf(b)}`}
                          className="text-slate-400 hover:text-red-600"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                    {/* same type 2 baar ho to warning */}
                    {addedTypes.size < blocks.length && (
                      <span className="w-full text-xs font-medium text-amber-600">
                        Same schema type is added more than once — remove the
                        extra one.
                      </span>
                    )}
                  </div>
                )}
                <textarea
                  value={schema}
                  onChange={(e) => setSchema(e.target.value)}
                  spellCheck={false}
                  rows={18}
                  placeholder={
                    '{\n  "@context": "https://schema.org",\n  "@type": "Service",\n  ...\n}'
                  }
                  className={cn(
                    field,
                    "h-auto resize-y py-3 font-mono text-[13px] leading-relaxed",
                    schemaError &&
                      "border-red-400 focus:border-red-500 focus:ring-red-500/15",
                  )}
                />
                {schemaError ? (
                  <p className="text-sm font-medium text-red-600">
                    ✖ {schemaError}
                  </p>
                ) : schema.trim() ? (
                  <p className="text-sm font-medium text-emerald-600">
                    ✔ Valid JSON — test it at
                    search.google.com/test/rich-results
                  </p>
                ) : null}
              </div>
            </Card>
          )}

          {/* ================= 7: image alt text ================= */}
          {tab === "images" && (
            <Card>
              <CardHead
                title="Image alt text"
                desc={
                  missingAlt
                    ? `${missingAlt} images still need alt text`
                    : "All images have alt text"
                }
              />
              {initialImages.length === 0 ? (
                <p className="p-6 text-sm text-slate-500">
                  No images registered yet. Run{" "}
                  <code>npx tsx scripts/seed-seo.ts</code> or open the page once
                  on the site.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {initialImages.map((img) => (
                    <li
                      key={img.src}
                      className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:px-6"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt=""
                        loading="lazy"
                        className="aspect-[16/10] w-full shrink-0 rounded-lg bg-slate-100 object-cover sm:w-36"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="mb-1.5 flex items-center gap-1.5 truncate text-xs text-slate-400">
                          <IconImage width={13} height={13} />{" "}
                          {img.field || img.src}
                        </p>
                        <input
                          value={alts[img.src] ?? ""}
                          onChange={(e) =>
                            setAlts((a) => ({
                              ...a,
                              [img.src]: e.target.value,
                            }))
                          }
                          placeholder={
                            img.default_alt ||
                            "Describe the image, e.g. 3D CAD model of a gearbox"
                          }
                          className={cn(
                            field,
                            !(alts[img.src] || img.default_alt) &&
                              "border-amber-300",
                          )}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          )}

          {/* ================= 6: sitemap (per page) ================= */}
          {tab === "sitemap" && (
            <Card className="space-y-5 p-5 sm:p-6">
              <Toggle
                on={inSitemap}
                onChange={setInSitemap}
                label={
                  inSitemap
                    ? "Included in sitemap.xml"
                    : "Excluded from sitemap.xml"
                }
                desc="Pages with noindex are always left out."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={`Priority: ${priority.toFixed(1)}`}>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={priority}
                    onChange={(e) => setPriority(Number(e.target.value))}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </Field>
                <Field label="Change frequency">
                  <select
                    value={freq}
                    onChange={(e) =>
                      setFreq(e.target.value as (typeof FREQS)[number])
                    }
                    className={field}
                  >
                    {FREQS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </Card>
          )}
        </div>

        {/* ================= preview sidebar ================= */}
        <div className="space-y-6 xl:sticky xl:top-0 xl:self-start">
          <Card>
            <CardHead
              title="Google preview"
              action={!index && <Badge tone="amber">noindex</Badge>}
            />
            <div className="p-5">
              <p className="truncate text-xs text-slate-500">
                {url.replace(/^https?:\/\//, "").replaceAll("/", " › ")}
              </p>
              <p className="mt-1 line-clamp-2 text-lg leading-snug text-[#1a0dab]">
                {effTitle || "Page title"}
              </p>
              <p className="mt-1 line-clamp-3 text-sm text-slate-600">
                {effDesc || "Page description"}
              </p>
            </div>
          </Card>
          <Card>
            <CardHead title="Share preview" />
            <div className="p-5">
              <div className="overflow-hidden rounded-xl border border-slate-200">
                {ogImage || page.default_og_image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={ogImage || page.default_og_image || ""}
                    alt=""
                    className="aspect-[1200/630] w-full bg-slate-100 object-cover"
                  />
                ) : (
                  <div className="grid aspect-[1200/630] place-items-center bg-slate-100 text-xs text-slate-400">
                    No image
                  </div>
                )}
                <div className="bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-400 uppercase">
                    {siteUrl.replace(/^https?:\/\//, "")}
                  </p>
                  <p className="line-clamp-1 text-sm font-semibold">
                    {ogTitle || effTitle}
                  </p>
                  <p className="line-clamp-2 text-xs text-slate-500">
                    {ogDescription || effDesc}
                  </p>
                </div>
              </div>
            </div>
          </Card>
          <div className="flex justify-between gap-2 text-sm">
            {prevPath ? (
              <Link
                href={`/admin/seo/edit?path=${encodeURIComponent(prevPath)}`}
                className="font-semibold text-slate-500 hover:text-slate-900"
              >
                ← Previous page
              </Link>
            ) : (
              <span />
            )}
            {nextPath && (
              <Link
                href={`/admin/seo/edit?path=${encodeURIComponent(nextPath)}`}
                className="font-semibold text-slate-500 hover:text-slate-900"
              >
                Next page →
              </Link>
            )}
          </div>
          <p className="text-center text-xs text-slate-400">
            Tip: Ctrl + S saves
          </p>
        </div>
      </div>

      <Toast toast={toast} />
    </>
  );
}