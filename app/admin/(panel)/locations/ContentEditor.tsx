"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { fill, sectionsFor, type Content, type Field, type PageKind, type Tokens } from "@/app/locations/_data/page-content";

const BTN = "px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0295f6]";
const INPUT = "mt-1.5 block w-full border border-black/25 bg-white px-3 py-2.5 text-[15px] text-black focus:border-[#0295f6] focus:outline-none focus:ring-1 focus:ring-[#0295f6]";

/** Edits one page, or all pages of one kind. Every section opens and saves on its own. */
export default function ContentEditor({
  kind,
  base,
  saved,
  tokens,
  tokenHelp,
  single,
  path,
  busy,
  viewUrl,
  upload,
  onSave,
  onDirty,
}: {
  kind: PageKind;
  /** What shows when nothing is changed. */
  base: Content;
  /** Changes made earlier. */
  saved: Content;
  /** Set for a single page, so its real names show instead of {place}. */
  tokens?: Tokens;
  tokenHelp?: string;
  /** One page, not all pages of a kind. */
  single: boolean;
  /** Address shown in the Google preview. */
  path: string;
  busy: boolean;
  viewUrl?: string;
  upload: (file: File, name: string) => Promise<string>;
  /** Gets only the texts that differ from the base. */
  onSave: (changes: Content) => Promise<boolean>;
  onDirty: (dirty: boolean) => void;
}) {
  const start = (key: string) => (tokens ? fill(base[key] ?? "", tokens) : (base[key] ?? ""));
  const sections = sectionsFor(kind, single);
  const [values, setValues] = useState<Content>(saved);
  const [stored, setStored] = useState<Content>(saved); // what the server has now
  const [results, setResults] = useState<Record<string, "saved" | "failed">>({}); // by section title

  /** An empty text means the default, so it counts as no change. */
  const own = (from: Content, key: string) => (from[key]?.trim() ? from[key] : undefined);
  const isDirty = (fields: Field[]) => fields.some((f) => own(values, f.key) !== own(stored, f.key));
  const dirtyCount = sections.filter((s) => isDirty(s.fields)).length;
  const dirty = dirtyCount > 0;

  const report = useRef(onDirty);
  useEffect(() => {
    report.current = onDirty;
  });
  useEffect(() => {
    report.current(dirty);
  }, [dirty]);

  const set = (key: string, value: string) =>
    setValues((all) => {
      const next = { ...all, [key]: value };
      if (value === start(key)) delete next[key];
      return next;
    });

  /** Copies the given fields from one set of texts into another. */
  const merge = (into: Content, from: Content, fields: Field[]) => {
    const next = { ...into };
    for (const { key } of fields) {
      const text = own(from, key);
      if (text === undefined) delete next[key];
      else next[key] = text;
    }
    return next;
  };

  /** Saves only the given sections. Unsaved texts in the others stay unsaved. */
  async function save(chosen: typeof sections) {
    const fields = chosen.flatMap((s) => s.fields);
    const next = merge(stored, values, fields);
    const ok = await onSave(next);
    if (ok) {
      setStored(next);
      setValues((all) => merge(all, next, fields));
    }
    setResults((all) => ({ ...all, ...Object.fromEntries(chosen.map((s) => [s.title, ok ? "saved" : "failed"] as const)) }));
  }

  return (
    <div>
      {tokenHelp && (
        <p className="mb-5 border-l-4 border-[#0295f6] bg-white px-4 py-3 text-sm leading-relaxed">
          Words in curly brackets change on each page. Keep them as they are. {tokenHelp}
        </p>
      )}
      <div className="space-y-3">
        {sections.map((section, i) => {
          const changed = section.fields.filter((f) => own(values, f.key) !== undefined).length;
          const unsaved = isDirty(section.fields);
          const result = results[section.title];
          return (
            <details key={section.title} open={i === 0} className="group border border-black/10 bg-white">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 text-[17px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0295f6] [&::-webkit-details-marker]:hidden">
                {section.title}
                <span className="flex items-center gap-4 text-sm font-normal text-black/60">
                  {unsaved ? <span className="font-medium text-[#8a4b00]">Unsaved</span> : changed ? `${changed} changed` : "Default"}
                  <span className="border border-black/25 px-3 py-1.5 font-semibold text-black group-open:hidden">Edit Section</span>
                  <span className="hidden border border-black/25 px-3 py-1.5 font-semibold text-black group-open:inline">Close</span>
                </span>
              </summary>
              <form
                className="border-t border-black/10"
                onSubmit={(e: FormEvent) => {
                  e.preventDefault();
                  if (!busy && unsaved) save([section]);
                }}
              >
                {/* Locked while saving, so nothing typed meanwhile is lost. */}
                <fieldset disabled={busy} className="grid min-w-0 gap-5 p-5 sm:grid-cols-2">
                  {section.title === "SEO" && (
                    <div className="border border-black/10 bg-[#ffffff] p-5 sm:col-span-2">
                      <p className="mb-2 text-[13px] text-black/60">Google preview</p>
                      <p className="text-sm break-all text-[#4d5156]">camelliabuildtech.com{path.replace(/\//g, " › ")}</p>
                      <p className="mt-1 text-xl leading-snug text-[#1a0dab]">{cut(values["seo.title"] ?? start("seo.title"), 60)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4d5156]">{cut(values["seo.description"] ?? start("seo.description"), 160)}</p>
                    </div>
                  )}
                  {section.fields.map((field) => (
                    <FieldRow
                      key={field.key}
                      field={field}
                      value={values[field.key] ?? start(field.key)}
                      changed={values[field.key] !== undefined}
                      onChange={(v) => set(field.key, v)}
                      onReset={() => set(field.key, start(field.key))}
                      upload={upload}
                    />
                  ))}
                </fieldset>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-black/10 px-5 py-4">
                  <button disabled={busy || !unsaved} className={`${BTN} bg-[#0295f6] text-white hover:bg-black`}>{busy ? "Saving…" : "Save Section"}</button>
                  {unsaved && (
                    <button type="button" disabled={busy} onClick={() => setValues((all) => merge(all, stored, section.fields))} className="text-sm font-medium text-[#0069b4] hover:underline">Undo changes</button>
                  )}
                  {changed > 0 && (
                    <button type="button" disabled={busy} onClick={() => setValues((all) => merge(all, {}, section.fields))} className="text-sm font-medium text-[#0069b4] hover:underline">Use default for all</button>
                  )}
                  <span role="status" className="text-sm text-black/65">
                    {busy ? "" : result === "failed" && unsaved ? "Not saved. The reason is at the top of the page." : unsaved ? "Not saved yet." : result === "saved" ? "Section saved." : ""}
                  </span>
                </div>
              </form>
            </details>
          );
        })}
      </div>
      <div className="sticky bottom-0 mt-4 flex flex-wrap items-center gap-4 border-t border-black/15 bg-[#eef2f5] py-4">
        <button type="button" disabled={busy || !dirty} onClick={() => save(sections.filter((s) => isDirty(s.fields)))} className={`${BTN} bg-[#0295f6] text-white hover:bg-black`}>{busy ? "Saving…" : "Save All Sections"}</button>
        {viewUrl && <a href={viewUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-[#0069b4] hover:underline">View page</a>}
        {dirty && <span className="text-sm text-black/65">{dirtyCount} section{dirtyCount === 1 ? " has" : "s have"} unsaved changes.</span>}
      </div>
    </div>
  );
}

const cut = (text: string, max: number) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);

function FieldRow({
  field,
  value,
  changed,
  onChange,
  onReset,
  upload,
}: {
  field: Field;
  value: string;
  changed: boolean;
  onChange: (value: string) => void;
  onReset: () => void;
  upload: (file: File, name: string) => Promise<string>;
}) {
  const [note, setNote] = useState("");
  const id = `content-${field.key}`;
  const reset = changed && (
    <button type="button" onClick={onReset} className="text-[13px] font-medium text-[#0069b4] hover:underline">Use default</button>
  );

  if (field.type === "image")
    return (
      <div className="sm:col-span-2">
        <p className="text-sm font-semibold">{field.label}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-3">
          <span className="flex h-[76px] w-[108px] items-center justify-center overflow-hidden bg-[#e3eef7] text-[13px] text-black/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {note === "Uploading…" ? note : value ? <img src={value} alt="" className="h-full w-full object-cover" /> : "Drawing"}
          </span>
          <label className={`${BTN} cursor-pointer border border-black/25 bg-white hover:border-black focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#0295f6]`}>
            {value ? "Change" : "Upload"}
            <span className="sr-only"> {field.label}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                setNote("Uploading…");
                try {
                  onChange(await upload(file, field.key.replace(/\./g, "-")));
                  setNote("");
                } catch (err) {
                  setNote((err as Error).message);
                }
              }}
            />
          </label>
          {reset}
        </div>
        {note && note !== "Uploading…" && <p role="alert" className="mt-1.5 text-sm text-red-800">{note}</p>}
      </div>
    );

  if (field.type === "choice")
    return (
      <div>
        <label htmlFor={id} className="text-sm font-semibold">{field.label}</label>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={INPUT}>
          {Object.entries(field.options ?? {}).map(([k, name]) => <option key={k} value={k}>{name}</option>)}
        </select>
      </div>
    );

  const long = field.type === "long" || (field.max ?? 0) > 100;
  return (
    <div className={long || field.type === "count" ? "sm:col-span-2" : ""}>
      <span className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">{field.label}</label>
        <span className="flex gap-4">
          {reset}
          {field.max && (
            <span className={`text-[13px] font-medium ${value.length > field.max ? "text-red-700" : "text-[#0a6b3d]"}`}>{value.length} / {field.max}</span>
          )}
        </span>
      </span>
      {long ? (
        <textarea id={id} rows={Math.min(6, Math.max(2, value.split("\n").length + 1))} maxLength={field.key === "seo.schema" ? 10000 : 2000} value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
      ) : (
        <input id={id} maxLength={500} value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
      )}
      {field.hint && <span className="mt-1.5 block text-[13px] text-black/60">{field.hint}</span>}
    </div>
  );
}