"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { btn, Card, field, labelCls } from "../ui";
import { api, Toast, useToast } from "../Toast";
import { IconArrowLeft } from "../icons";

type Option = { slug: string; label: string; template: string };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const TEMPLATE_INFO: Record<string, string> = {
  category: "Parent page — intro, capabilities, deliverables, projects, LOD, FAQ with form",
  detail: "Service detail — intro, approach, scope, benefits, formats, industries, FAQ",
  rendering: "3D rendering design — big hero, stats, showcase, testimonials",
  process: "Step-by-step process page — intro collage, banner, numbered steps, benefits",
};

export default function NewServiceForm({ options, copy }: { options: Option[]; copy?: string }) {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [slug, setSlug] = useState("");
  const [touched, setTouched] = useState(false);
  const [copyFrom, setCopyFrom] = useState(copy && options.some((o) => o.slug === copy) ? copy : "");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [saving, setSaving] = useState(false);
  const [toast, showToast] = useToast();

  const grouped = useMemo(() => {
    const g = new Map<string, Option[]>();
    for (const o of options) g.set(o.template, [...(g.get(o.template) ?? []), o]);
    return [...g.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [options]);
  const chosen = options.find((o) => o.slug === copyFrom);

  const create = async () => {
    setSaving(true);
    try {
      const res = await api<{ data: { id: string } }>("/api/admin/services", {
        method: "POST",
        body: JSON.stringify({ label, slug, copyFrom, status }),
      });
      router.replace(`/admin/services/${res.data.id}`);
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Could not create service", "error");
      setSaving(false);
    }
  };

  return (
    <>
      <div className="mb-6 flex items-center gap-3 sm:mb-8">
        <Link href="/admin/services" aria-label="Back" className={btn.icon}>
          <IconArrowLeft />
        </Link>
        <div>
          <h1 className="text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">New service</h1>
          <p className="text-sm text-slate-500">
            Start from an existing page so the design is ready — then change the content.
          </p>
        </div>
      </div>

      <Card className="max-w-2xl space-y-5 p-5 sm:p-7">
        <div>
          <label className={labelCls} htmlFor="label">
            Service name
          </label>
          <input
            id="label"
            value={label}
            onChange={(e) => {
              setLabel(e.target.value);
              if (!touched) setSlug(slugify(e.target.value));
            }}
            placeholder="e.g. Revit Family Creation Services"
            className={field}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="slug">
            URL
          </label>
          <div className="flex overflow-hidden rounded-xl border border-slate-200 focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
            <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
              /services/
            </span>
            <input
              id="slug"
              value={slug}
              onChange={(e) => {
                setTouched(true);
                setSlug(slugify(e.target.value));
              }}
              placeholder="revit-family-creation-services"
              className="h-10 min-w-0 flex-1 px-3 text-sm outline-none"
            />
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="copy">
            Design & starting content — copy from
          </label>
          <select id="copy" value={copyFrom} onChange={(e) => setCopyFrom(e.target.value)} className={field}>
            <option value="">Choose an existing service…</option>
            {grouped.map(([t, list]) => (
              <optgroup key={t} label={`${t} template`}>
                {list.map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {chosen && (
            <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
              <b className="capitalize">{chosen.template}</b> template —{" "}
              {TEMPLATE_INFO[chosen.template] ?? "same layout as the chosen page"}
            </p>
          )}
        </div>
        <div>
          <span className={labelCls}>Start as</span>
          <div className="grid max-w-xs grid-cols-2 gap-2">
            {(["draft", "published"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={cn(
                  "h-10 rounded-xl border text-sm font-semibold capitalize transition",
                  status === s
                    ? "border-accent bg-accent/8 text-accent"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50",
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Draft = hidden until you publish it.</p>
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={create}
            disabled={saving || !label || !slug || !copyFrom}
            className={btn.primary}
          >
            {saving ? "Creating…" : "Create & edit content"}
          </button>
          <Link href="/admin/services" className={btn.secondary}>
            Cancel
          </Link>
        </div>
      </Card>

      <p className="mt-4 max-w-2xl text-xs text-slate-500">
        New services open at /services/&lt;url&gt; and appear in the sitemap. To show one in the website menu, add it to
        <code className="mx-1">allServiceLinks</code> in lib/content/site.ts.
      </p>
      <Toast toast={toast} />
    </>
  );
}
