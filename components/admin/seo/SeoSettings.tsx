"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DEFAULT_ROBOTS_TXT, type SiteSettings } from "@/lib/seo-shared";
import { btn, Card, CardHead, field, labelCls } from "../ui";
import { api, Toast, useToast } from "../Toast";
import { IconExternal } from "../icons";

const code = (extra = "") =>
  cn(field, "h-auto resize-y py-3 font-mono text-[13px] leading-relaxed whitespace-pre", extra);

function Section({
  title,
  desc,
  children,
  action,
}: {
  title: string;
  desc: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Card>
      <CardHead title={title} desc={desc} action={action} />
      <div className="space-y-5 p-5 sm:p-6">{children}</div>
    </Card>
  );
}

export default function SeoSettings({ initial, siteUrlEnv }: { initial: SiteSettings; siteUrlEnv: string }) {
  const [s, setS] = useState<SiteSettings>(initial);
  const [saved, setSaved] = useState<SiteSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [toast, showToast] = useToast();

  const set = (k: keyof SiteSettings) => (e: { target: { value: string } }) =>
    setS((p) => ({ ...p, [k]: e.target.value }));
  const dirty = JSON.stringify(s) !== JSON.stringify(saved);
  const siteUrl = (s.site_url || siteUrlEnv).replace(/\/$/, "");

  const save = async () => {
    setSaving(true);
    try {
      const body = Object.fromEntries(
        (
          [
            "site_url",
            "default_og_image",
            "head_code",
            "body_start_code",
            "body_end_code",
            "sitemap_extra_urls",
            "robots_txt",
          ] as const
        ).map((k) => [k, s[k] ?? ""]),
      );
      await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(body) });
      setSaved(s);
      showToast("Saved — live on every page");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">
            Tracking, Sitemap & Robots
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-[15px]">
            Site-wide settings. Changes go live as soon as you save.
            {dirty && <span className="ml-2 font-medium text-amber-600">• Unsaved changes</span>}
          </p>
        </div>
        <button type="button" onClick={save} disabled={saving || !dirty} className={btn.primary}>
          {saving ? "Saving…" : "Save all"}
        </button>
      </div>

      <div className="space-y-6">
        {/* ================= 5: tracking codes ================= */}
        <Section
          title="Global tracking codes"
          desc="Google Analytics, Tag Manager, Meta Pixel, Search Console verification… Paste the code exactly as given."
        >
          <div>
            <label className={labelCls} htmlFor="head">
              Header code <span className="font-normal text-slate-400">— inside &lt;head&gt;</span>
            </label>
            <textarea
              id="head"
              rows={8}
              spellCheck={false}
              value={s.head_code ?? ""}
              onChange={set("head_code")}
              placeholder={
                '<!-- Google tag (gtag.js) -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  ...\n</script>'
              }
              className={code()}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="body">
              Body start code{" "}
              <span className="font-normal text-slate-400">— right after &lt;body&gt; (e.g. GTM noscript)</span>
            </label>
            <textarea
              id="body"
              rows={5}
              spellCheck={false}
              value={s.body_start_code ?? ""}
              onChange={set("body_start_code")}
              className={code()}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="foot">
              Footer code <span className="font-normal text-slate-400">— before &lt;/body&gt; (chat widgets etc.)</span>
            </label>
            <textarea
              id="foot"
              rows={5}
              spellCheck={false}
              value={s.body_end_code ?? ""}
              onChange={set("body_end_code")}
              className={code()}
            />
          </div>
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-800">
            Only paste code from trusted sources (Google, Meta, etc.). Codes run on every public page, never in the
            admin.
          </p>
        </Section>

        {/* ================= site basics ================= */}
        <Section title="Site" desc="Used for canonical URLs, Open Graph and the sitemap">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="url">
                Website URL
              </label>
              <input
                id="url"
                value={s.site_url ?? ""}
                onChange={set("site_url")}
                placeholder={siteUrlEnv}
                className={field}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="og">
                Default share image (OG)
              </label>
              <input
                id="og"
                value={s.default_og_image ?? ""}
                onChange={set("default_og_image")}
                placeholder="/og-default.jpg — used when a page has none"
                className={field}
              />
            </div>
          </div>
        </Section>

        {/* ================= 6: sitemap ================= */}
        <Section
          title="Sitemap"
          desc="Built automatically: all indexed pages + published blog posts. Per-page options are in Pages SEO → Sitemap tab."
          action={
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              sitemap.xml <IconExternal width={14} height={14} />
            </a>
          }
        >
          <div>
            <label className={labelCls} htmlFor="extra">
              Extra URLs <span className="font-normal text-slate-400">— one per line (path or full URL)</span>
            </label>
            <textarea
              id="extra"
              rows={5}
              spellCheck={false}
              value={s.sitemap_extra_urls ?? ""}
              onChange={set("sitemap_extra_urls")}
              placeholder={"/careers\n/case-studies\n# lines starting with # are ignored"}
              className={code()}
            />
          </div>
        </Section>

        {/* ================= 6: robots.txt ================= */}
        <Section
          title="robots.txt"
          desc="{{SITE_URL}} is replaced with your website URL"
          action={
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setS((p) => ({ ...p, robots_txt: DEFAULT_ROBOTS_TXT }))}
                className="text-sm font-semibold text-slate-500 hover:text-slate-900"
              >
                Reset
              </button>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                robots.txt <IconExternal width={14} height={14} />
              </a>
            </div>
          }
        >
          <textarea
            rows={10}
            spellCheck={false}
            value={s.robots_txt || DEFAULT_ROBOTS_TXT}
            onChange={set("robots_txt")}
            className={code()}
          />
          <p className="text-xs text-slate-500">
            Preview: <span className="font-mono">Sitemap: {siteUrl}/sitemap.xml</span>. Keep{" "}
            <span className="font-mono">Disallow: /admin</span>.
          </p>
        </Section>
      </div>

      <Toast toast={toast} />
    </>
  );
}
