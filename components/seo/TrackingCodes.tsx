import Script from "next/script";
import { getSiteSettings } from "@/lib/seo";
import NotOnAdmin from "./NotOnAdmin";

/* -------------------------------------------------------------------------- */
/*  Global tracking codes from Admin → SEO → Site settings                     */
/*  (Google Analytics, Tag Manager, Meta Pixel, Search Console meta, etc.)     */
/*                                                                            */
/*  Add ONCE to app/layout.tsx, as the first thing inside <body>:             */
/*    <body>                                                                  */
/*      <TrackingCodes />                                                     */
/*      {children}                                                            */
/*    </body>                                                                 */
/*                                                                            */
/*  Admin pages never load tracking codes.                                    */
/* -------------------------------------------------------------------------- */

type Attrs = Record<string, string | true>;

function parseAttrs(src: string): Attrs {
  const out: Attrs = {};
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const name = m[1];
    if (!name) continue;
    out[name.toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? true;
  }
  return out;
}

/** Splits pasted HTML into scripts / meta tags / noscript blocks / leftover HTML */
function parseSnippet(html: string) {
  const scripts: { attrs: Attrs; inline: string }[] = [];
  const metas: Attrs[] = [];
  const noscripts: string[] = [];
  let rest = html.replace(/<!--[\s\S]*?-->/g, "");
  rest = rest.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_m, a: string, body: string) => {
    scripts.push({ attrs: parseAttrs(a), inline: body.trim() });
    return "";
  });
  rest = rest.replace(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>/gi, (_m, body: string) => {
    noscripts.push(body.trim());
    return "";
  });
  rest = rest.replace(/<meta\b([^>]*?)\/?>/gi, (_m, a: string) => {
    metas.push(parseAttrs(a));
    return "";
  });
  return { scripts, metas, noscripts, rest: rest.trim() };
}

const REACT_ATTR: Record<string, string> = {
  crossorigin: "crossOrigin",
  referrerpolicy: "referrerPolicy",
  "http-equiv": "httpEquiv",
  nomodule: "noModule",
};

function toProps(attrs: Attrs, skip: string[]) {
  const props: Record<string, string | boolean> = {};
  for (const [k, v] of Object.entries(attrs)) {
    if (skip.includes(k) || k.startsWith("on")) continue;
    props[REACT_ATTR[k] ?? k] = v;
  }
  return props;
}

function Snippet({ html, id, strategy }: { html: string; id: string; strategy: "afterInteractive" | "lazyOnload" }) {
  const { scripts, metas, noscripts, rest } = parseSnippet(html);
  return (
    <>
      {metas.map((attrs, i) => (
        // React 19 moves <meta> into <head> automatically
        <meta key={`${id}-m${i}`} {...(toProps(attrs, ["charset"]) as Record<string, string>)} />
      ))}
      {noscripts.map((body, i) => (
        <noscript key={`${id}-n${i}`} dangerouslySetInnerHTML={{ __html: body }} />
      ))}
      {scripts.map(({ attrs, inline }, i) => {
        const src = typeof attrs.src === "string" ? attrs.src : undefined;
        if (!src && !inline) return null;
        return (
          <Script
            key={`${id}-s${i}`}
            id={`${id}-s${i}`}
            strategy={strategy}
            src={src}
            {...toProps(attrs, ["src", "async", "defer", "id"])}
            {...(inline ? { dangerouslySetInnerHTML: { __html: inline } } : {})}
          />
        );
      })}
      {rest && <div hidden dangerouslySetInnerHTML={{ __html: rest }} />}
    </>
  );
}

export default async function TrackingCodes() {
  const s = await getSiteSettings();
  if (!s.head_code && !s.body_start_code && !s.body_end_code) return null;
  return (
    <NotOnAdmin>
      {s.head_code && <Snippet html={s.head_code} id="trk-head" strategy="afterInteractive" />}
      {s.body_start_code && <Snippet html={s.body_start_code} id="trk-body" strategy="afterInteractive" />}
      {s.body_end_code && <Snippet html={s.body_end_code} id="trk-footer" strategy="lazyOnload" />}
    </NotOnAdmin>
  );
}
