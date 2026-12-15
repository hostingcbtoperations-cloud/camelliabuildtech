"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { field } from "../ui";
import { api } from "../Toast";
import { IconChevronRight, IconImage, IconPlus, IconTrash, IconUpload } from "../icons";

/* -------------------------------------------------------------------------- */
/*  Auto form editor for any service page content (JSON from the .ts files).   */
/*  Builds inputs from the data shape:                                         */
/*   text → input / textarea · image → preview + upload · true/false → switch  */
/*   lists → add / remove / reorder / duplicate · objects → sections           */
/*  So every template (category, detail, rendering, process…) works without    */
/*  writing a separate form.                                                   */
/* -------------------------------------------------------------------------- */

export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Obj = { [k: string]: Json };
type Path = (string | number)[];

/* ---------- helpers ---------- */
export function setIn(root: Json, path: Path, value: Json): Json {
  if (!path.length) return value;
  const [k, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = [...root];
    copy[k as number] = setIn(copy[k as number] ?? null, rest, value);
    return copy;
  }
  const obj = (root && typeof root === "object" ? root : {}) as Obj;
  return { ...obj, [k as string]: setIn(obj[k as string] ?? null, rest, value) };
}

const LABELS: Record<string, string> = {
  q: "Question",
  a: "Answer",
  faq: "FAQ",
  cta: "Call to action",
  seo: "SEO defaults",
  lod: "LOD levels",
  href: "Link URL",
  bg: "Background image",
  why: "Why choose us",
  articleSlugs: "Article slugs (blog URLs)",
};
export const humanize = (k: string | number) =>
  typeof k === "number"
    ? `#${k + 1}`
    : (LABELS[k] ??
      k
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .replace(/^./, (c) => c.toUpperCase()));

const IMG_KEY = /(image|img|images|bg|photo|cover|banner|thumbnail|logo|avatar|poster|src|before|after)$/i;
const IMG_VAL = /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)|picsum\.photos|placehold|unsplash|supabase\.co\/storage/i;
const isImage = (key: string | number, parentKey: string | number | undefined, v: string) =>
  IMG_VAL.test(v) ||
  (typeof key === "string" && IMG_KEY.test(key) && !/icon/i.test(key)) ||
  (typeof key === "number" && typeof parentKey === "string" && IMG_KEY.test(parentKey));
const LONG_KEY =
  /^(text|a|answer|description|highlight|paragraph|paragraphs|body|content|summary|quote|message|subtitle)$/i;

/* The database (jsonb) does not keep key order, so show keys in a natural order */
const SECTION_ORDER = [
  "seo",
  "hero",
  "intro",
  "banner",
  "stats",
  "showcase",
  "capabilities",
  "deliverables",
  "conversion",
  "modeling",
  "approach",
  "whatSets",
  "scope",
  "process",
  "why",
  "benefits",
  "dataFormats",
  "industries",
  "projects",
  "lod",
  "testimonials",
  "matters",
  "faq",
  "formService",
  "insights",
  "cta",
];
const FIELD_ORDER = [
  "tag",
  "number",
  "icon",
  "title",
  "q",
  "heading",
  "name",
  "label",
  "value",
  "highlight",
  "subtitle",
  "text",
  "a",
  "description",
  "paragraphs",
  "items",
  "steps",
  "button",
  "href",
  "image",
  "images",
  "bg",
  "before",
  "after",
  "sub",
];
const rank = (order: string[], k: string) => {
  const i = order.indexOf(k);
  return i === -1 ? order.length : i;
};
export const sortEntries = <T,>(entries: [string, T][], order: string[]) =>
  [...entries].sort(([a], [b]) => rank(order, a) - rank(order, b));

/** empty copy of a value (used when adding a new list item) */
function blank(v: Json, index: number): Json {
  if (typeof v === "string") return /^\d{1,2}$/.test(v) ? String(index + 1).padStart(v.length, "0") : "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x, index)]));
  return null;
}

/** a readable title for a list item */
function itemTitle(v: Json, i: number) {
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const o = v as Obj;
    const t = [o.title, o.q, o.name, o.label, o.heading, o.value].find((x) => typeof x === "string" && x.trim());
    const num = typeof o.number === "string" ? `${o.number}. ` : "";
    if (t) return `${num}${String(t)}`;
  }
  if (typeof v === "string" && v.trim()) return v.length > 60 ? `${v.slice(0, 60)}…` : v;
  return `Item ${i + 1}`;
}

/* ---------- inputs ---------- */
function TextInput({ value, onChange, long }: { value: string; onChange: (v: string) => void; long: boolean }) {
  if (long || value.length > 90 || value.includes("\n")) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={Math.min(10, Math.max(3, Math.ceil(value.length / 90) + value.split("\n").length - 1))}
        className={cn(field, "h-auto resize-y py-2.5 leading-relaxed")}
      />
    );
  }
  return <input value={value} onChange={(e) => onChange(e.target.value)} className={field} />;
}

function ImageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await api<{ url: string }>("/api/admin/upload", { method: "POST", body: fd });
      onChange(res.url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  };
  return (
    <div className="flex items-start gap-3">
      <div className="relative grid h-16 w-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="size-full object-cover" />
        ) : (
          <IconImage className="text-slate-300" />
        )}
        {busy && (
          <span className="absolute inset-0 grid place-items-center bg-[#FAF9F6]/70 text-[10px] font-semibold">
            Uploading…
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex gap-2">
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Image URL or upload"
            className={cn(field, "min-w-0 flex-1")}
          />
          <button
            type="button"
            onClick={() => ref.current?.click()}
            disabled={busy}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#FAF9F6] px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <IconUpload width={15} height={15} /> <span className="hidden sm:inline">Upload</span>
          </button>
        </div>
        {err && <p className="mt-1 text-xs text-red-600">{err}</p>}
      </div>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => void upload(e.target.files?.[0])}
      />
    </div>
  );
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      className={cn("relative h-6 w-11 rounded-full transition-colors", value ? "bg-accent" : "bg-slate-300")}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-5 rounded-full bg-[#FAF9F6] shadow transition-transform",
          value && "translate-x-5",
        )}
      />
    </button>
  );
}

const iconBtn =
  "grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:pointer-events-none disabled:opacity-30";

/* ---------- recursive field ---------- */
function FieldNode({
  k,
  parentKey,
  value,
  path,
  onChange,
  depth,
}: {
  k: string | number;
  parentKey?: string | number;
  value: Json;
  path: Path;
  onChange: (path: Path, v: Json) => void;
  depth: number;
}) {
  const set = (v: Json) => onChange(path, v);

  if (Array.isArray(value)) return <ArrayNode k={k} value={value} path={path} onChange={onChange} depth={depth} />;

  if (value && typeof value === "object") {
    return (
      <fieldset className={cn("rounded-xl border border-slate-200 p-4", depth > 1 && "bg-slate-50/60")}>
        <legend className="px-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase">{humanize(k)}</legend>
        <ObjectFields value={value as Obj} path={path} onChange={onChange} depth={depth + 1} />
      </fieldset>
    );
  }

  const label = typeof k === "string" ? humanize(k) : null;
  let input: ReactNode;
  if (typeof value === "boolean") input = <Toggle value={value} onChange={set} />;
  else if (typeof value === "number")
    input = (
      <input
        type="number"
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className={cn(field, "max-w-40")}
      />
    );
  else {
    const s = value ?? "";
    input = isImage(k, parentKey, s) ? (
      <ImageInput value={s} onChange={set} />
    ) : (
      <TextInput value={s} onChange={set} long={typeof k === "string" && LONG_KEY.test(k)} />
    );
  }

  return (
    <div>
      {label && <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>}
      {input}
    </div>
  );
}

function ObjectFields({
  value,
  path,
  onChange,
  depth,
}: {
  value: Obj;
  path: Path;
  onChange: (p: Path, v: Json) => void;
  depth: number;
}) {
  return (
    <div className="space-y-4">
      {sortEntries(Object.entries(value), FIELD_ORDER).map(([k, v]) => (
        <FieldNode
          key={k}
          k={k}
          parentKey={path[path.length - 1]}
          value={v}
          path={[...path, k]}
          onChange={onChange}
          depth={depth}
        />
      ))}
    </div>
  );
}

function ArrayNode({
  k,
  value,
  path,
  onChange,
  depth,
}: {
  k: string | number;
  value: Json[];
  path: Path;
  onChange: (p: Path, v: Json) => void;
  depth: number;
}) {
  const objects = value.some((v) => v && typeof v === "object" && !Array.isArray(v));
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const set = (v: Json[]) => onChange(path, v);
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const copy = [...value];
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
    set(copy);
  };
  const add = () => {
    const sample = value[value.length - 1] ?? "";
    set([...value, blank(sample, value.length)]);
    setOpen((o) => ({ ...o, [value.length]: true }));
  };

  return (
    <div className="rounded-xl border border-slate-200">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5">
        <span className="text-sm font-semibold text-slate-800">
          {humanize(k)}{" "}
          <span className="ml-1 rounded-full bg-slate-100 px-2 text-xs font-medium text-slate-500">{value.length}</span>
        </span>
        <button
          type="button"
          onClick={add}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-accent transition hover:bg-accent/8"
        >
          <IconPlus width={14} height={14} /> Add
        </button>
      </div>

      {value.length === 0 && <p className="px-4 py-4 text-sm text-slate-400">Empty — click “Add”.</p>}

      <ul className="divide-y divide-slate-100">
        {value.map((item, i) => {
          const controls = (
            <span className="flex shrink-0 items-center">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className={iconBtn}
                aria-label="Move up"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === value.length - 1}
                className={iconBtn}
                aria-label="Move down"
              >
                ↓
              </button>
              {objects && (
                <button
                  type="button"
                  onClick={() => set([...value.slice(0, i + 1), structuredClone(item), ...value.slice(i + 1)])}
                  className={iconBtn}
                  aria-label="Duplicate"
                  title="Duplicate"
                >
                  ⧉
                </button>
              )}
              <button
                type="button"
                onClick={() => set(value.filter((_, x) => x !== i))}
                className={cn(iconBtn, "hover:bg-red-50 hover:text-red-600")}
                aria-label="Remove"
              >
                <IconTrash width={15} height={15} />
              </button>
            </span>
          );

          if (!objects) {
            return (
              <li key={i} className="flex items-start gap-2 px-3 py-2.5">
                <span className="mt-2.5 w-6 shrink-0 text-right text-xs text-slate-400">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <FieldNode k={i} parentKey={k} value={item} path={[...path, i]} onChange={onChange} depth={depth} />
                </div>
                {controls}
              </li>
            );
          }

          const isOpen = open[i] ?? value.length <= 2;
          return (
            <li key={i}>
              <div className="flex items-center gap-2 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setOpen((o) => ({ ...o, [i]: !isOpen }))}
                  className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left"
                >
                  <IconChevronRight
                    width={15}
                    height={15}
                    className={cn("shrink-0 text-slate-400 transition-transform", isOpen && "rotate-90")}
                  />
                  <span className="truncate text-sm font-medium text-slate-800">{itemTitle(item, i)}</span>
                </button>
                {controls}
              </div>
              {isOpen && (
                <div className="px-4 pb-4">
                  {item && typeof item === "object" && !Array.isArray(item) ? (
                    <ObjectFields value={item as Obj} path={[...path, i]} onChange={onChange} depth={depth + 1} />
                  ) : (
                    <FieldNode
                      k={i}
                      parentKey={k}
                      value={item}
                      path={[...path, i]}
                      onChange={onChange}
                      depth={depth + 1}
                    />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- top level: one card per section ---------- */
const HIDDEN = new Set(["template", "slug"]);

export default function StructuredEditor({ value, onChange }: { value: Obj; onChange: (v: Obj) => void }) {
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const update = (path: Path, v: Json) => onChange(setIn(value, path, v) as Obj);

  const entries = sortEntries(
    Object.entries(value).filter(([k]) => !HIDDEN.has(k)),
    SECTION_ORDER,
  );
  const simple = entries.filter(([, v]) => v === null || typeof v !== "object");
  const sections = entries.filter(([, v]) => v !== null && typeof v === "object");

  return (
    <div className="space-y-5">
      {simple.length > 0 && (
        <section
          id="sec-general"
          className="scroll-mt-6 rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 shadow-sm sm:p-6"
        >
          <h3 className="mb-4 text-[15px] font-semibold">General</h3>
          <div className="space-y-4">
            {simple.map(([k, v]) => (
              <FieldNode key={k} k={k} value={v} path={[k]} onChange={update} depth={1} />
            ))}
          </div>
        </section>
      )}

      {sections.map(([k, v]) => {
        const isClosed = closed[k] ?? false;
        return (
          <section
            key={k}
            id={`sec-${k}`}
            className="scroll-mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FAF9F6] shadow-sm"
          >
            <button
              type="button"
              onClick={() => setClosed((c) => ({ ...c, [k]: !isClosed }))}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left sm:px-6"
            >
              <span className="text-[15px] font-semibold">{humanize(k)}</span>
              <IconChevronRight className={cn("text-slate-400 transition-transform", !isClosed && "rotate-90")} />
            </button>
            {!isClosed && (
              <div className="border-t border-slate-100 p-5 sm:p-6">
                {Array.isArray(v) ? (
                  <ArrayNode k={k} value={v} path={[k]} onChange={update} depth={1} />
                ) : (
                  <ObjectFields value={v as Obj} path={[k]} onChange={update} depth={1} />
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
