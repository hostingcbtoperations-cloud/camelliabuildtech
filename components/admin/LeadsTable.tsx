"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lib/admin/format";
import type { Lead, LeadSource, LeadStatus } from "@/lib/admin/types";
import { Avatar, btn, Card, Empty, ErrorBox, field, LeadSourceBadge, LeadStatusBadge, SkeletonRows, Tabs } from "./ui";
import { api, Toast, useToast } from "./Toast";
import { IconChevronRight, IconInbox, IconMail, IconPhone, IconSearch, IconTrash, IconX } from "./icons";

type SourceFilter = "all" | LeadSource;

export default function LeadsTable() {
  const router = useRouter();
  const [list, setList] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [source, setSource] = useState<SourceFilter>("all");
  const [status, setStatus] = useState<"all" | LeadStatus>("all");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [toast, showToast] = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api<{ data: Lead[] }>("/api/admin/leads?limit=500");
      setList(res.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    // open a lead from the dashboard link: /admin/leads?open=<id>
    const id = new URLSearchParams(window.location.search).get("open");
    if (id) setOpenId(id);
  }, [load]);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return list.filter(
      (l) =>
        (source === "all" || l.source === source) &&
        (status === "all" || l.status === status) &&
        (!s ||
          l.name.toLowerCase().includes(s) ||
          l.email.toLowerCase().includes(s) ||
          (l.subject ?? "").toLowerCase().includes(s) ||
          (l.phone ?? "").includes(s)),
    );
  }, [list, source, status, q]);

  const open = list.find((l) => l.id === openId) ?? null;

  // load the note when a lead opens
  useEffect(() => {
    setNote(open?.note ?? "");
    setConfirmDelete(false);
  }, [open?.id, open?.note]);

  // close the drawer with Esc
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  const patch = async (id: string, body: Partial<Pick<Lead, "status" | "note">>, msg: string) => {
    try {
      const res = await api<{ data: Lead }>(`/api/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(body) });
      setList((l) => l.map((x) => (x.id === id ? res.data : x)));
      showToast(msg);
      if (body.status) router.refresh(); // update the "new leads" badge in the sidebar
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Update failed", "error");
    }
  };

  const saveNote = async () => {
    if (!open) return;
    setSavingNote(true);
    await patch(open.id, { note }, "Note saved");
    setSavingNote(false);
  };

  const remove = async () => {
    if (!open) return;
    if (!confirmDelete) return setConfirmDelete(true);
    try {
      await api(`/api/admin/leads/${open.id}`, { method: "DELETE" });
      setList((l) => l.filter((x) => x.id !== open.id));
      setOpenId(null);
      showToast("Lead deleted");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Delete failed", "error");
    }
  };

  const details: [string, string | null][] = open
    ? [
        ["Email", open.email],
        ["Phone", open.phone],
        ["Project type", open.project_type],
        ["Budget", open.budget],
        ["Location", open.location],
        ["Received", formatDateTime(open.created_at)],
      ]
    : [];

  return (
    <>
      <Card>
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center">
          <Tabs<SourceFilter>
            value={source}
            onChange={setSource}
            items={[
              { value: "all", label: "All", count: list.length },
              { value: "project", label: "Project Inquiry", count: list.filter((l) => l.source === "project").length },
              { value: "contact", label: "Contact Form", count: list.filter((l) => l.source === "contact").length },
            ]}
          />
          <div className="flex flex-1 flex-col gap-3 sm:flex-row xl:justify-end">
            <label className="relative min-w-0 flex-1 xl:max-w-xs">
              <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search name, email, phone…"
                className={`${field} pl-10`}
              />
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "all" | LeadStatus)}
              className={`${field} sm:w-44`}
            >
              <option value="all">All statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <SkeletonRows rows={6} />
        ) : error ? (
          <ErrorBox message={error} onRetry={load} />
        ) : rows.length === 0 ? (
          list.length === 0 ? (
            <Empty
              icon={<IconInbox />}
              title="No leads yet"
              desc="Submissions from your Contact and Project Inquiry forms will appear here."
            />
          ) : (
            <Empty icon={<IconInbox />} title="No leads found" desc="Try a different filter or search term." />
          )
        ) : (
          <>
            {/* Desktop / tablet table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/80 text-[11px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-3 py-3">Source</th>
                    <th className="px-3 py-3">Subject</th>
                    <th className="px-3 py-3">Received</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="w-12 px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((l) => (
                    <tr
                      key={l.id}
                      onClick={() => setOpenId(l.id)}
                      className={cn(
                        "cursor-pointer transition hover:bg-slate-50",
                        l.status === "new" && "bg-amber-50/40",
                      )}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={l.name} />
                          <div className="min-w-0">
                            <p className={cn("truncate", l.status === "new" ? "font-bold" : "font-semibold")}>
                              {l.name}
                            </p>
                            <p className="truncate text-xs text-slate-500">{l.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <LeadSourceBadge s={l.source} />
                      </td>
                      <td className="max-w-[280px] truncate px-3 py-3.5 text-slate-600">{l.subject || "—"}</td>
                      <td className="px-3 py-3.5 whitespace-nowrap text-slate-500">{formatDateTime(l.created_at)}</td>
                      <td className="px-3 py-3.5">
                        <LeadStatusBadge s={l.status} />
                      </td>
                      <td className="px-5 py-3.5 text-slate-400">
                        <IconChevronRight />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="divide-y divide-slate-100 md:hidden">
              {rows.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(l.id)}
                    className={cn(
                      "flex w-full items-start gap-3 p-4 text-left",
                      l.status === "new" && "bg-amber-50/40",
                    )}
                  >
                    <Avatar name={l.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-semibold">{l.name}</p>
                        <span className="shrink-0 text-[11px] text-slate-400">{formatDateTime(l.created_at)}</span>
                      </div>
                      <p className="truncate text-sm text-slate-600">{l.subject || l.email}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <LeadSourceBadge s={l.source} />
                        <LeadStatusBadge s={l.status} />
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {!loading && !error && (
          <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
            Showing {rows.length} of {list.length} leads
          </div>
        )}
      </Card>

      {/* ================= Detail drawer ================= */}
      <div
        onClick={() => setOpenId(null)}
        className={cn(
          "fixed inset-0 z-[1000] bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        aria-hidden={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-[1001] flex w-full flex-col overscroll-contain bg-[#FAF9F6] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "sm:inset-y-3 sm:right-3 sm:max-w-[460px] sm:rounded-2xl",
          open ? "translate-x-0" : "translate-x-[110%]",
        )}
      >
        {open && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar name={open.name} className="size-11 text-sm" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{open.name}</p>
                  <p className="truncate text-xs text-slate-500">{open.email}</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpenId(null)} aria-label="Close" className={btn.icon}>
                <IconX />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <div className="flex flex-wrap gap-2">
                <LeadSourceBadge s={open.source} />
                <LeadStatusBadge s={open.status} />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${open.email}?subject=${encodeURIComponent(`Re: ${open.subject ?? "Your enquiry"}`)}`}
                  className={btn.secondary}
                >
                  <IconMail /> Email
                </a>
                {open.phone ? (
                  <a href={`tel:${open.phone.replace(/\s/g, "")}`} className={btn.secondary}>
                    <IconPhone /> Call
                  </a>
                ) : (
                  <span className={cn(btn.secondary, "pointer-events-none opacity-50")}>
                    <IconPhone /> No phone
                  </span>
                )}
              </div>

              <dl className="divide-y divide-slate-100 rounded-xl border border-slate-200 text-sm">
                {details
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 px-4 py-3">
                      <dt className="shrink-0 text-slate-500">{k}</dt>
                      <dd className="text-right font-medium break-all">{v}</dd>
                    </div>
                  ))}
              </dl>

              {(open.subject || open.message) && (
                <div>
                  {open.subject && <p className="mb-1.5 text-sm font-semibold">{open.subject}</p>}
                  {open.message && (
                    <p className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed whitespace-pre-line text-slate-700">
                      {open.message}
                    </p>
                  )}
                </div>
              )}

              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">Status</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["new", "contacted", "closed"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => open.status !== s && patch(open.id, { status: s }, `Marked as ${s}`)}
                      className={cn(
                        "h-10 rounded-xl border text-sm font-medium capitalize transition",
                        open.status === s
                          ? "border-accent bg-accent/8 text-accent"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50",
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="note" className="mb-2 block text-sm font-medium text-slate-700">
                  Internal note <span className="font-normal text-slate-400">(only admins see this)</span>
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Called, site visit booked for Monday"
                  className={cn(field, "h-auto resize-none py-2.5")}
                />
                {note !== (open.note ?? "") && (
                  <button
                    type="button"
                    onClick={saveNote}
                    disabled={savingNote}
                    className={cn(btn.secondary, "mt-2 h-9")}
                  >
                    {savingNote ? "Saving…" : "Save note"}
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-2 border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={remove}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition",
                  confirmDelete
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-red-200 text-red-600 hover:bg-red-50",
                )}
              >
                <IconTrash /> {confirmDelete ? "Confirm" : "Delete"}
              </button>
              <button type="button" onClick={() => setOpenId(null)} className={cn(btn.primary, "flex-1")}>
                Done
              </button>
            </div>
          </>
        )}
      </aside>

      <Toast toast={toast} />
    </>
  );
}
