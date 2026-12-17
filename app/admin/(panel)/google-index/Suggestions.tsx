"use client";

import { useEffect, useMemo, useState } from "react";
import type { IndexPage, PerfRow } from "@/lib/google-index/types";
import { checkHtml, type PageIdeas, type Priority } from "./suggest";

const COLOR: Record<Priority, string> = { High: "bg-red-50 text-red-700", Medium: "bg-amber-50 text-amber-800", Low: "bg-slate-100 text-slate-600" };
const pathOf = (url: string) => { const u = new URL(url); return u.pathname + u.search; };

/** Poori site: kis page par pehle kaam karna hai */
export function SuggestionList({ items, onOpen, onClose }: { items: PageIdeas[]; onOpen: (url: string) => void; onClose: () => void }) {
  const [show, setShow] = useState(10);
  const [only, setOnly] = useState<Priority | null>(null);
  const list = only ? items.filter((i) => i.priority === only) : items;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 p-5">
        <div>
          <h2 className="font-semibold">What to fix first</h2>
          <p className="mt-1 text-sm text-slate-600">Open a page to see what is missing on it. These fixes improve your chances; Google decides the final rank.</p>
        </div>
        <button type="button" className="text-sm font-semibold text-slate-600 hover:text-slate-900" onClick={onClose}>Close</button>
      </div>
      <div className="flex flex-wrap gap-2 px-5 pt-4">
        {([null, "High", "Medium", "Low"] as const).map((k) => (
          <button key={k ?? "all"} type="button" aria-pressed={only === k} onClick={() => { setOnly(k); setShow(10); }}
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${only === k ? "border-blue-600 text-blue-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
            {k ?? "All"} ({k ? items.filter((i) => i.priority === k).length : items.length})
          </button>
        ))}
      </div>
      {!list.length && <p className="p-5 text-sm text-slate-600">Nothing to fix here.</p>}
      <ul className="divide-y divide-slate-100 px-5 py-2">
        {list.slice(0, show).map(({ page, priority, ideas }) => (
          <li key={page.url} className="py-4 text-sm">
            <div className="flex items-start justify-between gap-3">
              <button type="button" className="min-w-0 break-words text-left font-medium text-blue-700 hover:underline" onClick={() => onOpen(page.url)}>{pathOf(page.url)}</button>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${COLOR[priority]}`}>{priority}</span>
            </div>
            <ul className="mt-2 space-y-1.5">
              {ideas.map((i) => <li key={i.problem}><b className="font-semibold">{i.problem}.</b> <span className="text-slate-600">{i.fix}</span></li>)}
            </ul>
          </li>
        ))}
      </ul>
      {list.length > show && (
        <div className="border-t border-slate-200 p-4 text-center">
          <button type="button" className="text-sm font-semibold text-blue-700 hover:underline" onClick={() => setShow(show + 20)}>Show more ({list.length - show} left)</button>
        </div>
      )}
    </section>
  );
}

/** Ek page: chune hue keyword ke liye kya missing hai */
export function PageCheck({ page, queries }: { page: IndexPage; queries: PerfRow[] }) {
  const path = pathOf(page.url);
  const options = useMemo(() => [...new Set([page.top_query, ...queries.map((r) => r.key)].filter((k): k is string => !!k))].slice(0, 20), [page.top_query, queries]);
  const [keyword, setKeyword] = useState(options[0] ?? "");
  const [html, setHtml] = useState<string | null>(null);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    const stop = new AbortController();
    // Isi site se page padhte hain (admin jahan khula hai), isliye alag API nahi chahiye
    fetch(path, { signal: stop.signal, cache: "no-store" })
      .then(async (r) => {
        const landed = new URL(r.url);
        const clean = (s: string) => s.replace(/\/(?=$|\?)/, "");
        if (r.redirected && clean(landed.pathname + landed.search) !== clean(path)) setProblem(`This is an old URL. It now goes to ${landed.pathname}, so improve that page instead.`);
        else if (!r.ok) setProblem(`The page did not open (HTTP ${r.status}). Restore it, or redirect it to the closest matching page.`);
        else setHtml(await r.text());
      })
      .catch(() => { if (!stop.signal.aborted) setProblem("The page could not be read from here. It may redirect to another website address."); });
    return () => stop.abort();
  }, [path]);

  const checks = useMemo(() => (html === null ? [] : checkHtml(html, keyword.trim(), path)), [html, keyword, path]);
  const todo = checks.filter((c) => !c.ok);
  const done = checks.filter((c) => c.ok);

  return (
    <section>
      <h3 className="font-semibold">What is missing on this page</h3>
      {problem && <p className="mt-2 break-words rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{problem}</p>}
      {!problem && html === null && <p className="mt-2 text-sm text-slate-500">Reading the page…</p>}
      {html !== null && (
        <>
          <label className="mt-2 block text-sm text-slate-600">
            Check for this keyword
            <input list="page-check-keywords" value={keyword} maxLength={200} onChange={(e) => setKeyword(e.target.value)} placeholder="Type a keyword"
              className="mt-1 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
            <datalist id="page-check-keywords">{options.map((o) => <option key={o} value={o} />)}</datalist>
          </label>
          <p className="mt-3 text-sm font-medium">{todo.length ? `${todo.length} to fix, ${done.length} already good` : "All basic checks pass. Next: deeper content and links from other websites."}</p>
          <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 text-sm">
            {todo.map((c) => (
              <li key={c.label} className="flex gap-3 px-3 py-2.5">
                <span aria-hidden="true" className="font-bold text-red-700">✕</span>
                <span className="min-w-0 break-words"><b className="font-semibold">{c.label}</b><span className="block text-slate-600">{c.fix}</span></span>
              </li>
            ))}
            {done.map((c) => (
              <li key={c.label} className="flex gap-3 px-3 py-2.5 text-slate-600"><span aria-hidden="true" className="font-bold text-emerald-700">✓</span>{c.label}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
