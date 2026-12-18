"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { pageContainer } from "./container";

export interface Crumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  title: string;
  image: string;
  crumbs: Crumb[];
  /** service pages: "Home" bold + current page gray (About/Contact me ulta) */
  mutedCurrent?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Adeco style overlay: upar photo saaf, neeche-right brand color fade +      */
/*  vertical glass strips. (Adeco ka red -> aapka brand blue)                 */
/* -------------------------------------------------------------------------- */
const BRAND = "0,140,235";
const mask = (v: string): CSSProperties => ({
  maskImage: v,
  WebkitMaskImage: v,
});

const shadeLayer: CSSProperties = {
  background:
    "linear-gradient(to right, rgba(3,10,20,0.62) 0%, rgba(3,10,20,0.45) 30%, rgba(3,10,20,0.18) 55%, transparent 75%), linear-gradient(to bottom, rgba(3,10,20,0.3) 0%, rgba(3,10,20,0.15) 50%, rgba(3,10,20,0.1) 100%)",
};
const brandLayer: CSSProperties = {
  background: `linear-gradient(164deg, transparent 52%, rgba(${BRAND},0.12) 58%, rgba(${BRAND},0.25) 64%, rgba(${BRAND},0.45) 69%, rgba(${BRAND},0.58) 73%, rgba(${BRAND},0.9) 81%, rgba(${BRAND},1) 87%)`,
  ...mask(
    "linear-gradient(to right, transparent 4%, rgba(0,0,0,0.25) 16%, rgba(0,0,0,0.65) 24%, black 36%)",
  ),
};
const stripLayer: CSSProperties = {
  background:
    "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.02) 40px, rgba(0,0,0,0) 80px, rgba(0,0,0,0.06) 124px, rgba(255,255,255,0.10) 125px)",
  ...mask(
    "linear-gradient(164deg, transparent 50%, rgba(0,0,0,0.6) 65%, black 75%)",
  ),
};

/* Parallax speed: 0 = fixed with page, 0.4 = image page se 40% dheere chalti hai */
const PARALLAX = 0.4;
/* Header/Hero jaisa font: Switzer */
const heroFont =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/** Inner pages ka banner (About, Contact, Services ...): bada title + neeche-left breadcrumb */
export default function PageHero({
  title,
  image,
  crumbs,
  mutedCurrent = false,
}: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // scroll pe bg image upar-niche (parallax)
  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const y = Math.max(0, -rect.top) * PARALLAX;
      bg.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn(
        heroFont,
        "relative overflow-hidden bg-[#0a1828] text-white",
        // Desktop: screen se lamba (breadcrumb dekhne ke liye scroll). Mobile: content jitna.
        "md:h-[max(112svh,clamp(440px,50.8vw,975px))]",
        "pt-[calc(var(--header-h)+12px)] md:pt-[calc(var(--header-h)+40px)]",
      )}
    >
      {/* bg image: upar extra jagah, kyunki scroll pe ye niche khisakti hai */}
      <div
        ref={bgRef}
        style={{ backgroundImage: `url('${image}')` }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0" style={shadeLayer} />
        <div className="absolute inset-0" style={brandLayer} />
        <div className="absolute inset-0" style={stripLayer} />
      </div>

      {/* Title: desktop pe vertically center, mobile pe header ke just neeche */}
      <div
        className={cn(
          pageContainer,
          "relative",
          "pt-[clamp(14px,4vw,28px)] pb-[clamp(84px,22vw,120px)]", // mobile: neeche breadcrumb ki jagah
          "md:flex md:h-full md:items-center md:pt-0 md:pb-[clamp(40px,4vw,80px)]",
        )}
      >
        {/* Title: 120px / line-height 1 / white (Adeco jaisa, fixed size — poori width nahi bharta) */}
        <h1
          className={cn(
            "w-full font-bold text-[#ffffff] [text-shadow:0_2px_24px_rgba(0,0,0,0.25)]",
            // mobile
            "text-[clamp(34px,9.6vw,56px)] leading-[1.02] tracking-[-0.045em]",
            // tablet -> desktop: 120px tak
            "md:text-[clamp(56px,8.6vw,120px)] md:leading-[1] md:tracking-[-0.055em] lg:text-[120px]",
          )}
        >
          <span className="hero-line-reveal block w-fit px-[0.1em] -mx-[0.1em] pt-[0.06em] pb-[0.2em] -mt-[0.06em] -mb-[0.2em]">
            {title}
          </span>
        </h1>
      </div>

      {/* Breadcrumb: neeche-left white tab, title ke saath align, top-right kona kata hua */}
      <div className={cn(pageContainer, "absolute inset-x-0 bottom-0")}>
        <nav
          aria-label="Breadcrumb"
          className="hero-fade-up w-fit"
          style={{ "--i": 1 } as CSSProperties}
        >
          <ol
            className={cn(
              "flex h-[clamp(40px,2.7vw,52px)] items-center gap-[clamp(10px,1.05vw,16px)] bg-[#FAF9F6] px-[clamp(16px,1.6vw,30px)]",
              // Breadcrumb: 14px / #8D8D8D (Adeco jaisa)
              "text-[14px] leading-[1.24] font-medium tracking-[-0.02em] whitespace-nowrap text-[#8D8D8D]",
              "[clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)] max-md:[clip-path:polygon(0_0,calc(100%-9px)_0,100%_9px,100%_100%,0_100%)]",
            )}
          >
            {crumbs.map((item, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li
                  key={item.href}
                  className="flex items-center gap-[clamp(10px,1.05vw,16px)]"
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="size-[3px] rounded-full bg-[#8D8D8D]"
                    />
                  )}
                  {last ? (
                    <span aria-current="page" className="text-[#8D8D8D]">
                      {item.label}
                    </span>
                  ) : (
                    <a
                      href={item.href}
                      className={cn(
                        "font-semibold underline decoration-1 underline-offset-[3px] transition-colors hover:text-brand",
                        mutedCurrent ? "text-[#000000]" : "text-[#8D8D8D]",
                      )}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
