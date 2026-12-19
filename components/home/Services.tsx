"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { services } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/* -------------------------------------------------------------------------- */
/*  Adeco "Our Focus" jaisa: black section, bade photo cards.                  */
/*                                                                            */
/*  Responsive:                                                               */
/*   • lg+ (1024px+, mouse wala device): ek row, hover -> card chauda,         */
/*     photo zoom, dark shade, description fade-up                            */
/*   • sm–lg (tablet): 2 column grid, sab content dikhta hai (hover nahi)     */
/*   • < sm (mobile): 1 column, sab content dikhta hai                        */
/*  Neeche right side accent glow + glass strips.                             */
/* -------------------------------------------------------------------------- */

/* theme ka accent color (Tailwind v4: @theme { --color-accent: ... }) — theme badlo, yahan apne aap badlega */
const ACCENT = "var(--color-accent)";
const a = (pct: number) => `color-mix(in srgb, ${ACCENT} ${pct}%, transparent)`;
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const mask = (v: string): CSSProperties => ({ maskImage: v, WebkitMaskImage: v });

/* neeche right corner se accent color (Adeco me red tha) */
const glowLayer: CSSProperties = {
  background: `radial-gradient(120% 95% at 100% 100%, ${a(95)} 0%, ${a(62)} 28%, ${a(20)} 52%, transparent 72%)`,
};

/* vertical fluted glass strips, sirf glow wale hisse me */
const stripLayer: CSSProperties = {
  background:
    "repeating-linear-gradient(to right, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.02) 50px, rgba(0,0,0,0) 88px, rgba(0,0,0,0.24) 104px, rgba(255,255,255,0.08) 105px)",
  ...mask("radial-gradient(115% 100% at 100% 100%, black 15%, transparent 68%)"),
};

/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* ---------------------------------------------------------------------------
   Label (Adeco "OUR WORK" jaisa) — original Elementor CSS se:
   - .box-subtitle  : clip-path polygon, kate corners 10px
   - container      : bg primary, padding 0 20px (+ thoda upar/neeche), margin-bottom 30px,
                      align-self: flex-start (sirf text jitna chauda)
   - text           : 14px Switzer, white, uppercase, line-height ~1.24 (17.33px)
   - bg #027DCD     : brand blue ka dark shade -> white text contrast 4.36 (original jaisa)
   - animation      : .opal-move-left + .animated-fast -> 0.75s, left se fade-in
--------------------------------------------------------------------------- */
const LABEL_CLIP = "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";

function Label({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  // screen pe aate hi ek baar animation (Elementor jaisa)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className="label-move-left mb-[30px] flex w-fit items-center self-start bg-[#027DCD] px-[20px] pt-[4px] pb-[5px] text-[14px] leading-[1.24] font-[600] tracking-[-0.02em] text-white uppercase"
      style={{
        clipPath: LABEL_CLIP,
        WebkitClipPath: LABEL_CLIP,
        opacity: on ? undefined : 0,
        animation: on ? "label-move-left 0.75s cubic-bezier(0.215,0.61,0.355,1) both" : undefined,
      }}
    >
      {children}
    </span>
  );
}

/* hover wala effect sirf badi screen + mouse pe (touch/tablet pe nahi) */
const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 1024px) and (hover: hover)").matches;

export default function Services() {
  // null = koi hover nahi -> sab cards barabar (Adeco jaisa)
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="services"
      className={cn(sectionFont, "relative z-2 overflow-hidden bg-[#000000] px-(--pad-x) pt-[clamp(64px,10vw,200px)] pb-[clamp(80px,12vw,220px)] text-white")}
    >
      {/* Label animation (opalMoveLeft): left se fade-in */}
      <style>{`
        @keyframes label-move-left {
          from { opacity: 0; transform: translate3d(-60px, 0, 0); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .label-move-left { animation: none !important; opacity: 1 !important; }
        }
      `}</style>

      {/* Background glow + strips (neeche) — mobile pe section lamba hai isliye chhota hissa */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[38%] sm:h-[45%] lg:h-[60%]"
      >
        <div className="absolute inset-0" style={glowLayer} />
        <div className="absolute inset-0" style={stripLayer} />
      </div>

      <div className="relative z-1 mx-auto w-full max-w-[1860px]">
        <Label>Our Focus</Label>
        {/* label ke neeche 30px gap label ke margin-bottom se aata hai (original jaisa) */}
        <h2 className="text-[clamp(34px,6.2vw,80px)] leading-[1] font-black lg:text-[80px] tracking-[-0.055em] text-balance text-[#ffffff] max-xs:text-[30px] max-xs:tracking-[-0.045em]">
          We offer the best
          <br className="max-xs:hidden" /> construction solutions
        </h2>

        {/* Cards */}
        <div
          onMouseLeave={() => setActive(null)}
          className={cn(
            "mt-[clamp(36px,7vw,140px)]",
            "grid grid-cols-1 gap-[clamp(12px,1.6vw,30px)] sm:grid-cols-2",
            "lg:flex lg:h-[clamp(540px,42vw,780px)]",
          )}
        >
          {services.map((s, i) => {
            const on = i === active;
            return (
              <article
                key={s.icon}
                onMouseEnter={() => canHover() && setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative min-w-0 overflow-hidden bg-[#0b1220]",
                  // mobile/tablet: card ki height content + photo ke hisaab se
                  "min-h-[clamp(380px,105vw,480px)] sm:min-h-[clamp(420px,62vw,540px)] lg:min-h-0",
                  // tablet pe odd card last me ho to poori width le
                  "sm:max-lg:last:odd:col-span-2",
                  // desktop: flex-grow animation
                  "lg:basis-0 lg:transition-[flex-grow] lg:duration-700 motion-reduce:transition-none",
                  EASE,
                  on ? "lg:grow-[1.55]" : "lg:grow",
                )}
              >
                {/* Photo: hover pe slow zoom */}
                <img
                  src={s.bg}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-transform duration-[1400ms] motion-reduce:transition-none",
                    EASE,
                    on ? "lg:scale-[1.06]" : "scale-100",
                  )}
                />
                {/* Base shade: title (upar) + button (neeche) readable */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.12)_38%,rgba(0,0,0,0.15)_62%,rgba(0,0,0,0.45)_100%)]"
                />
                {/* Hover shade (mobile/tablet pe hamesha on, kyunki description hamesha dikhta hai) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 bg-[rgba(8,14,30,0.5)] transition-opacity duration-500",
                    on ? "opacity-100" : "opacity-100 lg:opacity-0",
                  )}
                />

                <div className="relative z-1 flex h-full min-h-[inherit] flex-col p-[clamp(20px,2.9vw,56px)]">
                  <h3 className="text-[clamp(28px,3vw,41.6px)] leading-[1.12] font-black lg:text-[41.6px] tracking-[-0.055em] break-words max-xs:text-[26px] sm:max-lg:text-[clamp(28px,4.4vw,40px)]">
                    {s.name[0]}
                    <br />
                    {s.name[1]}
                  </h3>

                  <div className="mt-auto pt-6">
                    {/* Description: desktop pe fixed width -> card chauda hote waqt text jump nahi karta */}
                    <p
                      className={cn(
                        "mb-[clamp(20px,5vh,150px)] text-[clamp(15px,1.25vw,24px)] leading-[1.6] font-medium tracking-[-0.02em] text-white/90",
                        "max-lg:max-w-[560px] max-lg:text-[clamp(15px,2.2vw,17px)] lg:w-[clamp(300px,26vw,520px)]",
                        "transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none",
                        EASE,
                        on
                          ? "visible translate-y-0 opacity-100 lg:delay-200"
                          : "visible translate-y-0 opacity-100 lg:invisible lg:translate-y-4 lg:opacity-0 lg:delay-0",
                      )}
                    >
                      {s.text}
                    </p>

                    {/* Learn More: hamesha dikhta hai (Adeco jaisa) — outline Button component */}
                    <Button href={s.href} variant="outline-light">
                      Explore More
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Neeche right: chhota text + Discover button (glow ke upar) */}
        <div className="mt-[clamp(48px,7vw,120px)] sm:ml-auto sm:max-w-[560px] lg:ml-[55%] lg:max-w-[620px]">
          <p className="text-[clamp(17px,1.5vw,22px)] leading-[1.4] tracking-[-0.025em] text-[#8d8d8d] lg:text-[22px]">
            We take the time to understand what success means for every client, then shape our
            solutions around their needs to deliver real, lasting value.
          </p>
          <Button
            href="#services"
            variant="outline-light"
            className="mt-[clamp(22px,2.6vw,44px)] max-xs:flex max-xs:w-full max-xs:justify-between"
          >
            Explore Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}
