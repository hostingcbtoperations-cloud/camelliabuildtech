"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { DEFAULT_SECTIONS, ROLE_LABEL, SECTIONS, type AdminRole, type SectionKey } from "@/lib/admin/roles";

type Member = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  access: SectionKey[];
  active: boolean;
  last_sign_in_at: string | null;
};

const field =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-accent disabled:opacity-60";
const card = "rounded-2xl border border-slate-200 bg-[#FAF9F6] p-5";
const small =
  "h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium transition hover:bg-slate-100 disabled:opacity-50";

async function call(method: string, body?: unknown) {
  const res = await fetch("/api/admin/users", {
    method,
    cache: "no-store",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? json.message ?? "Something went wrong");
  return json;
}

/** Tick boxes for the sections a user can open. */
function AccessBoxes({ value, onChange }: { value: SectionKey[]; onChange: (v: SectionKey[]) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">What can this user open?</legend>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {SECTIONS.map((s) => (
          <label key={s.key} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
            <input
              type="checkbox"
              className="size-4 shrink-0 accent-accent"
              checked={value.includes(s.key)}
              onChange={(e) => onChange(e.target.checked ? [...value, s.key] : value.filter((k) => k !== s.key))}
            />
            {s.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function UsersManager({ meId }: { meId: string }) {
  const [users, setUsers] = useState<Member[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [resetId, setResetId] = useState<string | null>(null);
  const [newPass, setNewPass] = useState("");
  const [newRole, setNewRole] = useState<AdminRole>("seo");
  const [newAccess, setNewAccess] = useState<SectionKey[]>(DEFAULT_SECTIONS);
  const [accessId, setAccessId] = useState<string | null>(null);
  const [editAccess, setEditAccess] = useState<SectionKey[]>([]);

  const load = useCallback(
    () =>
      call("GET")
        .then((j) => setUsers(j.users))
        .catch((e: Error) => {
          setUsers((u) => u ?? []);
          setMsg({ ok: false, text: e.message });
        }),
    [],
  );
  useEffect(() => {
    void load();
  }, [load]);

  async function run(method: string, body: unknown, done: string) {
    setBusy(true);
    setMsg(null);
    try {
      await call(method, body);
      setMsg({ ok: true, text: done });
      await load();
      return true;
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = { ...Object.fromEntries(new FormData(form)), role: newRole, access: newRole === "seo" ? newAccess : undefined };
    if (await run("POST", body, "User added. They can log in now.")) {
      form.reset();
      setNewRole("seo");
      setNewAccess(DEFAULT_SECTIONS);
    }
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault();
    if (await run("PATCH", { id: resetId, password: newPass }, "Password changed.")) {
      setResetId(null);
      setNewPass("");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Users</h1>
        <p className="mt-1 text-sm text-slate-500">Add team members and choose what they can open.</p>
      </div>

      <form onSubmit={add} className={card}>
        <h2 className="mb-4 font-semibold">Add new user</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <label className="space-y-1.5 text-sm">
            <span>Name</span>
            <input name="name" required minLength={2} maxLength={80} className={field} />
          </label>
          <label className="space-y-1.5 text-sm">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="off" className={field} />
          </label>
          <label className="space-y-1.5 text-sm">
            <span>Password (min 10 characters)</span>
            <input name="password" type="password" required minLength={10} maxLength={72} autoComplete="new-password" className={field} />
          </label>
          <label className="space-y-1.5 text-sm">
            <span>Role</span>
            <select value={newRole} onChange={(e) => setNewRole(e.target.value as AdminRole)} className={field}>
              <option value="seo">{ROLE_LABEL.seo}</option>
              <option value="master">{ROLE_LABEL.master}</option>
            </select>
          </label>
        </div>
        <div className="mt-5">
          {newRole === "seo" ? (
            <AccessBoxes value={newAccess} onChange={setNewAccess} />
          ) : (
            <p className="text-sm text-slate-500">Master Admin can open everything, including Users and Activity Log.</p>
          )}
        </div>
        <button disabled={busy || (newRole === "seo" && newAccess.length === 0)} className="mt-4 h-11 rounded-xl bg-accent px-5 text-sm font-semibold text-white disabled:opacity-50">
          {busy ? "Saving…" : "Add user"}
        </button>
      </form>

      {msg && (
        <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>
          {msg.text}
        </p>
      )}

      <ul className="space-y-3">
        {!users && <li className="text-sm text-slate-500">Loading…</li>}
        {users?.map((u) => (
          <li key={u.id} className={card}>
            <div className="flex flex-wrap items-center gap-3">
              <div className="min-w-0 flex-1 basis-56">
                <p className="truncate font-semibold">
                  {u.name || u.email.split("@")[0]}
                  {u.id === meId && " (you)"}
                  {!u.active && <span className="ml-2 text-xs font-medium text-red-600">Deactivated</span>}
                </p>
                <p className="truncate text-sm text-slate-500">{u.email}</p>
                <p className="text-xs text-slate-500">
                  Last login: {u.last_sign_in_at ? new Date(u.last_sign_in_at).toLocaleString("en-IN") : "never"}
                </p>
              </div>
              <select
                aria-label={`Role for ${u.email}`}
                value={u.role}
                disabled={busy || u.id === meId}
                onChange={(e) => void run("PATCH", { id: u.id, role: e.target.value }, "Role changed.")}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs disabled:opacity-60"
              >
                <option value="seo">{ROLE_LABEL.seo}</option>
                <option value="master">{ROLE_LABEL.master}</option>
              </select>
              {u.role === "seo" && u.id !== meId && (
                <button type="button" disabled={busy} className={small} onClick={() => { setEditAccess(u.access); setAccessId(accessId === u.id ? null : u.id); }}>
                  Edit access
                </button>
              )}
              <button type="button" disabled={busy} className={small} onClick={() => { setNewPass(""); setResetId(resetId === u.id ? null : u.id); }}>
                Change password
              </button>
              {u.id !== meId && (
                <button
                  type="button"
                  disabled={busy}
                  className={small}
                  onClick={() => void run("PATCH", { id: u.id, active: !u.active }, u.active ? "User deactivated." : "User activated.")}
                >
                  {u.active ? "Deactivate" : "Activate"}
                </button>
              )}
            </div>
            {accessId === u.id && u.role === "seo" && (
              <div className="mt-4">
                <AccessBoxes value={editAccess} onChange={setEditAccess} />
                <button
                  type="button"
                  disabled={busy || editAccess.length === 0}
                  className="mt-3 h-11 rounded-xl bg-accent px-4 text-sm font-semibold text-white disabled:opacity-50"
                  onClick={async () => {
                    if (await run("PATCH", { id: u.id, access: editAccess }, "Access saved.")) setAccessId(null);
                  }}
                >
                  Save access
                </button>
              </div>
            )}
            {resetId === u.id && (
              <form onSubmit={savePassword} className="mt-4 flex flex-wrap gap-2">
                <input
                  type="password"
                  aria-label="New password"
                  placeholder="New password (min 10 characters)"
                  required
                  minLength={10}
                  maxLength={72}
                  autoComplete="new-password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className={`${field} max-w-xs`}
                />
                <button disabled={busy} className="h-11 rounded-xl bg-accent px-4 text-sm font-semibold text-white disabled:opacity-50">
                  Save
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
