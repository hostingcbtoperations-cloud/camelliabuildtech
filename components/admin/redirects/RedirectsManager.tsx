"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge, btn, Card, field, labelCls, Tabs } from "../ui";
import { api, Toast, useToast } from "../Toast";
import { IconExternal, IconTrash } from "../icons";
import {
  normalizeDestination,
  normalizeSource,
  REDIRECT_CODE_LABEL,
  REDIRECT_CODES,
  validateRedirect,
  type RedirectCode,
  type RedirectRow,
} from "@/lib/redirects";

type Filter = "all" | "on" | "off" | "auto";
type Draft = { source: string; destination: string; status_code: RedirectCode; note: string };
const emptyDraft: Draft = { source: "", destination: "", status_code: 301, note: "" };

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });


/* ---------------- form fields (add + edit dono me) ---------------- */
function RedirectFields({ value, onChange }: { value: Draft; onChange: (d: Draft) => void }) {
  const src = normalizeSource(value.source);
  const dst = normalizeDestination(value.destination);
  const problem = value.source && value.destination ? validateRedirect(src, dst) : null;

  
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div>
          <label className={labelCls}>Old URL</label>
          <input
            value={value.source}
            onChange={(e) => onChange({ ...value, source: e.target.value })}
            placeholder="/services/old-page or https://www.camelliabuildtech.com/old-page"
            className={field}
          />
        </div>
        <div className="hidden items-end pb-2.5 text-xl text-slate-400 md:flex">→</div>
        <div>
          <label className={labelCls}>Target URL</label>
          <input
            value={value.destination}
            onChange={(e) => onChange({ ...value, destination: e.target.value })}
            placeholder="/services/new-page"
            className={field}
          />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-[220px_1fr]">
        <div>
          <label className={labelCls}>Type</label>
          <select
            value={value.status_code}
            onChange={(e) => onChange({ ...value, status_code: Number(e.target.value) as RedirectCode })}
            className={field}
          >
            {REDIRECT_CODES.map((c) => (
              <option key={c} value={c}>
                {REDIRECT_CODE_LABEL[c]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>
            Note <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            value={value.note}
            onChange={(e) => onChange({ ...value, note: e.target.value })}
            placeholder="e.g. Old site URL, Google Search Console 404"
            className={field}
          />
        </div>
      </div>
      {value.source && (
        <p className={cn("text-xs", problem ? "text-red-600" : "text-slate-500")}>
          {problem ? `✖ ${problem}` : <>Will be saved as: <code>{src}</code> → <code>{dst || "…"}</code></>}
        </p>
      )}
    </div>
  );
}

/* ---------------- main ---------------- */
export default function RedirectsManager({ initial }: { initial: RedirectRow[] }) {
  const [rows, setRows] = useState<RedirectRow[]>(initial);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [adding, setAdding] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulk, setBulk] = useState("");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [editId, setEditId] = useState<string | null>(null);
  const [edit, setEdit] = useState<Draft>(emptyDraft);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [toast, showToast] = useToast();

  const counts = useMemo(
    () => ({
      all: rows.length,
      on: rows.filter((r) => r.enabled).length,
      off: rows.filter((r) => !r.enabled).length,
      auto: rows.filter((r) => r.auto).length,
    }),
    [rows],
  );

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === "on" && !r.enabled) return false;
      if (filter === "off" && r.enabled) return false;
      if (filter === "auto" && !r.auto) return false;
      if (!s) return true;
      return [r.source, r.destination, r.note ?? ""].some((x) => x.toLowerCase().includes(s));
    });
  }, [rows, q, filter]);

  const upsertLocal = (r: RedirectRow) =>
    setRows((all) => {
      const i = all.findIndex((x) => x.id === r.id || x.source === r.source);
      if (i === -1) return [r, ...all];
      const next = [...all];
      next[i] = r;
      return next;
    });

  /* ---- add ---- */
  const add = async () => {
    setAdding(true);
    try {
      const res = await api<{ data: RedirectRow }>("/api/admin/redirects", {
        method: "POST",
        body: JSON.stringify(draft),
      });
      upsertLocal(res.data);
      setDraft(emptyDraft);
      showToast("Redirect added — live within 1 minute");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", "error");
    } finally {
      setAdding(false);
    }
  };

  /* ---- bulk: har line "old, new" ya "old -> new" ya tab ---- */
  const bulkItems = useMemo(
    () =>
      bulk
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
          const [source = "", destination = ""] = l.split(/\s*(?:,|\t|->|→|\s{2,})\s*/);
          return { source, destination, status_code: 301 };
        }),
    [bulk],
  );

  const importBulk = async () => {
    setAdding(true);
    try {
      const res = await api<{ data: RedirectRow[]; errors?: string[] }>("/api/admin/redirects", {
        method: "POST",
        body: JSON.stringify({ items: bulkItems }),
      });
      res.data.forEach(upsertLocal);
      setBulk("");
      setBulkOpen(false);
      const skipped = res.errors?.length ?? 0;
      showToast(`${res.data.length} redirects saved${skipped ? ` · ${skipped} skipped` : ""}`);
      if (skipped) console.warn("Skipped lines:\n" + res.errors?.join("\n"));
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Import failed", "error");
    } finally {
      setAdding(false);
    }
  };

  /* ---- edit / toggle / delete ---- */
  const patch = async (id: string, body: Partial<Draft & { enabled: boolean }>, msg = "Saved") => {
    try {
      const res = await api<{ data: RedirectRow }>(`/api/admin/redirects/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      upsertLocal(res.data);
      showToast(msg);
      return true;
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", "error");
      return false;
    }
  };

  const startEdit = (r: RedirectRow) => {
    setEditId(r.id);
    setEdit({ source: r.source, destination: r.destination, status_code: r.status_code, note: r.note ?? "" });
  };

  const remove = async (id: string) => {
    if (confirmDel !== id) {
      setConfirmDel(id);
      setTimeout(() => setConfirmDel((c) => (c === id ? null : c)), 4000);
      return;
    }
    try {
      await api(`/api/admin/redirects/${id}`, { method: "DELETE" });
      setRows((all) => all.filter((r) => r.id !== id));
      showToast("Deleted");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed", "error");
    }
    setConfirmDel(null);
  };

  const draftOk =
    !!draft.source &&
    !!draft.destination &&
    !validateRedirect(normalizeSource(draft.source), normalizeDestination(draft.destination));

  return (
    <>
      {/* ---------- header ---------- */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-tight font-bold tracking-[-0.04em] sm:text-[28px]">Redirects</h1>
          <p className="text-sm text-slate-500">
            Send old or broken URLs to the right page. Wildcards work too: <code>/blog/old/*</code> →{" "}
            <code>/insights/*</code>
          </p>
        </div>
        <button type="button" onClick={() => setBulkOpen((v) => !v)} className={btn.secondary}>
          {bulkOpen ? "Close bulk import" : "Bulk import"}
        </button>
      </div>

      {/* ---------- add ---------- */}
      <Card className="mb-5 space-y-4 p-5">
        {bulkOpen ? (
          <>
            <div>
              <label className={labelCls}>
                One redirect per line: <code>old-url, new-url</code>{" "}
                <span className="font-normal text-slate-400">(you can paste from Excel too)</span>
              </label>
              <textarea
                value={bulk}
                onChange={(e) => setBulk(e.target.value)}
                rows={8}
                spellCheck={false}
                placeholder={"/services/old-one, /services/new-one\n/blog/old-post, /blog/new-post"}
                className={cn(field, "h-auto py-3 font-mono text-[12.5px]")}
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">{bulkItems.length} lines · all 301 permanent</span>
              <button
                type="button"
                onClick={importBulk}
                disabled={adding || !bulkItems.length}
                className={btn.primary}
              >
                {adding ? "Importing…" : `Import ${bulkItems.length || ""}`}
              </button>
            </div>
          </>
        ) : (
          <>
            <RedirectFields value={draft} onChange={setDraft} />
            <div className="flex justify-end">
              <button type="button" onClick={add} disabled={adding || !draftOk} className={btn.primary}>
                {adding ? "Adding…" : "+ Add redirect"}
              </button>
            </div>
          </>
        )}
      </Card>

      {/* ---------- list ---------- */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">
          <Tabs<Filter>
            value={filter}
            onChange={setFilter}
            items={[
              { value: "all", label: `All ${counts.all}` },
              { value: "on", label: `Active ${counts.on}` },
              { value: "off", label: `Off ${counts.off}` },
              { value: "auto", label: `Auto ${counts.auto}` },
            ]}
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search URLs…"
            className={cn(field, "ml-auto max-w-[320px]")}
          />
        </div>

        {list.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-500">
            {rows.length ? "No matching redirects" : "No redirects yet — add one above."}
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {list.map((r) =>
              editId === r.id ? (
                <li key={r.id} className="space-y-3 bg-slate-50/60 p-4">
                  <RedirectFields value={edit} onChange={setEdit} />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditId(null)} className={btn.secondary}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      className={btn.primary}
                      onClick={async () => {
                        if (await patch(r.id, edit)) setEditId(null);
                      }}
                    >
                      Save
                    </button>
                  </div>
                </li>
              ) : (
                <li key={r.id} className={cn("flex flex-wrap items-center gap-4 p-4", !r.enabled && "opacity-55")}>
                  {/* on/off */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={r.enabled}
                    title={r.enabled ? "Turn off" : "Turn on"}
                    onClick={() => patch(r.id, { enabled: !r.enabled }, r.enabled ? "Turned off" : "Turned on")}
                    className={cn(
                      "relative h-6 w-11 shrink-0 rounded-full transition",
                      r.enabled ? "bg-emerald-500" : "bg-slate-300",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 size-5 rounded-full bg-[#FAF9F6] shadow transition-all",
                        r.enabled ? "left-[22px]" : "left-0.5",
                      )}
                    />
                  </button>

                  {/* urls */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-[13px] text-slate-900">{r.source}</p>
                    <p className="truncate font-mono text-[13px] text-slate-500">→ {r.destination}</p>
                    {r.note && <p className="mt-0.5 truncate text-xs text-slate-400">{r.note}</p>}
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge tone={r.status_code === 301 || r.status_code === 308 ? "green" : "amber"}>
                      {r.status_code}
                    </Badge>
                    {r.auto && <Badge tone="violet">auto</Badge>}
                  </div>
                  <span className="hidden w-[120px] text-right text-xs text-slate-400 lg:block">
                    {fmt(r.updated_at)}
                  </span>

                  {/* actions */}
                  <div className="flex items-center gap-1.5">
                    <a
                      href={r.source.replace(/\/\*$/, "")}
                      target="_blank"
                      rel="noreferrer"
                      title="Test: open the old URL"
                      className={btn.icon}
                    >
                      <IconExternal width={15} height={15} />
                    </a>
                    <button type="button" onClick={() => startEdit(r)} className={btn.secondary}>
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(r.id)}
                      title="Delete"
                      className={cn(
                        "inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-semibold transition",
                        confirmDel === r.id
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-red-200 text-red-600 hover:bg-red-50",
                      )}
                    >
                      <IconTrash width={15} height={15} />
                      {confirmDel === r.id && "Sure?"}
                    </button>
                  </div>
                </li>
              ),
            )}
          </ul>
        )}
      </Card>

      <Toast toast={toast} />
    </>
  );
}
