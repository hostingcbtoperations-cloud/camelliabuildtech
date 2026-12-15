"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { DEFAULT_VAA_CONTENT, VAA_PATH, type VaaContent } from "@/lib/vaa-content";

/* Admin → Pages → Virtual Architect Assistants
   URL: /admin/pages/virtual-architect-assistants
   Layout matches the "Edit Service" screen: header bar, editor tabs,
   main column + right sidebar (page info, section list, actions). */

const SECTION_TITLES: Record<keyof VaaContent, string> = {
  hero: "1. Hero (top of page)",
  whyUs: "2. Our Guarantee / Why Us",
  candidates: "3. Candidates slider",
  process: "4. Our Process",
  locations: "5. Locations (heading only, cities come from lib/locations.ts)",
  caseStudies: "6. Case Studies",
  testimonial: "7. Client Testimonial",
  contact: "8. FAQ + Contact form",
};

/* Short names for the sidebar list */
const SECTION_SHORT: Record<keyof VaaContent, string> = {
  hero: "Hero",
  whyUs: "Why us",
  candidates: "Candidates",
  process: "Process",
  locations: "Locations",
  caseStudies: "Case studies",
  testimonial: "Testimonial",
  contact: "FAQ + Contact",
};

const API = "/api/admin/page-content";

type Status = { type: "ok" | "error" | "info"; text: string } | null;
type Tab = "editor" | "json";

/* ---------- small UI pieces ---------- */
const Card = ({
  title,
  children,
  className = "",
}: {
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`rounded-lg border border-slate-200 bg-[#FAF9F6] p-4 shadow-sm ${className}`}>
    {title && (
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{title}</p>
    )}
    {children}
  </div>
);

const SideButton = ({
  children,
  onClick,
  href,
  danger = false,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  danger?: boolean;
  disabled?: boolean;
}) => {
  const cls = `flex w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-[13px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
    danger
      ? "border-red-200 text-red-600 hover:bg-red-50"
      : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
  }`;
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
};

const Svg = ({ d, className = "h-4 w-4" }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={d} />
  </svg>
);
const IC = {
  back: "M19 12H5 M12 19l-7-7 7-7",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z M12 15a3 3 0 100-6 3 3 0 000 6z",
  ext: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6 M15 3h6v6 M10 14L21 3",
  reset: "M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8 M3 3v5h5",
  reload: "M21 12a9 9 0 11-3-6.7L21 8 M21 3v5h-5",
  copy: "M20 9h-9a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-9a2 2 0 00-2-2z M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1",
};

/* Pulls this page flush to the edges of the admin content area
   (left, right and top), whatever padding / margin / gap the layout adds.
   It measures the real distance to the scrolling content area and cancels it.
   Only this page is affected; other admin pages keep the layout spacing. */
const findScroller = (el: HTMLElement): HTMLElement | null => {
  let n = el.parentElement;
  while (n && n !== document.body) {
    const oy = getComputedStyle(n).overflowY;
    if (oy === "auto" || oy === "scroll") return n;
    n = n.parentElement;
  }
  return null;
};

const useBleed = (ref: React.RefObject<HTMLDivElement | null>) => {
  const iso = typeof window === "undefined" ? useEffect : useLayoutEffect;
  iso(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      // reset, then measure the natural position
      el.style.margin = "";
      el.style.width = "";
      const scroller = findScroller(el);
      const box = scroller
        ? (() => {
            const r = scroller.getBoundingClientRect();
            return {
              left: r.left + scroller.clientLeft,
              right: r.left + scroller.clientLeft + scroller.clientWidth, // excludes scrollbar
              top: r.top + scroller.clientTop - scroller.scrollTop,
            };
          })()
        : { left: el.parentElement?.getBoundingClientRect().left ?? 0, right: el.parentElement?.getBoundingClientRect().right ?? 0, top: el.parentElement?.getBoundingClientRect().top ?? 0 };
      const r = el.getBoundingClientRect();
      const left = Math.max(0, r.left - box.left);
      const right = Math.max(0, box.right - r.right);
      const top = Math.max(0, r.top - box.top);
      el.style.marginLeft = `-${left}px`;
      el.style.marginRight = `-${right}px`;
      el.style.marginTop = `-${top}px`;
      el.style.width = `calc(100% + ${left + right}px)`;
      // sticky items stop at the scroller's padding, not its edge:
      // shift them up by that padding so the header sits right under the top bar
      const padTop = scroller ? parseFloat(getComputedStyle(scroller).paddingTop) || 0 : 0;
      el.style.setProperty("--sticky-top", `-${padTop}px`);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [ref]);
};

export default function EditVaaPage() {
  const [content, setContent] = useState<VaaContent | null>(null);
  const [saved, setSaved] = useState<string>(""); // JSON of last saved version
  const [isSaved, setIsSaved] = useState(false); // true once something is stored in the DB
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("editor");
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [active, setActive] = useState<keyof VaaContent | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  useBleed(pageRef);

  const dirty = !!content && JSON.stringify(content) !== saved;

  const load = async () => {
    setStatus({ type: "info", text: "Loading…" });
    try {
      const res = await fetch(API, { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || res.statusText);
      setContent(json.content);
      setSaved(JSON.stringify(json.content));
      setIsSaved(!!json.saved);
      setStatus(json.saved ? null : { type: "info", text: "Showing default content (nothing saved yet)." });
    } catch (e) {
      setStatus({ type: "error", text: `Could not load: ${e instanceof Error ? e.message : e}` });
    }
  };

  useEffect(() => {
    load();
  }, []);

  // warn before leaving with unsaved changes
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = useCallback(async () => {
    if (!content || busy) return;
    setBusy(true);
    setStatus({ type: "info", text: "Saving…" });
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || res.statusText);
      setContent(json.content);
      setSaved(JSON.stringify(json.content));
      setIsSaved(true);
      setStatus({ type: "ok", text: "Saved. The live page is updated." });
    } catch (e) {
      setStatus({ type: "error", text: `Save failed: ${e instanceof Error ? e.message : e}` });
    } finally {
      setBusy(false);
    }
  }, [content, busy]);

  // Ctrl / Cmd + S saves
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !jsonError) save();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [dirty, jsonError, save]);

  const reset = async () => {
    if (!confirm("Reset ALL text on this page back to the original defaults?")) return;
    setBusy(true);
    try {
      const res = await fetch(API, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || res.statusText);
      await load();
      setStatus({ type: "ok", text: "Reset to defaults." });
    } catch (e) {
      setStatus({ type: "error", text: `Reset failed: ${e instanceof Error ? e.message : e}` });
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    if (!dirty || !confirm("Discard your unsaved changes?")) return;
    setContent(JSON.parse(saved));
    setStatus({ type: "info", text: "Changes discarded." });
  };

  /* ---------- JSON tab ---------- */
  const openTab = (t: Tab) => {
    if (t === "json" && content) {
      setJsonText(JSON.stringify(content, null, 2));
      setJsonError("");
    }
    if (t === "editor" && jsonError) {
      if (!confirm("The JSON has an error, so it was not applied. Switch anyway?")) return;
      setJsonError("");
    }
    setTab(t);
  };

  const onJsonChange = (text: string) => {
    setJsonText(text);
    try {
      const parsed = JSON.parse(text);
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))
        throw new Error("Top level must be an object { … }");
      setContent(parsed as VaaContent);
      setJsonError("");
    } catch (e) {
      setJsonError(e instanceof Error ? e.message : String(e));
    }
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(content, null, 2));
      setStatus({ type: "ok", text: "JSON copied to clipboard." });
    } catch {
      setStatus({ type: "error", text: "Could not copy." });
    }
  };

  /* ---------- sidebar: jump to a section ----------
     ContentEditor renders each section heading with the text from SECTION_TITLES,
     so we find that heading in the editor and scroll to it. */
  const jumpTo = (key: keyof VaaContent) => {
    if (tab !== "editor") setTab("editor");
    setActive(key);
    requestAnimationFrame(() => {
      const root = editorRef.current;
      if (!root) return;
      const title = SECTION_TITLES[key];
      const el = Array.from(root.querySelectorAll<HTMLElement>("h1,h2,h3,h4,legend,summary,button,p,span,div")).find(
        (n) => n.childElementCount === 0 && n.textContent?.trim() === title,
      );
      (el?.closest("section,fieldset,details,[data-section]") ?? el)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const keys = Object.keys(SECTION_TITLES) as (keyof VaaContent)[];

  return (
    <div ref={pageRef} className="max-w-none px-4 pb-10">
      {/* ================= Header bar =================
          Same width as the content below, sticks to the top while scrolling */}
      <header className=" z-30 -mx-4 bg-slate-50 px-4 pb-4 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3 shadow-sm">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => history.back()}
              aria-label="Back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <Svg d={IC.back} />
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-lg font-bold leading-tight tracking-tight text-slate-900">
                  Virtual Architect Assistants
                </h1>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isSaved ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {isSaved ? "published" : "default"}
                </span>
                <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
                  page
                </span>
                {dirty && (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                    unsaved changes
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-400">{VAA_PATH}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={VAA_PATH}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-[#FAF9F6] px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Svg d={IC.ext} className="h-3.5 w-3.5" /> View
            </a>
            <button
              type="button"
              onClick={save}
              disabled={busy || !content || !dirty || !!jsonError}
              className="h-9 rounded-md bg-sky-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none"
            >
              {busy ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </header>

      <div>
        {/* ================= Tabs + tip ================= */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-md border border-slate-200 bg-[#FAF9F6] p-0.5 text-[13px] font-medium">
            {(
              [
                ["editor", "Content editor"],
                ["json", "JSON (advanced)"],
              ] as [Tab, string][]
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => openTab(t)}
                className={`rounded px-3 py-1.5 transition ${
                  tab === t ? "bg-slate-100 text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            Tip: <kbd className="rounded border border-slate-200 bg-[#FAF9F6] px-1 font-sans">Ctrl</kbd> +{" "}
            <kbd className="rounded border border-slate-200 bg-[#FAF9F6] px-1 font-sans">S</kbd> saves
          </p>
        </div>

        {status && (
          <p
            role="status"
            className={`mb-4 rounded-md border px-4 py-2.5 text-sm ${
              status.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : status.type === "error"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-slate-200 bg-[#FAF9F6] text-slate-600"
            }`}
          >
            {status.text}
          </p>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          {/* ================= Main column ================= */}
          <main className="min-w-0">
            {tab === "editor" ? (
              <>
                <p className="mb-4 rounded-md border border-sky-100 bg-sky-50/60 px-4 py-2.5 text-xs leading-relaxed text-sky-900">
                  <b>Title</b> is the dark part of a heading and <b>Highlight</b> is the blue part. Images can be a full URL, a path like{" "}
                  <code className="rounded bg-[#FAF9F6] px-1">/images/x.webp</code> or an Unsplash photo id.
                </p>
                <div
                  ref={editorRef}
                  className="space-y-5 [&_input]:text-sm [&_textarea]:text-sm"
                >
                  {content ? (
                    <ContentEditor<VaaContent>
                      value={content}
                      defaults={DEFAULT_VAA_CONTENT}
                      sectionTitles={SECTION_TITLES}
                      onChange={setContent}
                    />
                  ) : (
                    <div className="space-y-4">
                      {[0, 1, 2].map((n) => (
                        <div key={n} className="h-40 animate-pulse rounded-lg border border-slate-200 bg-[#FAF9F6]" />
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Card className="p-0">
                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5">
                  <p className="text-sm font-semibold text-slate-800">Page content (JSON)</p>
                  <button
                    type="button"
                    onClick={copyJson}
                    className="flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    <Svg d={IC.copy} className="h-3.5 w-3.5" /> Copy
                  </button>
                </div>
                <textarea
                  value={jsonText}
                  onChange={(e) => onJsonChange(e.target.value)}
                  spellCheck={false}
                  className="block h-[70vh] w-full resize-y bg-slate-950 p-4 font-mono text-[12.5px] leading-relaxed text-slate-100 outline-none"
                />
                <p
                  className={`border-t px-4 py-2 text-xs ${
                    jsonError ? "border-red-200 bg-red-50 text-red-700" : "border-slate-200 text-emerald-700"
                  }`}
                >
                  {jsonError ? `JSON error: ${jsonError}` : "Valid JSON. Changes apply as you type; press Save to publish."}
                </p>
              </Card>
            )}
          </main>

          {/* ================= Sidebar ================= */}
          <aside className="space-y-4 ">
            <Card>
              <p className="text-[13px] font-semibold text-slate-800">
                Page name <span className="font-normal text-slate-400">(admin)</span>
              </p>
              <p className="mt-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                Virtual Architect Assistants
              </p>

              <p className="mt-4 text-[13px] font-semibold text-slate-800">URL</p>
              <div className="mt-1.5 flex overflow-hidden rounded-md border border-slate-200 text-sm">
                <span className="truncate px-3 py-2 text-slate-700">{VAA_PATH}</span>
              </div>

              <p className="mt-4 text-[13px] font-semibold text-slate-800">Status</p>
              <div className="mt-1.5 flex items-center gap-2 text-sm">
                <span className={`h-2 w-2 rounded-full ${isSaved ? "bg-emerald-500" : "bg-slate-300"}`} />
                <span className="text-slate-700">{isSaved ? "Published (custom content)" : "Using default content"}</span>
              </div>
            </Card>

            <Card title="Sections">
              <nav className="-mx-1 max-h-64 space-y-0.5 overflow-y-auto">
                {keys.map((k, n) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => jumpTo(k)}
                    className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-[13px] transition ${
                      active === k
                        ? "bg-sky-50 font-semibold text-sky-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="w-4 text-[11px] tabular-nums text-slate-400">{n + 1}</span>
                    {SECTION_SHORT[k]}
                  </button>
                ))}
              </nav>
            </Card>

            <Card>
              <div className="space-y-2">
                <SideButton href={VAA_PATH}>
                  <Svg d={IC.eye} className="h-3.5 w-3.5" /> Preview live page
                </SideButton>
                <SideButton onClick={discard} disabled={!dirty || busy}>
                  <Svg d={IC.reload} className="h-3.5 w-3.5" /> Discard changes
                </SideButton>
                <SideButton onClick={reset} disabled={busy || !content} danger>
                  <Svg d={IC.reset} className="h-3.5 w-3.5" /> Reset to default
                </SideButton>
              </div>
              <p className="mt-3 text-[11px] leading-snug text-slate-400">
                Reset brings back the original text from the code file and removes your saved version.
              </p>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}