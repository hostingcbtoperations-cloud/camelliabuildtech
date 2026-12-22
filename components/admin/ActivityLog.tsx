"use client";

import { useEffect, useState } from "react";
import { ROLE_LABEL, type AdminRole } from "@/lib/admin/roles";

type Row = {
  id: number;
  created_at: string;
  actor_email: string | null;
  actor_role: AdminRole | null;
  ip: string | null;
  user_agent: string | null;
  action: string;
  table_name: string | null;
  record_id: string | null;
  record_label: string | null;
  changes: Record<string, { old?: unknown; new?: unknown }> | null;
};

const ACTION: Record<string, string> = {
  insert: "Added",
  update: "Changed",
  delete: "Deleted",
  login: "Logged in",
  user_added: "Added user",
  user_role_changed: "Changed role of",
  user_access_changed: "Changed access of",
  user_activated: "Activated user",
  user_deactivated: "Deactivated user",
  user_password_reset: "Changed password of",
};

const show = (v: unknown) => {
  if (v === undefined || v === null || v === "") return "(empty)";
  const s = typeof v === "string" ? v : Array.isArray(v) && v.every((x) => typeof x === "string") ? v.join(", ") : JSON.stringify(v);
  return s.length > 600 ? `${s.slice(0, 600)}…` : s;
};
const btn = "h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm disabled:opacity-40";

export default function ActivityLog() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [emails, setEmails] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/users", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setEmails((j.users ?? []).map((u: { email: string }) => u.email)))
      .catch(() => null);
  }, []);

  useEffect(() => {
    let live = true;
    const qs = new URLSearchParams({ page: String(page), ...(email ? { email } : {}) });
    fetch(`/api/admin/activity?${qs}`, { cache: "no-store" })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error ?? "Could not load activity");
        return j;
      })
      .then((j) => {
        if (!live) return;
        setRows(j.rows);
        setPages(j.pages);
        setError("");
      })
      .catch((e: Error) => live && setError(e.message));
    return () => {
      live = false;
    };
  }, [page, email]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Activity Log</h1>
          <p className="mt-1 text-sm text-slate-500">Who changed what, when, and from which IP.</p>
        </div>
        <select
          aria-label="Filter by user"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="">All users</option>
          {emails.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>

      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {!rows && !error && <p className="text-sm text-slate-500">Loading…</p>}
      {rows?.length === 0 && <p className="text-sm text-slate-500">No activity yet.</p>}

      <ul className="space-y-2">
        {rows?.map((r) => (
          <li key={r.id} className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-4 text-sm">
            <p className="break-words">
              <b>{r.actor_email ?? "Unknown"}</b> {ACTION[r.action] ?? r.action}{" "}
              {r.table_name && <span className="text-slate-500">{r.table_name.replace(/_/g, " ")}: </span>}
              {r.action !== "login" && <b>{r.record_label ?? r.record_id}</b>}
            </p>
            <p className="mt-1 text-xs text-slate-500" title={r.user_agent ?? undefined}>
              {new Date(r.created_at).toLocaleString("en-IN")} · IP {r.ip ?? "unknown"}
              {r.actor_role && ` · ${ROLE_LABEL[r.actor_role] ?? r.actor_role}`}
            </p>
            {r.changes && (
              <details className="mt-2">
                <summary className="cursor-pointer text-xs font-medium text-slate-600">
                  See changes ({Object.keys(r.changes).join(", ")})
                </summary>
                <dl className="mt-2 space-y-3">
                  {Object.entries(r.changes).map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs font-semibold">{k}</dt>
                      <dd className="mt-1 grid gap-2 sm:grid-cols-2">
                        <div className="rounded-lg bg-red-50 p-2 text-xs break-words whitespace-pre-wrap text-red-800">Old: {show(v.old)}</div>
                        <div className="rounded-lg bg-green-50 p-2 text-xs break-words whitespace-pre-wrap text-green-800">New: {show(v.new)}</div>
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 text-sm">
        <button type="button" className={btn} disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page} of {pages}</span>
        <button type="button" className={btn} disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
