"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Filter, IndexPage, PerfRow, RankCheck, Summary } from "@/lib/google-index/types";
import { exportPages, type ExportFormat } from "./exportPages";
import { PageCheck, SuggestionList } from "./Suggestions";
import { rankIdeas, type PageIdeas } from "./suggest";

const API = "/api/admin/google-index";
const LIMIT = 25;

interface ListData { configured: true; liveRank: boolean; summary: Summary; rows: IndexPage[]; total: number }
type ListResponse = ListData | { configured: false; missing: string[] };

async function api<T>(path: string, body?: object): Promise<T> {
  const r = await fetch(API + path, body
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    : { cache: "no-store" });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(j?.error?.message ?? j?.error ?? j?.message ?? `Request failed (${r.status})`);
  return j as T;
}

const msg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
const num = (n: number) => n.toLocaleString("en-IN");
const pos = (n: number) => `#${Number(n.toFixed(1))}`;
const when = (d: string | null) =>
  d ? new Date(d).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "Never";
const pathOf = (url: string) => { const u = new URL(url); return u.pathname + u.search; };

const CARD = "rounded-2xl border border-slate-200 bg-white shadow-sm";
const BTN = "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
const PRIMARY = `${BTN} bg-blue-600 text-white hover:bg-blue-700`;
const SECONDARY = `${BTN} border border-slate-200 bg-white text-slate-800 hover:bg-slate-50`;
const INPUT = "rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function StatusBadge({ p }: { p: IndexPage }) {
  const [label, color] =
    p.status === "indexed" ? ["Indexed", "bg-emerald-50 text-emerald-700"]
    : p.status === "not_indexed" ? ["Not indexed", "bg-red-50 text-red-700"]
    : ["Not checked", "bg-slate-100 text-slate-600"];
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>{label}</span>;
}

function Change({ p }: { p: IndexPage }) {
  if (p.position === null || p.prev_position === null) return null;
  const d = p.prev_position - p.position; // smaller number = better rank
  if (Math.abs(d) < 0.1) return null;
  return (
    <span className={`ml-2 text-xs font-semibold ${d > 0 ? "text-emerald-700" : "text-red-700"}`} title="Compared with the previous 28 days">
      {d > 0 ? "▲" : "▼"} {Math.abs(d).toFixed(1)}
    </span>
  );
}

export default function GoogleIndexClient() {
  const [data, setData] = useState<ListResponse | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState("impressions");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState<"sync" | "inspect" | "export" | "suggest" | null>(null);
  const [note, setNote] = useState("");
  const [ideas, setIdeas] = useState<PageIdeas[] | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const request = useRef(0);
  const stop = useRef(false);

  const load = useCallback(async () => {
    const id = ++request.current;
    try {
      const params = new URLSearchParams({ filter, sort, q, page: String(page), limit: String(LIMIT) });
      const d = await api<ListResponse>(`?${params}`);
      if (id === request.current) setData(d); // ignore slow, outdated answers
    } catch (e) {
      if (id === request.current) setError(msg(e));
    }
  }, [filter, sort, q, page]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const t = setTimeout(() => { setQ(search.trim()); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [search]);
  useEffect(() => () => { stop.current = true; }, []);

  // Always reload with the filters chosen now, not those from when a long job began
  const latestLoad = useRef(load);
  useEffect(() => { latestLoad.current = load; }, [load]);

  async function sync() {
    setBusy("sync"); setIdeas(null); setError(""); setNote("Reading sitemap and Search Console…");
    try {
      const r = await api<{ pages: number; withRank: number }>("/sync", {});
      setNote(`${r.pages} pages synced, ${r.withRank} have a Google position.`);
    } catch (e) { setError(msg(e)); setNote(""); }
    await latestLoad.current();
    setBusy(null);
  }

  async function inspectAll() {
    setBusy("inspect"); setIdeas(null); setError(""); setNote("Asking Google…");
    stop.current = false;
    const before = new Date().toISOString();
    let checked = 0, failed = 0;
    try {
      for (;;) {
        const r = await api<{ checked: number; failed: number; remaining: number; quota: string | null }>("/inspect", { before });
        checked += r.checked; failed += r.failed;
        setNote(`${checked} checked${failed ? `, ${failed} failed` : ""}, ${r.remaining} left`);
        if (r.quota) { setError(`${r.quota} Run it again later, it will continue from here.`); break; }
        if (!r.remaining || stop.current || r.checked + r.failed === 0) break;
        void latestLoad.current();
      }
    } catch (e) { setError(msg(e)); }
    await latestLoad.current();
    setBusy(null);
  }

  // Table me sirf 25 rows hoti hain; ye filter ki SAARI pages laata hai (export aur suggestions ke liye)
  async function fetchAll(f: Filter, term: string, label: string) {
    const found = new Map<string, IndexPage>();
    let summary: Summary | null = null;
    for (let n = 1, total = 1; (n - 1) * LIMIT < total; n++) {
      // URL order me laate hain taaki pages ke beech koi row chhoote ya dohraye nahi
      const params = new URLSearchParams({ filter: f, sort: "url", q: term, page: String(n), limit: String(LIMIT) });
      const d = await api<ListResponse>(`?${params}`);
      if (!d.configured) throw new Error("Google Search Console is not connected.");
      if (!d.rows.length) break;
      d.rows.forEach((p) => found.set(p.url, p));
      total = d.total; summary = d.summary;
      setNote(`${label} ${found.size} of ${total} pages`);
    }
    if (!summary) throw new Error("No pages match this filter.");
    return { rows: [...found.values()], summary: summary as Summary };
  }

  async function runExport(format: ExportFormat, filterLabel: string) {
    const term = search.trim();
    setBusy("export"); setError(""); setNote("Preparing file…");
    try {
      const { rows, summary } = await fetchAll(filter, term, "Preparing file…");
      if (sort === "impressions") rows.sort((a, b) => b.impressions - a.impressions);
      else if (sort === "clicks") rows.sort((a, b) => b.clicks - a.clicks);
      else if (sort === "position") rows.sort((a, b) => (a.position ?? 1e9) - (b.position ?? 1e9));
      await exportPages(format, { rows, summary, filterLabel, search: term });
      setNote(`${rows.length} pages exported to ${format === "pdf" ? "PDF" : "Excel"}.`);
    } catch (e) { setError(msg(e)); setNote(""); }
    setBusy(null);
  }

  async function suggest() {
    setBusy("suggest"); setError(""); setNote("Finding what to fix…");
    try {
      const { rows } = await fetchAll("all", "", "Finding what to fix…");
      setIdeas(rankIdeas(rows)); setNote("");
    } catch (e) { setError(msg(e)); setNote(""); }
    setBusy(null);
  }

  if (data && !data.configured) {
    return (
      <div className={`${CARD} max-w-2xl p-6`}>
        <h1 className="text-xl font-bold text-slate-900">Connect Google Search Console</h1>
        <p className="mt-2 text-sm text-slate-600">Add these keys to .env.local, then restart the server:</p>
        <ul className="mt-4 space-y-1.5">
          {data.missing.map((k) => <li key={k}><code className="rounded bg-slate-100 px-2 py-1 text-sm text-slate-800">{k}</code></li>)}
        </ul>
      </div>
    );
  }

  const s = data?.summary;
  const tiles: [Filter, string, number | undefined, string][] = [
    ["all", "All pages", s?.total, "Sitemap and Google"],
    ["indexed", "Indexed", s?.indexed, "Live in Google"],
    ["not_indexed", "Not indexed", s?.not_indexed, "Needs attention"],
    ["unknown", "Not checked", s?.unknown, "Run an index check"],
    ["noindex", "Noindex tag", s?.noindex, "Blocked by our own page"],
    ["top10", "Top 10", s?.top10, "Average position 1–10"],
  ];
  const pages = Math.max(1, Math.ceil((data?.total ?? 0) / LIMIT));

  return (
    <div className="space-y-6 text-slate-900">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Google Index &amp; Rank</h1>
          <p className="mt-1 text-sm text-slate-600">Last sync: {when(s?.lastSync ?? null)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ExportMenu busy={busy === "export"} disabled={!data?.total || busy !== null}
            onPick={(format) => runExport(format, tiles.find(([key]) => key === filter)?.[1] ?? "All pages")} />
          <button className={SECONDARY} onClick={suggest} disabled={!s?.total || busy !== null}>{busy === "suggest" ? "Finding…" : "Suggestions"}</button>
          <button className={SECONDARY} onClick={sync} disabled={!data || busy !== null}>{busy === "sync" ? "Syncing…" : "Sync pages & rank"}</button>
          {busy === "inspect"
            ? <button className={PRIMARY} onClick={() => { stop.current = true; setNote("Stopping after this batch…"); }}>Stop check</button>
            : <button className={PRIMARY} onClick={inspectAll} disabled={!s?.total || busy !== null}>Check index status</button>}
        </div>
      </header>

      <div aria-live="polite">
        {note && <p className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">{note}</p>}
        {error && <p role="alert" className="mt-2 break-words rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      </div>

      {ideas && <SuggestionList items={ideas} onOpen={setOpen} onClose={() => setIdeas(null)} />}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {tiles.map(([key, label, value, hint]) => (
          <button key={key} aria-pressed={filter === key} onClick={() => { setFilter(key); setPage(1); }}
            className={`${CARD} p-4 text-left transition hover:border-blue-300 ${filter === key ? "!border-blue-600 ring-1 ring-blue-600" : ""}`}>
            <span className="block text-2xl font-bold">{value === undefined ? "–" : num(value)}</span>
            <span className="block text-sm font-medium">{label}</span>
            <span className="block text-xs text-slate-500">{hint}</span>
          </button>
        ))}
      </div>

      {data && <LiveRank enabled={data.liveRank} />}

      <section className={CARD}>
        <div className="flex flex-wrap gap-3 border-b border-slate-200 p-4">
          <input className={`${INPUT} min-w-0 flex-1`} placeholder="Search page URL" aria-label="Search page URL" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className={INPUT} aria-label="Sort by" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
            <option value="impressions">Most impressions</option>
            <option value="position">Best position</option>
            <option value="clicks">Most clicks</option>
            <option value="url">URL A–Z</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="text-xs text-slate-500">
              <tr>{["Page", "Google status", "Position (28 days)", "Top keyword", "Clicks", "Impressions"].map((h, i) =>
                <th key={h} scope="col" className={`px-4 py-3 font-semibold ${i > 3 ? "text-right" : ""}`}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {data?.rows.map((p) => (
                <tr key={p.url} className="border-t border-slate-100 align-top hover:bg-slate-50">
                  <td className="max-w-xs px-4 py-3">
                    <button className="block w-full truncate text-left font-medium text-blue-700 hover:underline" title={p.url} onClick={() => setOpen(p.url)}>{pathOf(p.url)}</button>
                    <span className="text-xs text-slate-500">
                      {[p.site_noindex && "noindex tag on page", !p.in_sitemap && "not in sitemap", p.http_status && p.http_status !== 200 && `HTTP ${p.http_status}`].filter(Boolean).join(" · ")}
                    </span>
                  </td>
                  <td className="max-w-[220px] px-4 py-3">
                    <StatusBadge p={p} />
                    {p.coverage_state && <span className="mt-1 block text-xs text-slate-500">{p.coverage_state}</span>}
                    {p.inspect_error && <span className="mt-1 block text-xs text-red-700">Last check failed</span>}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {p.position === null ? <span className="text-slate-500">No data</span> : <><b>{pos(p.position)}</b><Change p={p} /></>}
                  </td>
                  <td className="max-w-[220px] px-4 py-3">
                    {p.top_query ? <>{p.top_query} <span className="text-slate-500">{pos(p.top_query_position!)}</span></> : <span className="text-slate-500">–</span>}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{num(p.clicks)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{num(p.impressions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data && !error && <p className="p-8 text-center text-sm text-slate-500">Loading…</p>}
          {data && !data.rows.length && (
            <p className="p-8 text-center text-sm text-slate-600">
              {s?.total ? "No pages match this filter." : "No pages yet. Click “Sync pages & rank” to load them from your sitemap."}
            </p>
          )}
        </div>
        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 p-4 text-sm">
            <button className={SECONDARY} disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span>Page {page} of {pages}</span>
            <button className={SECONDARY} disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </section>

      {open && <Detail key={open} url={open} onClose={() => setOpen(null)} onChecked={load} />}
    </div>
  );
}

/* ---------- Export: Excel / PDF ---------- */

function ExportMenu({ busy, disabled, onPick }: { busy: boolean; disabled: boolean; onPick: (format: ExportFormat) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // bahar click ya Escape par menu band
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const options: [ExportFormat, string, string][] = [["xlsx", "Excel", ".xlsx"], ["pdf", "PDF", ".pdf"]];
  return (
    <div ref={box} className="relative">
      <button type="button" className={SECONDARY} aria-expanded={open} disabled={disabled} onClick={() => setOpen((v) => !v)}>
        {busy ? "Exporting…" : "Export"}
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`ml-2 transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
          {options.map(([format, label, ext]) => (
            <button key={format} type="button" onClick={() => { setOpen(false); onPick(format); }}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-50">
              {label}<span className="text-xs text-slate-500">{ext}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Live Google rank ---------- */

function LiveRank({ enabled }: { enabled: boolean }) {
  const [keyword, setKeyword] = useState("");
  const [country, setCountry] = useState("in");
  const [depth, setDepth] = useState("3");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [checks, setChecks] = useState<RankCheck[]>([]);
  const [result, setResult] = useState<{ check: RankCheck; previous: RankCheck | null } | null>(null);

  const load = useCallback(() => {
    api<{ checks: RankCheck[] }>("/live-rank").then((r) => setChecks(r.checks)).catch((e) => setError(msg(e)));
  }, []);
  useEffect(() => { if (enabled) load(); }, [enabled, load]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setError(""); setResult(null);
    try { setResult(await api("/live-rank", { keyword, country, pages: Number(depth) })); load(); }
    catch (err) { setError(msg(err)); }
    setBusy(false);
  }
  const text = (c: RankCheck) => (c.position ? `#${c.position}` : `Not in top ${c.depth}`);

  return (
    <section className={`${CARD} p-5`}>
      <h2 className="font-semibold">Live Google rank</h2>
      <p className="mt-1 text-sm text-slate-600">
        {enabled ? "Searches Google right now and finds your site’s position for a keyword." : "Add SERPER_API_KEY to .env.local to search Google live for any keyword."}
      </p>
      {enabled && (
        <form onSubmit={submit} className="mt-4 flex flex-wrap gap-3">
          <input className={`${INPUT} min-w-0 flex-1`} required maxLength={200} aria-label="Keyword" placeholder="Keyword, e.g. virtual architect assistant" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
          <select className={INPUT} aria-label="Country" value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="in">India</option><option value="us">United States</option><option value="gb">United Kingdom</option>
            <option value="ca">Canada</option><option value="au">Australia</option><option value="ae">UAE</option>
          </select>
          <select className={INPUT} aria-label="Search depth" value={depth} onChange={(e) => setDepth(e.target.value)}>
            <option value="1">Page 1 only</option><option value="3">Up to page 3</option><option value="10">Up to page 10</option>
          </select>
          <button className={PRIMARY} disabled={busy}>{busy ? "Searching…" : "Check rank"}</button>
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      {result && (
        <p className="mt-4 break-words rounded-xl bg-slate-50 p-4 text-sm" aria-live="polite">
          <b className="text-lg">{text(result.check)}</b> for “{result.check.keyword}”
          {result.previous && <> · previous check: {text(result.previous)}</>}
          {result.check.url && <a className="mt-1 block text-blue-700 hover:underline" href={result.check.url} target="_blank" rel="noreferrer">{result.check.url}</a>}
        </p>
      )}
      {checks.length > 0 && (
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-medium">Recent checks ({checks.length})</summary>
          <ul className="mt-2 divide-y divide-slate-100">
            {checks.map((c) => (
              <li key={c.id} className="flex flex-wrap justify-between gap-2 py-2">
                <span>{c.keyword} <span className="text-slate-500">({c.country.toUpperCase()})</span></span>
                <span><b>{text(c)}</b> <span className="text-slate-500">{when(c.checked_at)}</span></span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

/* ---------- One page ---------- */

function Detail({ url, onClose, onChecked }: { url: string; onClose: () => void; onChecked: () => Promise<void> }) {
  const [d, setD] = useState<{ page: IndexPage; queries: PerfRow[]; days: PerfRow[] } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const load = useCallback(async () => {
    try { setD(await api(`/page?url=${encodeURIComponent(url)}`)); } catch (e) { setError(msg(e)); }
  }, [url]);
  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal(); void load(); }, [load]);

  async function recheck() {
    setBusy(true); setError("");
    try {
      const r = await api<{ quota: string | null }>("/inspect", { urls: [url] });
      if (r.quota) setError(r.quota);
      await Promise.all([load(), onChecked()]);
    } catch (e) { setError(msg(e)); }
    setBusy(false);
  }

  const p = d?.page;
  const facts: [string, ReactNode][] = p ? [
    ["Google says", p.coverage_state ?? "Not checked yet"],
    ["Noindex on page now", p.site_noindex === null ? "Unknown" : p.site_noindex ? "Yes" : "No"],
    ["Noindex when Google crawled", p.indexing_state === "INDEXING_ALLOWED" ? "No" : p.indexing_state?.startsWith("BLOCKED") ? "Yes" : "Unknown"],
    ["robots.txt", p.robots_state === "ALLOWED" ? "Allowed" : p.robots_state === "DISALLOWED" ? "Blocked" : "Unknown"],
    ["Last crawled", when(p.last_crawl_at)],
    ["Google’s canonical", p.google_canonical ?? "–"],
    ["Last checked", when(p.inspected_at)],
  ] : [];

  return (
    <dialog ref={dialog} onClose={onClose} onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
      className="m-auto w-[min(46rem,calc(100vw-2rem))] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/50">
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="min-w-0 break-words text-lg font-bold">{pathOf(url)}</h2>
          <button className={SECONDARY} onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {error && <p role="alert" className="break-words rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {!d && !error && <p className="text-sm text-slate-500">Loading from Google…</p>}
        {p && d && (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge p={p} />
              <button className={PRIMARY} onClick={recheck} disabled={busy}>{busy ? "Checking…" : "Check now"}</button>
              <a className={SECONDARY} href={url} target="_blank" rel="noreferrer">Open page</a>
              {p.inspection_link && <a className={SECONDARY} href={p.inspection_link} target="_blank" rel="noreferrer">Request indexing in Google</a>}
            </div>
            {p.inspect_error && <p className="break-words text-sm text-red-700">{p.inspect_error}</p>}
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {facts.map(([k, v]) => <div key={k} className="min-w-0"><dt className="text-slate-500">{k}</dt><dd className="break-words font-medium">{v}</dd></div>)}
            </dl>
            <PageCheck page={p} queries={d.queries} />
            <Perf title="Keywords, last 28 days" first="Keyword" rows={d.queries} />
            <Perf title="Daily position, last 14 days" first="Date" rows={d.days} />
          </>
        )}
      </div>
    </dialog>
  );
}

function Perf({ title, first, rows }: { title: string; first: string; rows: PerfRow[] }) {
  return (
    <section>
      <h3 className="mb-2 font-semibold">{title}</h3>
      {!rows.length ? <p className="text-sm text-slate-500">Google has no data for this page yet.</p> : (
        <div className="max-h-64 overflow-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-50 text-xs text-slate-600">
              <tr>{[first, "Position", "Clicks", "Impressions"].map((h, i) => <th key={h} scope="col" className={`px-3 py-2 ${i ? "text-right" : ""}`}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className="border-t border-slate-100">
                  <td className="px-3 py-2">{r.key}</td>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums">{pos(r.position)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{num(r.clicks)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{num(r.impressions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
