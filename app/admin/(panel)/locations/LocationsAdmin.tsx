"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Inquiry, Level, LocationRow } from "@/app/locations/_data/db";
import { plural, short, slugify } from "@/app/locations/_data/helpers";
import { baseContent, PAGE_NAMES, TOKEN_HELP, type Content, type PageKind, type Tokens } from "@/app/locations/_data/page-content";
import ContentEditor from "./ContentEditor";

const API = "/api/admin/locations";
const KEY = "locations-admin-key";

const BTN = "px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0295f6]";
const PRIMARY = `${BTN} bg-[#0295f6] text-white hover:bg-black`;
const PLAIN = `${BTN} border border-black/25 bg-white text-black hover:border-black`;
const INPUT = "mt-1.5 block w-full border border-black/25 bg-white px-3 py-2.5 text-[15px] text-black focus:border-[#0295f6] focus:outline-none focus:ring-1 focus:ring-[#0295f6]";

const readKey = () => {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
const storeKey = (value: string) => {
  try {
    if (value) sessionStorage.setItem(KEY, value);
    else sessionStorage.removeItem(KEY);
  } catch {}
};

/** Makes a photo web-sized (at most 1920px wide, WebP) before it is sent. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new Error(`${file.name} is not a photo this browser can read. Use JPG, PNG or WebP.`);
  const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((done, fail) =>
    canvas.toBlob((blob) => (blob ? done(blob) : fail(new Error(`Could not read ${file.name}.`))), "image/webp", 0.82),
  );
}

type Editing = { row: LocationRow | null; level: Level };

export default function LocationsAdmin() {
  const [adminKey, setAdminKey] = useState("");
  const [status, setStatus] = useState<"loading" | "locked" | "ready" | "failed">("loading");
  const [rows, setRows] = useState<LocationRow[]>([]);
  const [path, setPath] = useState<string[]>([]); // [countryId, stateId]
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Editing | null>(null);
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [content, setContent] = useState<Partial<Record<PageKind, Content>>>({}); // texts by kind of page
  const [pages, setPages] = useState<PageKind | null>(null); // Page Content tab: which kind is open
  const [pageRow, setPageRow] = useState<string | null>(null); // one location whose page is being edited
  const unsaved = useRef(false);
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null); // null: showing locations

  const call = useCallback(async (key: string, method: string, body?: object, search = "") => {
    const res = await fetch(API + search, {
      method,
      headers: { "Content-Type": "application/json", "x-locations-key": key },
      body: body && JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error ?? "Something went wrong. Try again."), { status: res.status });
    return data;
  }, []);

  const upload = useCallback(async (key: string, file: File, name: string): Promise<string> => {
    const body = new FormData();
    body.set("file", await shrink(file), "photo");
    body.set("name", name);
    const res = await fetch(`${API}/upload`, { method: "POST", headers: { "x-locations-key": key }, body });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error ?? "Could not upload the photo."), { status: res.status });
    return data.url;
  }, []);

  const load = useCallback(
    async (key: string) => {
      try {
        const data = await call(key, "GET");
        setRows(data.rows);
        setContent(data.content ?? {});
        setAdminKey(key);
        storeKey(key);
        setMessage(null);
        setStatus("ready");
      } catch (e) {
        const err = e as Error & { status?: number };
        if (err.status === 401) {
          storeKey("");
          setStatus("locked");
          setMessage(key ? { text: "That key did not work.", bad: true } : null);
        } else {
          setStatus("failed");
          setMessage({ text: err.message, bad: true });
        }
      }
    },
    [call],
  );

  useEffect(() => {
    load(readKey());
  }, [load]);

  const byId = useMemo(() => new Map(rows.map((r) => [r.id, r])), [rows]);
  const childCount = useMemo(() => {
    const n = new Map<string, number>();
    for (const r of rows) if (r.parent_id) n.set(r.parent_id, (n.get(r.parent_id) ?? 0) + 1);
    return n;
  }, [rows]);

  const trail = path.map((id) => byId.get(id)).filter((r): r is LocationRow => Boolean(r));
  const parent = trail[trail.length - 1] ?? null;
  const level: Level = (["country", "state", "city"] as const)[trail.length] ?? "city";
  const region = (trail[0]?.region_label || "State").toLowerCase();
  const regions = (trail[0]?.region_label_plural || "States").toLowerCase();
  const place = (trail[0]?.place_label || "City").toLowerCase();
  const one = { country: "country", state: region, city: place }[level];
  const many = { country: "countries", state: regions, city: plural(place) }[level];

  const visible = rows
    .filter((r) => r.parent_id === (parent?.id ?? null))
    .filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name));

  /** Asks before leaving texts that are not saved yet. */
  const leave = () => {
    if (unsaved.current && !window.confirm("You have unsaved changes. Leave without saving?")) return false;
    unsaved.current = false;
    return true;
  };

  const go = (next: string[]) => {
    if (!leave()) return;
    setPageRow(null);
    setPath(next);
    setQuery("");
    setEditing(null);
    setMessage(null);
  };

  const pageTarget = pageRow ? byId.get(pageRow) : undefined;

  /** The same names the website uses for {place}, {name} and so on. */
  const tokensOf = (row: LocationRow): Tokens => {
    const c = trail[0] ?? row;
    const country = short(c.in_sentence || c.name);
    const common = {
      country,
      adjective: c.adjective || c.name,
      codes: c.codes || "Local building codes and standards",
      regions: c.region_label_plural || "States",
      places: plural(c.place_label || "City"),
    };
    if (row.level === "country") return { ...common, place: c.in_sentence || c.name, name: country };
    if (row.level === "state") return { ...common, place: row.name, name: row.name, state: row.name };
    return { ...common, place: `${row.name}, ${trail[1]?.abbr || trail[1]?.name}`, name: row.name, state: trail[1]?.name ?? "" };
  };

  const urlOf = (row: LocationRow) => ["/locations", ...trail.map((t) => t.slug), row.slug].join("/");

  async function run(work: () => Promise<string>) {
    setBusy(true);
    setMessage(null);
    try {
      setMessage({ text: await work() });
      return true;
    } catch (e) {
      const err = e as Error & { status?: number };
      if (err.status === 401) setStatus("locked");
      setMessage({ text: err.message, bad: true });
      return false;
    } finally {
      setBusy(false);
    }
  }

  const put = (row: LocationRow) => setRows((all) => [...all.filter((r) => r.id !== row.id), row]);

  async function save(values: Record<string, unknown>) {
    const current = editing?.row;
    const ok = await run(async () => {
      const { row } = current
        ? await call(adminKey, "PATCH", { ...values, id: current.id })
        : await call(adminKey, "POST", {
            ...values,
            parent_id: parent?.id ?? null,
            sort_order: Math.max(0, ...rows.filter((r) => r.parent_id === (parent?.id ?? null)).map((r) => r.sort_order)) + 10,
          });
      put(row);
      return current ? `${row.name} updated.` : `${row.name} added.`;
    });
    if (ok) setEditing(null);
  }

  /** Many photos at once: "texas.jpg" goes to Texas, "new-york.png" to New York. */
  const uploadMany = (files: File[]) =>
    run(async () => {
      const here = new Map(rows.filter((x) => x.parent_id === (parent?.id ?? null)).map((x) => [x.slug, x]));
      const missed: string[] = [];
      let done = 0;
      for (const file of files) {
        const row = here.get(slugify(file.name.replace(/\.[^.]+$/, "")));
        if (!row) {
          missed.push(file.name);
          continue;
        }
        setMessage({ text: `Uploading ${row.name}, ${done + missed.length + 1} of ${files.length}` });
        put((await call(adminKey, "PATCH", { id: row.id, image: await upload(adminKey, file, row.slug) })).row);
        done++;
      }
      return `${done} photo${done === 1 ? "" : "s"} added.${missed.length ? ` No ${one} here matches: ${missed.join(", ")}. Name each file like the end of its URL.` : ""}`;
    });

  const toggle = (row: LocationRow) =>
    run(async () => {
      put((await call(adminKey, "PATCH", { id: row.id, published: !row.published })).row);
      return row.published ? `${row.name} is hidden from the website.` : `${row.name} is live.`;
    });

  function remove(row: LocationRow) {
    const kids = rows.filter((r) => r.parent_id === row.id);
    const total = kids.length + kids.reduce((n, k) => n + (childCount.get(k.id) ?? 0), 0);
    const extra = total ? ` and the ${total} location${total === 1 ? "" : "s"} under it` : "";
    if (!window.confirm(`Delete ${row.name}${extra}? This cannot be undone. To take it off the website for now, use Hide instead.`)) return;
    run(async () => {
      await call(adminKey, "DELETE", undefined, `?id=${row.id}`);
      const gone = new Set([row.id, ...kids.map((k) => k.id)]);
      setRows((all) => all.filter((r) => !gone.has(r.id) && !(r.parent_id && gone.has(r.parent_id))));
      return `${row.name} deleted.`;
    });
  }

  const notice = message?.text && (
    <p role={message.bad ? "alert" : "status"} className={`mb-5 border-l-4 bg-white px-4 py-3 text-sm ${message.bad ? "border-red-600 text-red-800" : "border-[#0295f6] text-black"}`}>
      {message.text}
    </p>
  );

  const showInquiries = () =>
    run(async () => {
      setInquiries((await call(adminKey, "GET", undefined, "?view=inquiries")).inquiries);
      return "";
    });

  if (status !== "ready") {
    return (
      <Shell>
        {status === "loading" && <p className="text-black/65">Loading locations…</p>}
        {status === "failed" && (
          <>
            {notice}
            <button type="button" className={PRIMARY} onClick={() => { setStatus("loading"); load(readKey()); }}>Try Again</button>
          </>
        )}
        {status === "locked" && (
          <form
            className="max-w-sm"
            onSubmit={(e) => {
              e.preventDefault();
              load(String(new FormData(e.currentTarget).get("key")));
            }}
          >
            {notice}
            <label className="text-sm font-semibold">
              Admin key
              <input name="key" type="password" required autoComplete="current-password" className={INPUT} />
            </label>
            <p className="mt-2 text-sm text-black/65">This is LOCATIONS_ADMIN_KEY from the site settings.</p>
            <button className={`${PRIMARY} mt-5`}>Open Locations</button>
          </form>
        )}
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mb-7 flex gap-6 border-b border-black/15 text-[15px] font-semibold">
        {([["Locations", !pages && !inquiries], ["Page Content & SEO", !!pages], ["Inquiries", !!inquiries]] as const).map(([name, on]) => (
          <button
            key={name}
            type="button"
            aria-pressed={on}
            disabled={busy}
            onClick={() => {
              if (on || !leave()) return;
              setMessage(null);
              setPages(name === "Page Content & SEO" ? "index" : null);
              setInquiries(null);
              if (name === "Inquiries") showInquiries();
            }}
            className={`-mb-px border-b-2 pb-3 ${on ? "border-[#0295f6]" : "border-transparent text-black/60 hover:text-black"}`}
          >
            {name}
          </button>
        ))}
      </div>
      {pages ? (
        <>
          <div className="mb-5 flex flex-wrap gap-2">
            {(Object.keys(PAGE_NAMES) as PageKind[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={pages === k}
                onClick={() => {
                  if (pages === k || !leave()) return;
                  setMessage(null);
                  setPages(k);
                }}
                className={`${BTN} border ${pages === k ? "border-black bg-black text-white" : "border-black/25 bg-white hover:border-black"}`}
              >
                {PAGE_NAMES[k]}
              </button>
            ))}
          </div>
          {notice}
          <ContentEditor
            key={pages}
            kind={pages}
            base={baseContent(pages, content)}
            saved={content[pages] ?? {}}
            single={pages === "index"}
            path={{ index: "/locations", country: "/locations/usa", state: "/locations/usa/texas", city: "/locations/usa/texas/austin" }[pages]}
            tokenHelp={pages === "index" ? undefined : TOKEN_HELP[pages]}
            busy={busy}
            viewUrl={pages === "index" ? "/locations" : undefined}
            upload={(file, name) => upload(adminKey, file, name)}
            onDirty={(on) => { unsaved.current = on; }}
            onSave={(changes) =>
              run(async () => {
                const saved = await call(adminKey, "PUT", { page: pages, content: changes });
                setContent((all) => ({ ...all, [pages]: saved.content }));
                return `${PAGE_NAMES[pages]} updated.`;
              })
            }
          />
        </>
      ) : inquiries ? (
        <>
          {notice}
          <InquiryList inquiries={inquiries} />
        </>
      ) : (
      <>
      <nav aria-label="Location level" className="mb-6 flex flex-wrap items-center gap-2 text-[15px]">
        {[{ id: "", name: "All countries" }, ...trail].map((t, i) => (
          <span key={t.id} className="flex items-center gap-2">
            {i > 0 && <span className="text-black/35" aria-hidden="true">/</span>}
            {i === trail.length ? (
              <strong aria-current="page">{t.name}</strong>
            ) : (
              <button type="button" onClick={() => go(path.slice(0, i))} className="font-medium text-[#0069b4] hover:underline">{t.name}</button>
            )}
          </span>
        ))}
      </nav>

      {pageTarget ? (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold tracking-[-0.03em]">Page of {pageTarget.name}</h2>
            <button type="button" className={PLAIN} onClick={() => { if (leave()) { setPageRow(null); setMessage(null); } }}>Back to List</button>
          </div>
          {notice}
          <ContentEditor
            key={pageTarget.id}
            kind={level}
            base={baseContent(level, content, true)}
            saved={pageTarget.content ?? {}}
            tokens={tokensOf(pageTarget)}
            single
            path={urlOf(pageTarget)}
            busy={busy}
            viewUrl={pageTarget.published && trail.every((t) => t.published) ? urlOf(pageTarget) : undefined}
            upload={(file, name) => upload(adminKey, file, `${pageTarget.slug}-${name}`)}
            onDirty={(on) => { unsaved.current = on; }}
            onSave={(changes) =>
              run(async () => {
                put((await call(adminKey, "PATCH", { id: pageTarget.id, content: changes })).row);
                return `The page of ${pageTarget.name} is updated.`;
              })
            }
          />
        </>
      ) : (
      <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${many}`}
          aria-label={`Search ${many}`}
          className={`${INPUT} !mt-0 sm:!w-72`}
        />
        <div className="flex flex-wrap gap-3">
          {parent && (
            <button type="button" className={PLAIN} disabled={busy} onClick={() => { go(path.slice(0, -1)); setPageRow(parent.id); }}>
              Edit {parent.name} Page
            </button>
          )}
          <label className={`${PLAIN} cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#0295f6] ${busy ? "pointer-events-none opacity-50" : ""}`}>
            Upload Many Photos
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              disabled={busy}
              className="sr-only"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                e.target.value = "";
                if (files.length) uploadMany(files);
              }}
            />
          </label>
          <button type="button" className={PRIMARY} onClick={() => setEditing({ row: null, level })}>
            Add {cap(one)}
          </button>
        </div>
      </div>

      {notice}

      {editing && (
        <Editor
          key={editing.row?.id ?? "new"}
          editing={editing}
          label={one}
          basePath={["/locations", ...trail.map((t) => t.slug)].join("/")}
          busy={busy}
          upload={(file, name) => upload(adminKey, file, name)}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}

      {visible.length ? (
        <ul className="list-none divide-y divide-black/10 border border-black/10 bg-white p-0">
          {visible.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
              <span className="flex h-14 w-[74px] shrink-0 items-center justify-center overflow-hidden bg-[#e3eef7] text-xs text-black/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {row.image ? <img src={row.image} alt="" loading="lazy" className="h-full w-full object-cover" /> : "No photo"}
              </span>
              <div className="min-w-[200px] flex-1">
                <span className="flex items-center gap-2.5">
                  {level === "city" ? (
                    <strong className="text-[17px] font-semibold">{row.name}</strong>
                  ) : (
                    <button type="button" onClick={() => go([...path, row.id])} className="text-left text-[17px] font-semibold hover:text-[#0069b4] hover:underline">{row.name}</button>
                  )}
                  {!row.published && <span className="bg-black/10 px-2 py-0.5 text-xs font-medium">Hidden</span>}
                </span>
                <span className="mt-0.5 block break-all text-sm text-black/60">{urlOf(row)}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                {level !== "city" && (
                  <button type="button" onClick={() => go([...path, row.id])} className="text-[#0069b4] hover:underline">
                    {level === "country" ? cap((row.region_label_plural || "States").toLowerCase()) : cap(plural(place))} ({childCount.get(row.id) ?? 0})
                  </button>
                )}
                {row.published && trail.every((t) => t.published) && (
                  <a href={urlOf(row)} target="_blank" rel="noreferrer" className="hover:underline">View</a>
                )}
                <button type="button" disabled={busy} onClick={() => { setEditing({ row, level }); window.scrollTo({ top: 0 }); }} className="hover:underline">Edit</button>
                <button type="button" disabled={busy} onClick={() => { setPageRow(row.id); setEditing(null); setMessage(null); window.scrollTo({ top: 0 }); }} className="hover:underline">Edit Page Sections</button>
                <button type="button" disabled={busy} onClick={() => toggle(row)} className="hover:underline">{row.published ? "Hide" : "Show"}</button>
                <button type="button" disabled={busy} onClick={() => remove(row)} className="text-red-700 hover:underline">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border border-black/10 bg-white px-5 py-10 text-center text-black/65">
          {query ? `No ${many} match "${query}".` : `No ${many} yet. Add the first one.`}
        </p>
      )}
      </>
      )}
      </>
      )}
    </Shell>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function InquiryList({ inquiries }: { inquiries: Inquiry[] }) {
  if (!inquiries.length)
    return <p className="border border-black/10 bg-white px-5 py-10 text-center text-black/65">No inquiries yet. They appear here when someone sends the form on a location page.</p>;
  return (
    <ul className="list-none space-y-3 p-0">
      {inquiries.map((q) => (
        <li key={q.id} className="border border-black/10 bg-white p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <strong className="text-[17px] font-semibold">{q.name}{q.company ? `, ${q.company}` : ""}</strong>
            <span className="text-sm text-black/60">{new Date(q.created_at).toLocaleString()}</span>
          </div>
          <p className="mt-1 flex flex-wrap gap-x-5 text-[15px]">
            <a href={`mailto:${q.email}`} className="text-[#0069b4] hover:underline">{q.email}</a>
            <a href={`tel:${q.phone.replace(/[^+\d]/g, "")}`} className="text-[#0069b4] hover:underline">{q.phone}</a>
          </p>
          <p className="mt-3 text-[15px] font-medium">{q.service}</p>
          <p className="mt-1 text-[15px] break-words whitespace-pre-wrap text-black/75">{q.details}</p>
          <p className="mt-3 text-sm text-black/60">Sent from {q.page}</p>
        </li>
      ))}
    </ul>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#eef2f5] px-5 py-10 text-black sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-semibold tracking-[-0.045em]">Locations</h1>
        <p className="mb-8 mt-2 text-[15px] text-black/65">Manage the location pages and read the inquiries sent from them.</p>
        {children}
      </div>
    </div>
  );
}

function Editor({
  editing,
  label,
  basePath,
  busy,
  upload,
  onSave,
  onCancel,
}: {
  editing: Editing;
  label: string;
  basePath: string;
  busy: boolean;
  upload: (file: File, name: string) => Promise<string>;
  onSave: (values: Record<string, unknown>) => void;
  onCancel: () => void;
}) {
  const { row, level } = editing;
  const [name, setName] = useState(row?.name ?? "");
  const [slug, setSlug] = useState(row?.slug ?? "");
  const finalSlug = slugify(slug || name);
  const [image, setImage] = useState(row?.image ?? "");
  const [photo, setPhoto] = useState<"idle" | "sending" | string>("idle"); // or an error message

  async function pick(file: File) {
    setPhoto("sending");
    try {
      setImage(await upload(file, finalSlug));
      setPhoto("idle");
    } catch (e) {
      setPhoto((e as Error).message);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values: Record<string, unknown> = Object.fromEntries(new FormData(e.currentTarget));
    onSave({ ...values, slug: finalSlug, published: values.published === "on" });
  }

  return (
    <form onSubmit={submit} className="mb-6 border-t-4 border-[#0295f6] bg-white p-6">
      <h2 className="mb-5 text-xl font-semibold tracking-[-0.03em]">{row ? `Edit ${row.name}` : `Add ${cap(label)}`}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" required maxLength={80} autoFocus value={name} onChange={(e) => setName(e.target.value)} className={INPUT} />
        </Field>
        <Field label="URL name" hint={`${basePath}/${finalSlug || "…"}`}>
          <input value={slug} maxLength={80} placeholder={slugify(name)} onChange={(e) => setSlug(e.target.value)} className={INPUT} />
        </Field>
        {row && finalSlug !== row.slug && (
          <p className="text-sm text-red-800 sm:col-span-2">Changing the URL name breaks existing links to this page and the pages under it.</p>
        )}
        {level === "state" && (
          <Field label="Short code" hint="Shown after city names, like Austin, TX or London, UK">
            <input name="abbr" maxLength={40} defaultValue={row?.abbr ?? ""} className={INPUT} />
          </Field>
        )}
        {level === "country" && (
          <>
            <Field label="Name in a sentence" hint='As in "AEC firms in the USA"'>
              <input name="in_sentence" maxLength={80} defaultValue={row?.in_sentence ?? ""} placeholder={name} className={INPUT} />
            </Field>
            <Field label="Adjective" hint='As in "Canadian Code Compliance"'>
              <input name="adjective" maxLength={40} defaultValue={row?.adjective ?? ""} placeholder={name} className={INPUT} />
            </Field>
            <Field label="Card text" hint="Shown on the country card. Leave empty to hide it.">
              <input name="summary" maxLength={160} defaultValue={row?.summary ?? ""} className={INPUT} />
            </Field>
            <Field label="Building codes">
              <input name="codes" maxLength={120} defaultValue={row?.codes ?? ""} placeholder="IBC, ASHRAE, NFPA and more" className={INPUT} />
            </Field>
            <Field label="Region type, one">
              <input name="region_label" maxLength={40} defaultValue={row?.region_label ?? "State"} className={INPUT} />
            </Field>
            <Field label="Region type, many">
              <input name="region_label_plural" maxLength={40} defaultValue={row?.region_label_plural ?? "States"} className={INPUT} />
            </Field>
            <Field label="Places are called" hint="City or Area">
              <input name="place_label" maxLength={40} defaultValue={row?.place_label ?? "City"} className={INPUT} />
            </Field>
            <Field label='Shown before "View All"'>
              <input name="featured_count" type="number" min={1} max={500} required defaultValue={row?.featured_count ?? 20} className={INPUT} />
            </Field>
          </>
        )}
        {row && (
          <Field label="Order" hint="Lower numbers show first">
            <input name="sort_order" type="number" min={0} max={100000} required defaultValue={row.sort_order} className={INPUT} />
          </Field>
        )}
        <div className="sm:col-span-2">
          <p className="text-sm font-semibold">Photo</p>
          <input type="hidden" name="image" value={image} />
          <div className="mt-1.5 flex flex-wrap items-center gap-4">
            <span className="flex h-[112px] w-[150px] items-center justify-center overflow-hidden bg-[#e3eef7] text-[13px] text-black/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {photo === "sending" ? "Uploading…" : image ? <img src={image} alt="Current photo" className="h-full w-full object-cover" /> : "No photo"}
            </span>
            <label className={`${PLAIN} cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#0295f6]`}>
              {image ? "Change Photo" : "Upload Photo"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (file) pick(file);
                }}
              />
            </label>
            {image && <button type="button" onClick={() => setImage("")} className="text-sm font-medium text-red-700 hover:underline">Remove</button>}
          </div>
          {photo !== "idle" && photo !== "sending" && <p role="alert" className="mt-2 text-sm text-red-800">{photo}</p>}
          <p className="mt-1.5 text-[13px] text-black/60">Shows on its card and behind its page heading. A wide photo works best. Without one, a drawing is used.</p>
        </div>
        <div className="sm:col-span-2">
          <Field
            label="Page text"
            hint={
              level === "city"
                ? "Write something specific to this city. If empty, the state's text is used."
                : "A paragraph about building in this place. Optional."
            }
          >
            <textarea name="note" rows={4} maxLength={2000} defaultValue={row?.note ?? ""} className={INPUT} />
          </Field>
        </div>
        <label className="flex items-center gap-2.5 text-[15px] font-medium sm:col-span-2">
          <input name="published" type="checkbox" defaultChecked={row?.published ?? true} className="h-4 w-4 accent-[#0295f6]" />
          Show on the website
        </label>
      </div>
      <div className="mt-6 flex gap-3">
        <button className={PRIMARY} disabled={busy || photo === "sending"}>{busy ? "Saving…" : row ? "Save Changes" : `Add ${cap(label)}`}</button>
        <button type="button" className={PLAIN} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {children}
      {hint && <span className="mt-1.5 block break-words text-[13px] font-normal text-black/60">{hint}</span>}
    </label>
  );
}