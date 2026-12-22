"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ROLE_LABEL, type AdminRole } from "@/lib/admin/roles";

type Member = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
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

export default function UsersManager({ meId }: { meId: string }) {
  const [users, setUsers] = useState<Member[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [resetId, setResetId] = useState<string | null>(null);
  const [newPass, setNewPass] = useState("");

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
    if (await run("POST", Object.fromEntries(new FormData(form)), "User added. They can log in now.")) form.reset();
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
            <select name="role" defaultValue="seo" className={field}>
              <option value="seo">{ROLE_LABEL.seo}</option>
              <option value="master">{ROLE_LABEL.master}</option>
            </select>
          </label>
        </div>
        <button disabled={busy} className="mt-4 h-11 rounded-xl bg-accent px-5 text-sm font-semibold text-white disabled:opacity-50">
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
