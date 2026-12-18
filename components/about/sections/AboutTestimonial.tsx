"use client";

import { useState, type CSSProperties } from "react";
import { aboutImages, aboutTestimonials, rating } from "@/lib/content/about";
import { cn, pad2 } from "@/lib/utils";
import { EmblemMark, StarIcon } from "../AboutIcons";

/*
 * Adeco testimonial (1920px screen pe naap):
 *  - upar bada photo (~1440px), white card photo ke neeche wale ~539px pe chadha hua
 *  - card ka top-right 375 x 360 kata hua -> wahan photo + white triangle pattern
 *  - card padding: left 90, top 75; content right side notch + 90 chhodta hai
 *  - score box 120 x 120 (2 kone kate), "4.8" 50px; rating text 28px
 *  - divider 75px neeche; quote 58px / 1.17 bold; tabs 330px wide, 30px gap
 *  Sab sizes clamp(min, vw, 1920 wali value) -> chhoti screens pe proportionally chhote.
 */

/* notch size + card padding (CSS variables, clip-path aur padding dono me use) */
const vars = {
  "--nw": "clamp(110px,19.5vw,375px)", // notch width
  "--nh": "clamp(105px,18.75vw,360px)", // notch height
  "--px": "clamp(20px,4.7vw,90px)", // card side padding
} as CSSProperties;

const cardClip: CSSProperties = {
  clipPath:
    "polygon(0 0, calc(100% - var(--nw)) 0, calc(100% - var(--nw)) var(--nh), 100% var(--nh), 100% 100%, 0 100%)",
};

/* Adeco notch pattern (screenshot se): 2x2 grid, har cell me top-right chhota
   triangle + bottom-left triangle (white) */
function NotchPattern({ className }: { className?: string }) {
  const cell = "M59 0H100V41Z M0 50V100H50Z";
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true" className={className}>
      {[
        [0, 0],
        [100, 0],
        [0, 100],
        [100, 100],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={cell} transform={`translate(${x} ${y})`} fill="#fff" />
      ))}
    </svg>
  );
}

/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

export default function AboutTestimonial() {
  const [active, setActive] = useState(aboutTestimonials.defaultActive);
  const [fading, setFading] = useState(false);
  const t = aboutTestimonials.items[active]!;

  const select = (i: number) => {
    if (i === active) return;
    setFading(true);
    setTimeout(() => {
      setActive(i);
      setFading(false);
    }, 250);
  };

  return (
    <section style={vars} className={cn(sectionFont, "relative z-2 bg-[#FAF9F6] pb-[clamp(80px,7vw,136px)]")}>
      {/* bada photo: card ke top se ~539px neeche tak */}
      <div
        style={{ backgroundImage: `url('/testimonials.webp')` }}
        className="absolute inset-x-0 top-0 h-[calc(clamp(300px,46.9vw,900px)+clamp(120px,28vw,539px))] bg-[#5d86b5] bg-cover bg-center"
      />

      {/* Adeco: card screen ke kinare se sirf 30px andar (container ka bada padding nahi) */}
      <div className="relative px-[clamp(12px,1.56vw,30px)] pt-[clamp(300px,46.9vw,900px)]">
        <div className="relative">
          {/* top-right notch ka pattern (card ke bahar, photo ke upar) */}
          <NotchPattern className="pointer-events-none absolute top-0 right-0 z-1 h-(--nh) w-(--nw)" />

          {/* white card, top-right kona kata hua */}
          <div
            style={cardClip}
            className="bg-[#FAF9F6] pt-[clamp(28px,3.9vw,75px)] pr-[calc(var(--nw)+var(--px))] pb-[clamp(40px,4.7vw,90px)] pl-(--px) max-md:pr-(--px)"
          >
            {/* Rating + logo */}
            <div className="flex items-center justify-between gap-6 max-md:pr-[calc(var(--nw)-var(--px)+12px)]">
              <div className="flex items-center gap-[clamp(14px,1.56vw,30px)]">
                <span className="grid size-[clamp(64px,6.25vw,120px)] shrink-0 place-items-center bg-brand text-[clamp(26px,2.6vw,50px)] font-bold tracking-[-0.05em] text-white [clip-path:polygon(0_0,75%_0,100%_25%,100%_100%,25%_100%,0_75%)]">
                  {rating.score}
                </span>
                <div>
                  <div
                    className="flex gap-px text-red-500 [&_svg]:size-[clamp(14px,1.15vw,22px)]"
                    aria-label={`${rating.stars} out of 5 stars`}
                  >
                    {Array.from({ length: rating.stars }, (_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  {/* Rating text: 20px / line-height 1 / #8D8D8D, count #000 */}
                  <p className="mt-[clamp(4px,0.4vw,8px)] text-[clamp(16px,1.3vw,20px)] leading-[1] font-semibold tracking-[-0.04em] text-[#8D8D8D] lg:text-[20px]">
                    Rating form <b className="font-bold text-[#000000]">{rating.count}</b> reviews
                  </p>
                </div>
              </div>
              <span className="grid size-[clamp(80px,3.3vw,80px)] shrink-0 place-items-center ">
               <img src="/icon.png" alt="" />
              </span>
            </div>

            {/* divider */}
            <div className="mt-[clamp(28px,3.9vw,75px)] h-px bg-slate-200" />

            {/* Quote */}
            <blockquote
              aria-live="polite"
              className={cn(
                // Quote: 38px / line-height 1.2 / #000, width 700px (Adeco jaisa)
                "mt-[clamp(32px,4vw,60px)] max-w-[700px] text-[clamp(24px,2.6vw,38px)] leading-[1.2] font-bold tracking-[-0.05em] text-[#000000] lg:text-[38px]",
                "transition-[opacity,transform] duration-250",
                fading ? "translate-y-2 opacity-0" : "opacity-100",
              )}
            >
              “{t.pre}
              <span className="underline decoration-[0.07em] underline-offset-[0.14em]">{t.mark}</span>
              {t.post}”
            </blockquote>

            {/* People tabs: number upar, line, naam + role neeche */}
            {/* Tabs: har ek 220px (Adeco jaisa) */}
            <div className="mt-[clamp(48px,6vw,100px)] grid grid-cols-[repeat(3,minmax(0,220px))] gap-x-[clamp(16px,1.56vw,30px)] max-xs:grid-cols-1 max-xs:gap-y-6">
              {aboutTestimonials.items.map((p, i) => {
                const on = i === active;
                // inactive tab halka (Adeco jaisa faded), hover pe thoda gehra
                return (
                  <button
                    key={p.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => select(i)}
                    className={cn("group text-left transition-opacity duration-300", on ? "opacity-100" : "opacity-35 hover:opacity-60")}
                  >
                    <span
                      className={cn(
                        // number: 14px / line-height 1 / #000
                        "block pb-[clamp(16px,1.56vw,30px)] text-[14px] leading-[1] font-semibold tracking-[-0.02em] text-[#000000]",
                      )}
                    >
                      {pad2(i + 1)}.
                    </span>
                    {/* line: inactive patli grey, active moti brand */}
                    <span className="relative block h-[4px]">
                      <span className="absolute inset-x-0 bottom-0 h-px bg-slate-200" />
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-[4px] origin-left bg-brand transition-transform duration-300", // active line 4px
                          on ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        // name: 20px / line-height 1 / #000
                        "mt-[clamp(14px,1.05vw,20px)] block text-[20px] leading-[1] font-bold tracking-[-0.04em] text-[#000000]",
                      )}
                    >
                      {p.name}
                    </span>
                    {/* job: 16px / line-height 1.43 / #8D8D8D */}
                    <span className="mt-1 block text-[16px] leading-[1.43] tracking-[-0.02em] text-[#8D8D8D]">
                      {p.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}