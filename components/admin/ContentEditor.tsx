"use client";

import React, { useState } from "react";

/* -------------------------------------------------------------------------- */
/*  Generic JSON content editor                                               */
/*  Builds the form from the shape of `defaults`:                             */
/*    string → input / textarea   number → number input                       */
/*    object → group of fields    array  → list with add / remove / move      */
/*  Keys named "image" get a live preview.                                    */
/* -------------------------------------------------------------------------- */

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Path = (string | number)[];

const LONG_KEYS = new Set(["lead", "text", "quote", "answer", "bannerText", "note", "successMessage"]);

const pretty = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());

const singular = (key: string) => {
  const map: Record<string, string> = {
    team: "Team member",
    stats: "Stat",
    cards: "Card",
    items: "Item",
    steps: "Step",
    faqs: "FAQ",
    bullets: "Bullet",
    projects: "Project type",
    software: "Software",
    formBullets: "Bullet",
    roles: "Role",
  };
  return map[key] ?? "Item";
};

/** Unsplash id / site path / URL → preview URL (same rule as the public page) */
const previewSrc = (src: string) =>
  !src
    ? ""
    : /^(https?:)?\/\//i.test(src) || src.startsWith("/")
      ? src
      : `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=200&q=60`;

/** empty copy of an item, used as the template for "Add" */
function blank(v: Json): Json {
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  return "";
}

function getAt(root: Json, path: Path): Json | undefined {
  let cur: Json | undefined = root;
  for (const p of path) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string | number, Json>)[p as never];
  }
  return cur;
}

function setAt(root: Json, path: Path, value: Json): Json {
  if (!path.length) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = [...root];
    //@ts-ignore
    copy[head as number] = setAt(copy[head as number], rest, value);
    return copy;
  }
  const obj = (root ?? {}) as Record<string, Json>;
  //@ts-ignore
  return { ...obj, [head as string]: setAt(obj[head as string], rest, value) };
}

/* ---------- styles ---------- */
const input =
  "w-full rounded-md border border-slate-300 bg-[#FAF9F6] px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20";
const smallBtn =
  "rounded border border-slate-300 bg-[#FAF9F6] px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40";

/* ---------- field renderer ---------- */
function Field({
  name,
  value,
  path,
  template,
  onChange,
}: {
  name: string;
  value: Json;
  path: Path;
  template: Json | undefined;
  onChange: (path: Path, v: Json) => void;
}) {
  // ---- array ----
  if (Array.isArray(value)) {
    const tpl = Array.isArray(template) && template.length ? template[0] : value[0];
    const isPrimitiveList = tpl === undefined || typeof tpl !== "object";
    const move = (from: number, to: number) => {
      const copy = [...value];
      const [item] = copy.splice(from, 1);
      //@ts-ignore
      copy.splice(to, 0, item);
      onChange(path, copy);
    };
    return (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-700">{pretty(name)}</p>
        <div className={isPrimitiveList ? "space-y-2" : "space-y-3"}>
          {value.map((item, i) => (
            <div
              key={i}
              className={isPrimitiveList ? "flex items-start gap-2" : "rounded-lg border border-slate-200 bg-slate-50 p-4"}
            >
              {!isPrimitiveList && (
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    {singular(name)} {i + 1}
                  </span>
                  <ItemButtons i={i} len={value.length} move={move} remove={() => onChange(path, value.filter((_, j) => j !== i))} />
                </div>
              )}
              <div className="flex-1">
                <Field
                  name={isPrimitiveList ? "" : singular(name)}
                  value={item}
                  path={[...path, i]}
                  template={tpl}
                  onChange={onChange}
                />
              </div>
              {isPrimitiveList && (
                <ItemButtons i={i} len={value.length} move={move} remove={() => onChange(path, value.filter((_, j) => j !== i))} />
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="rounded-md border border-dashed border-sky-600 px-3 py-1.5 text-sm font-semibold text-sky-700 hover:bg-sky-50"
          onClick={() => onChange(path, [...value, tpl === undefined ? "" : blank(tpl)])}
        >
          + Add {singular(name).toLowerCase()}
        </button>
      </div>
    );
  }

  // ---- object ----
  if (value && typeof value === "object") {
    const tplObj = (template && typeof template === "object" && !Array.isArray(template) ? template : {}) as Record<string, Json>;
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(value).map(([k, v]) => {
          const wide = Array.isArray(v) || (v && typeof v === "object") || LONG_KEYS.has(k) || k === "title";
          return (
            <div key={k} className={wide ? "sm:col-span-2" : ""}>
              {v && typeof v === "object" && !Array.isArray(v) ? (
                <fieldset className="rounded-lg border border-slate-200 p-4">
                  <legend className="px-1 text-sm font-semibold text-slate-700">{pretty(k)}</legend>
                  <Field name={k} value={v} path={[...path, k]} template={tplObj[k]} onChange={onChange} />
                </fieldset>
              ) : (
                <Field name={k} value={v} path={[...path, k]} template={tplObj[k]} onChange={onChange} />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // ---- number ----
  if (typeof value === "number") {
    return (
      <label className="block">
        {name && <span className="mb-1 block text-sm font-medium text-slate-700">{pretty(name)}</span>}
        <input
          type="number"
          className={input}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(path, e.target.value === "" ? 0 : Number(e.target.value))}
        />
      </label>
    );
  }

  // ---- string ----
  const str = typeof value === "string" ? value : value == null ? "" : String(value);
  const long = LONG_KEYS.has(name) || str.length > 90;
  const isImage = name === "image";
  return (
    <label className="block">
      {name && <span className="mb-1 block text-sm font-medium text-slate-700">{pretty(name)}</span>}
      <div className={isImage ? "flex items-start gap-3" : ""}>
        {long ? (
          <textarea className={`${input} min-h-[96px]`} value={str} onChange={(e) => onChange(path, e.target.value)} />
        ) : (
          <input
            className={input}
            value={str}
            onChange={(e) => onChange(path, e.target.value)}
            placeholder={isImage ? "https://… , /images/x.webp or Unsplash id" : undefined}
          />
        )}
        {isImage && str && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewSrc(str)} alt="" className="h-14 w-14 shrink-0 rounded border border-slate-200 object-cover" />
        )}
      </div>
    </label>
  );
}

function ItemButtons({
  i,
  len,
  move,
  remove,
}: {
  i: number;
  len: number;
  move: (from: number, to: number) => void;
  remove: () => void;
}) {
  return (
    <div className="flex shrink-0 gap-1">
      <button type="button" className={smallBtn} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label="Move up">
        ↑
      </button>
      <button type="button" className={smallBtn} disabled={i === len - 1} onClick={() => move(i, i + 1)} aria-label="Move down">
        ↓
      </button>
      <button
        type="button"
        className={`${smallBtn} border-red-300 text-red-700 hover:bg-red-50`}
        onClick={() => {
          if (confirm("Remove this item?")) remove();
        }}
      >
        Remove
      </button>
    </div>
  );
}

/* ---------- section accordion ---------- */
export function ContentEditor<T>({
  value,
  defaults,
  sectionTitles,
  onChange,
}: {
  value: T;
  defaults: T;
  sectionTitles?: Record<string, string>;
  onChange: (v: T) => void;
}) {
  const root = value as unknown as Record<string, Json>;
  const [open, setOpen] = useState<string | null>(Object.keys(root)[0] ?? null);

  const handle = (path: Path, v: Json) => onChange(setAt(value as unknown as Json, path, v) as unknown as T);

  return (
    <div className="space-y-3">
      {Object.entries(root).map(([key, section]) => {
        const isOpen = open === key;
        return (
          <section key={key} className="overflow-hidden rounded-xl border border-slate-200 bg-[#FAF9F6]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : key)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="text-base font-bold text-slate-900">{sectionTitles?.[key] ?? pretty(key)}</span>
              <span className="text-xl text-slate-500">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-200 p-5">
                <Field
                  name={key}
                  value={section}
                  path={[key]}
                  template={getAt(defaults as unknown as Json, [key])}
                  onChange={handle}
                />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
