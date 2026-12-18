"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { getImageProps, type ImageProps } from "next/image";
import { heroSlides } from "@/lib/content/home";
import { cn, pad2, wrap } from "@/lib/utils";
import Button from "../ui/Button";


/* title string ("a\nb") ho ya array (["a","b"]) — dono ko lines me badlo */
const toLines = (t: string | readonly string[]) =>
  Array.isArray(t) ? t : String(t).split("\n");

/* Title BILKUL waisa hi dikhega jaisa home.ts me likha hai (BIM, AEC, CAD, 3D, CGI sab same).
   Har "\n" = nayi line. Sirf aage-peeche ki faltu space hatati hai. */
const cleanLines = (t: string | readonly string[]) =>
  toLines(t)
    .map((l) => l.trim())
    .filter(Boolean);

/* ===== HERO TITLES — bilkul same-to-same (har array = ek slide, har string = ek line) =====
   Yahan jo likha hai wahi dikhega (home.ts ka title ignore). Order = slides ka order. */
const HERO_TITLES: string[][] = [
  ["Trusted BIM", "Solutions for", "Global AEC"],
  ["Scan to", "BIM Modeling", "Services"],
  ["Precise 2D", "CAD Drafting", "& CD Set Services"],
  ["Photorealistic 3D", "Rendering &", "CGI Animations"],
];

/* slide ka title: HERO_TITLES[i] ho to wahi, warna home.ts wala */
const titleLines = (t: string | readonly string[], i = -1) => HERO_TITLES[i] ?? cleanLines(t);

/* Existing Switzer font styling — keep the same font family. */
const heroFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

const SLIDE_TIME = 6000; // ms — 6s per slide. globals.css me --slide-time: 6000ms bhi karo (progress line)
const total = heroSlides.length;
const firstSlide = heroSlides[0];
const DESKTOP_MEDIA = "(min-width: 768px)";
const MOBILE_MEDIA = "(width < 768px)";
const EMPTY_IMAGE =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

type ResponsiveHeroImageProps = {
  src: ImageProps["src"];
  alt?: string;
  desktop?: boolean;
  critical?: boolean;
  eager?: boolean;
  sizes: string;
  quality: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Keep Next.js optimized srcsets, but only request the real image at its
 * matching breakpoint. CSS display:none alone cannot stop a priority preload.
 */
function ResponsiveHeroImage({
  src,
  alt = "",
  desktop = false,
  critical = false,
  eager = false,
  sizes,
  quality,
  className,
  style,
}: ResponsiveHeroImageProps) {
  const {
    props: { srcSet, src: optimizedSrc, sizes: optimizedSizes, ...imgProps },
  } = getImageProps({
    src,
    alt,
    fill: true,
    sizes,
    quality,
    loading: critical || eager ? "eager" : "lazy",
    fetchPriority: critical ? "high" : "low",
    className,
    style,
  });

  return (
    <picture className="contents">
      <source
        media={desktop ? DESKTOP_MEDIA : MOBILE_MEDIA}
        srcSet={srcSet ?? optimizedSrc}
        sizes={optimizedSizes}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...imgProps} src={EMPTY_IMAGE} draggable={false} />
    </picture>
  );
}

/* -------------------------------------------------------------------------- */
/*  Overlay (Adeco jaisa): har slide = [photo] + [shape overlay]              */
/*  shape poori slide pe background-cover, photo ke saath hi fade hoti hai    */
/* -------------------------------------------------------------------------- */
// TESTING: Adeco ki original shape seedha unke server se (live se pehle apni /public me copy karke path badlo)
const SHAPE = "/shape_2.webp";
/* Adeco ki ORIGINAL red shape.png use karo to use brand blue banane ke liye:
   const SHAPE = "/shape.png";  aur  SHAPE_FILTER = "hue-rotate(206deg)"
   (red #D84346 -> blue #0295F4; transparency waisi hi rehti hai) */
const SHAPE_FILTER = "none"; // red hi dekhna hai to "none"; brand blue ke liye "hue-rotate(206deg)"

/* -------------------------------------------------------------------------- */
/*  Adeco (WordPress) jaisa animation — GSAP split text ki copy, bina GSAP:     */
/*   data-settings: split_type "chars", stagger 0.03s, duration 0.8s, y 60px  */
/*   => har AKSHAR neeche (60px) se upar aata hai + fade-in, ek-ek 0.03s baad  */
/*   Button: "opal-move-left" => left se slide + fade                          */
/* -------------------------------------------------------------------------- */
const CHAR_STAGGER = 0.03; // s
const CHAR_DURATION = 0.8; // s
const CHAR_EASE = "cubic-bezier(0.215,0.61,0.355,1)"; // GSAP power2.out jaisa

/** Title ko akshar-akshar me todo; play=true ho to animation chale */
function SplitTitle({ lines, play }: { lines: readonly string[]; play: boolean }) {
  if (!play) {
    return (
      <>
        {lines.map((line, li) => (
          <span
            key={li}
            aria-hidden="true"
            className="block w-fit pt-[0.06em] pb-[0.2em] -mt-[0.06em] -mb-[0.2em]"
          >
            {line}
          </span>
        ))}
      </>
    );
  }

  let n = 0;
  return (
    <>
      {lines.map((line, li) => {
        const words = line.split(" ");
        return (
          <span key={li} aria-hidden="true" className="block w-fit pt-[0.06em] pb-[0.2em] -mt-[0.06em] -mb-[0.2em]">
            {words.map((w, wi) => (
              <Fragment key={wi}>
                {/* shabd beech me na toote */}
                <span className="inline-block whitespace-nowrap">
                  {Array.from(w).map((ch, ci) => {
                    const i = n++;
                    return (
                      <span
                        key={ci}
                        className="inline-block"
                        style={{
                          animation: `hero-char ${CHAR_DURATION}s ${CHAR_EASE} ${(i * CHAR_STAGGER).toFixed(2)}s both`,
                        }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
                {wi < words.length - 1 && " "}
              </Fragment>
            ))}
          </span>
        );
      })}
    </>
  );
}

/** button: opal-move-left (title shuru hone ke thodi der baad) */
const moveLeft = (delay: number): CSSProperties => ({
  animation: `hero-move-left 0.9s ${CHAR_EASE} ${delay.toFixed(2)}s both`,
});

/* Arrow box (Adeco jaisa):
   display:flex; justify-content:center; align-items:center;
   width:50px; height:50px; border:1px solid #fff; color:#fff;
   font-size: 20px -> arrow icon bada (icon ka size 1em = font-size) */
const arrowBox =
  "flex size-[50px] items-center justify-center border border-[#fff] text-[20px] text-[#fff] transition-colors hover:border-brand hover:bg-brand";

/* Adeco jaise simple arrows (← →) — 1em = font-size (20px) */
function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === "left" ? (
        <>
          <path d="M19 12H5" />
          <path d="M11 6l-6 6 6 6" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </>
      )}
    </svg>
  );
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const touchX = useRef(0);

  // Mobile has a static card list: no background slideshow or autoplay needed.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MEDIA);
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const go = useCallback((i: number) => {
    if (total < 2) return;
    const next = wrap(i, total);
    setSeen((prev) => prev.has(next) ? prev : new Set([...prev, next]));
    setReady(true);
    setCurrent(next);
    setCycle((c) => c + 1);
  }, []);

  // Warm the next desktop slide after the initial page load, at low priority.
  useEffect(() => {
    if (!isDesktop || total < 2) return;
    const next = wrap(current + 1, total);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(() => {
        setSeen((prev) => prev.has(next) ? prev : new Set([...prev, next]));
      }, 1200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [current, isDesktop]);

  useEffect(() => {
    if (!isDesktop || paused || total < 2) return;
    const t = setTimeout(() => go(current + 1), SLIDE_TIME);
    return () => clearTimeout(t);
  }, [current, cycle, paused, go, isDesktop]);

  // browser tab hidden -> pause
  useEffect(() => {
    const onVis = () => {
      setPaused(document.hidden);
      if (!document.hidden) setCycle((c) => c + 1);
    };
    setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? 0)}
      onTouchEnd={(e) => {
        const diff = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
        if (isDesktop && Math.abs(diff) > 50) go(diff < 0 ? current + 1 : current - 1);
      }}
      className={cn(
        heroFont,
        "relative z-1 flex flex-col overflow-hidden bg-[#0b1220] text-white max-md:bg-black",
        // Adeco jaisa lamba hero: desktop pe ~1.65 screen; mobile pe content jitna (cards list)
        "md:min-h-[165svh]",
        // upar ka gap KAM (desktop: header + 40px -> header + 16px) -> button pehli screen me dikhe
        "pt-[calc(var(--header-h)+12px)] md:pt-[calc(var(--header-h)+16px)]",
      )}
    >
      {/* Adeco animation keyframes (reduced-motion me band) */}
      <style>{`
        @keyframes hero-char { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: none; } }
        @keyframes hero-move-left { from { opacity: 0; transform: translateX(-60px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { #hero [style*="hero-char"], #hero [style*="hero-move-left"] { animation: none !important; } }
      `}</style>

      {/* ===== SIRF EK h1 (SEO + screen reader) =====
          Desktop/mobile dono ke liye same. Visible titles niche <div> hain (aria-hidden). */}
      {firstSlide && (
        <h1 className="sr-only">{titleLines(firstSlide.title, 0).join(" ")}</h1>
      )}

      {/* Background slides — Adeco "expands" jaisa: har slide me photo + shape overlay.
          Wrapper fade karta hai, sirf photo slow zoom (overlay apni jagah rehta hai). */}
      <div className="absolute inset-0 max-md:hidden">
        {heroSlides.map((s, i) => {
          const on = i === current;
          return (
            <div
              key={s.bg}
              aria-hidden="true"
              className={cn(
                "absolute inset-0 overflow-hidden",
                ready && "transition-opacity duration-[1200ms] ease-in-out",
                on ? "opacity-100" : "opacity-0",
              )}
            >
              {/* Responsive optimized image: first visible slide gets high fetch priority. */}
              {seen.has(i) && (
                <ResponsiveHeroImage
                  src={s.bg}
                  desktop
                  critical={i === 0}
                  eager
                  sizes="100vw"
                  quality={72}
                  className={cn(
                    "bg-[#0b1220] object-cover object-center",
                    ready && "transition-transform duration-[6000ms] ease-out",
                    on ? "scale-100" : "scale-[1.06]",
                  )}
                />
              )}
              {/* dark filter: photo ke upar, shape ke neeche -> white title saaf padhe
                  (left/upar zyada dark, right/neeche halka) */}
              <div
                className="pointer-events-none absolute inset-0 z-1 bg-[linear-gradient(90deg,rgba(3,10,20,0.62)_0%,rgba(3,10,20,0.4)_40%,rgba(3,10,20,0.12)_75%,transparent_100%),linear-gradient(180deg,rgba(3,10,20,0.35)_0%,rgba(3,10,20,0.1)_45%,transparent_70%)]"
              />
              {/* shape overlay — Adeco ka EXACT CSS (.expand-item-overlay):
                  position:absolute; bottom:0; left:0; width:100%; height:100%; z-index:2;
                  background-size:cover; background-position:center; no-repeat; pointer-events:none;
                  max-height:656px  -> sirf NEECHE ke 656px me overlay, upar photo saaf */}
              <div className="pointer-events-none absolute bottom-0 left-0 z-2 h-full max-h-[656px] w-full">
                {seen.has(i) && (
                  <ResponsiveHeroImage
                    src={SHAPE}
                    desktop
                    eager
                    sizes="100vw"
                    quality={70}
                    style={{ filter: SHAPE_FILTER }}
                    className="object-cover object-center"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide content (heading pehli screen pe, button scroll karke) */}
      {/* Title ke upar space Adeco jaisa kam: header ke neeche ~100px (section ka 40px + yahan 60px) */}
      <div className="relative z-2 grid pt-[clamp(8px,1.6vw,28px)] pl-(--pad-x) max-md:hidden">
        {heroSlides.map((s, i) => {
          const active = i === current;
          return (
            <div
              key={s.tab}
              aria-hidden={!active}
              className={cn(
                "col-start-1 row-start-1 w-[min(1100px,94%)]",
                // purana slide jaldi gayab, naya turant (andar ke akshar animate karte hain)
                "transition-[opacity,visibility] duration-300",
                active ? "visible opacity-100" : "invisible opacity-0",
              )}
            >
              {/* Adeco CSS: font-size 120px; font-weight 700; line-height 0.9em; letter-spacing -0.04em; color #FFFFFF
                  (+ mb 70px, halka shadow).
                  key me cycle -> har slide change pe animation dobara chalti hai
                  NOTE: yeh ab <div> hai (h1 nahi) — asli h1 upar sr-only wala hai */}
              <div
                key={active ? `h-${cycle}` : "h"}
                aria-hidden="true"
                className="mb-[clamp(28px,3vw,48px)] text-[clamp(44px,8.6vw,120px)] lg:text-[120px] leading-[0.9em] font-bold tracking-[-0.04em] text-[#FFFFFF] normal-case [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] max-xs:tracking-[-0.03em]"
              >
                <SplitTitle lines={titleLines(s.title, i)} play={active && ready} />
              </div>
              <div key={active ? `b-${cycle}` : "b"} style={active && ready ? moveLeft(0.35) : undefined} className="w-fit">
                <Button href={s.cta.href} variant="outline-light" tabIndex={active ? 0 : -1}>
                  {s.cta.label}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Spacer: tabs ko hamesha bottom pe dhakelta hai */}
      <div className="min-h-[clamp(60px,12vh,160px)] flex-1 max-md:hidden" />

      {/* Bottom row: tabs + arrows */}
      <div className="relative z-3 flex shrink-0 items-end justify-between gap-6 pr-(--pad-x) pb-[clamp(28px,7vh,70px)] pl-(--pad-x) max-md:hidden">
        {/* Tabs with progress line (white line, inactive text faded) */}
        <div className="flex min-w-0 flex-1 gap-[30px] pr-[clamp(24px,4vw,80px)] max-md:gap-[18px] max-md:overflow-x-auto max-md:pr-0 max-xs:hidden">
          {heroSlides.map((s, i) => {
            const active = i === current;
            return (
              <button
                type="button"
                key={active ? `t${i}-${cycle}` : `t${i}`}
                onClick={() => go(i)}
                aria-current={active}
                className={cn(
                  "relative max-w-[330px] min-w-0 flex-1 basis-0 pt-[clamp(14px,3.5vh,30px)] text-left transition-colors duration-300 hover:text-white max-md:w-[180px] max-md:flex-none max-md:shrink-0",
                  "before:absolute before:top-0 before:left-0 before:h-0.5 before:w-full before:bg-[#FAF9F6]/45 before:content-['']",
                  "after:absolute after:top-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#FAF9F6] after:content-['']",
                  active
                    ? "text-white after:animate-fill-bar"
                    : "text-white/45",
                  active && paused && "after:[animation-play-state:paused]",
                )}
              >
                <span className="mb-1.5 block text-[17px] font-semibold tracking-[-0.02em]">
                  {pad2(i + 1)}.
                </span>
                <span className="block truncate text-[20px] leading-[1.3] font-bold tracking-[-0.04em]">
                  {s.tab}
                </span>
              </button>
            );
          })}
        </div>

        {/* Arrows (transparent box, white border) */}
        <div className="flex shrink-0">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(current - 1)}
            className={arrowBox}
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(current + 1)}
            className={cn(arrowBox, "-ml-px")}
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>
      {/* ================= MOBILE (Adeco jaisa): title + button, phir har slide ek card ================= */}
      {firstSlide && (
      <div className="relative z-2 px-(--pad-x) pt-[clamp(24px,7vw,48px)] pb-[clamp(28px,8vw,48px)] md:hidden">
        {/* NOTE: yeh bhi ab <div> hai (h1 nahi) — asli h1 upar sr-only wala hai */}
        <div
          aria-hidden="true"
          className="text-[clamp(36px,10.6vw,60px)] leading-[0.98] font-bold tracking-[-0.055em] text-white normal-case [text-shadow:0_2px_18px_rgba(0,0,0,0.35)]"
        >
          {/* Initial mobile title paints immediately, without per-character animation. */}
          <SplitTitle lines={titleLines(firstSlide.title, 0)} play={false} />
        </div>
        <div className="mt-[clamp(20px,6vw,32px)] w-fit">
          <Button href={firstSlide.cta.href} variant="outline-light">
            {firstSlide.cta.label}
          </Button>
        </div>

        <ul className="mt-[clamp(36px,12vw,56px)] grid gap-3 sm:grid-cols-2">
          {heroSlides.map((s, i) => (
            <li key={s.tab}>
              <a href={s.cta.href} className="relative block aspect-[1.45] overflow-hidden bg-[#0b1220]">
                <ResponsiveHeroImage
                  src={s.bg}
                  critical={i === 0}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  quality={70}
                  className="object-cover"
                />
                {/* dark filter (text readable) */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,10,20,0.15)_0%,rgba(3,10,20,0.55)_100%)]" />
                {/* same downloaded shape overlay (desktop jaisa) */}
                <ResponsiveHeroImage
                  src={SHAPE}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  quality={65}
                  className="pointer-events-none object-cover object-bottom select-none"
                />
                <span className="absolute inset-x-0 bottom-0 px-[clamp(12px,3.6vw,18px)] pb-[clamp(14px,4vw,20px)]">
                  <span aria-hidden="true" className="mb-[clamp(12px,3.6vw,18px)] block h-px w-full bg-[#FAF9F6]/45" />
                  <span className="block text-[13px] font-semibold tracking-[-0.01em]">{pad2(i + 1)}.</span>
                  <span className="mt-1 block text-[clamp(17px,5vw,22px)] leading-[1.15] font-bold tracking-[-0.045em]">{s.tab}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      )}
    </section>
  );
}