"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { Stat } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";

/** Photos from /public, one per card. `focus` keeps the building in view. */
const PHOTOS = [
  { src: "/slider11.webp", focus: "50% 47%" },
  { src: "/1791220170780_v9i8a.webp", focus: "50% 30%" },
  { src: "/1791220121218_brykss%20(1).webp", focus: "50% 22%" },
  { src: "/1791220197225_q362s.webp", focus: "50% 26%" },
];

const HOLD = 3800; // ms one card stays open
const CSS = `
@keyframes stat-time { from { transform: scaleX(0); } }
@keyframes stat-roll { from { transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) { .stat-anim { animation: none !important; } }
`;
const EASE = "duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

/** Digits roll into place like a meter. A new `key` from the parent plays it again. */
function Roll({ value, play }: { value: string; play: boolean }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(value).map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="-mr-[0.055em] inline-block h-[0.8em] overflow-hidden">
              <span
                className="stat-anim block"
                style={{
                  transform: `translateY(${-0.8 * Number(char)}em)`,
                  animation: play ? `stat-roll ${1100 + i * 260}ms cubic-bezier(0.16,1,0.3,1) both` : undefined,
                }}
              >
                {Array.from({ length: 10 }, (_, n) => (
                  <span key={n} className="block h-[0.8em] leading-[0.8em]">{n}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className="leading-[0.8em]">{char}</span>
          ),
        )}
      </span>
    </>
  );
}

/** Four photo cards standing on one ground line. The open card rises, widens and turns blue; it moves on by itself or follows the mouse. */
export default function StatsRow({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false); // entrance, once
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
        if (visible) setSeen(true);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || hover || stats.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setOpen((n) => (n + 1) % stats.length), HOLD);
    return () => clearTimeout(id);
  }, [inView, hover, open, stats.length]);

  // the photo drifts a little against the mouse
  const drift = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--drift", `${(0.5 - (e.clientX - box.left) / box.width) * 26}px`);
  };

  return (
    <section className="relative z-2 bg-[#ffffff] pt-20 pb-10 text-black max-md:pt-12 max-md:pb-6">
      <style>{CSS}</style>
      <div className={pageContainer}>
        <h2 className="sr-only">Our work in numbers</h2>
        <div
          ref={root}
          onMouseLeave={() => setHover(false)}
          className="flex h-[clamp(420px,39vw,560px)] items-end gap-3 border-b-[6px] border-black max-md:grid max-md:h-auto max-md:auto-rows-[236px] max-md:grid-cols-2 max-md:gap-y-4 max-md:border-b-0"
        >
          {stats.map((s, i) => {
            const on = open === i;
            const photo = PHOTOS[i % PHOTOS.length];
            return (
              <div
                key={s.label}
                onMouseEnter={() => {
                  setHover(true);
                  setOpen(i);
                }}
                onMouseMove={drift}
                style={{ flexGrow: on ? 2.5 : 1, transitionDelay: seen ? "0ms" : `${i * 110}ms`, "--drift": "0px" } as CSSProperties}
                className={`relative min-w-0 basis-0 transition-[flex-grow,height,translate,opacity] max-md:h-full max-md:border-b-[5px] max-md:border-black ${EASE} ${on ? "h-full" : "h-[82%]"} ${seen ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"}`}
              >
                <div className="absolute inset-0 overflow-hidden bg-[#0295f4]">
                  {/* photo: a slice when closed, the whole building when open */}
                  {photo && (
                    <span className="absolute inset-0 block translate-x-(--drift) transition-transform duration-500 ease-out motion-reduce:translate-x-0">
                      <img
                        src={photo.src}
                        alt=""
                        loading="lazy"
                        style={{ objectPosition: photo.focus }}
                        className={`absolute top-0 left-1/2 h-[calc(100%-104px)] w-[max(100%+40px,600px)] max-w-none -translate-x-1/2 object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none max-md:h-[calc(100%-70px)] max-md:w-[max(100%+30px,300px)] ${on ? "scale-100" : "scale-[1.12]"}`}
                      />
                    </span>
                  )}

                  {/* panel with a cut corner; -1px on the sides hides the hairline of the photo */}
                  <div
                    className={`absolute -inset-x-px -bottom-px overflow-hidden bg-[#ffffff] transition-[height] [clip-path:polygon(0_0,calc(100%-38px)_0,100%_38px,100%_100%,0_100%)] max-md:h-[96px] max-md:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,0_100%)] ${EASE} ${on ? "h-[clamp(172px,15.5vw,212px)]" : "h-[clamp(124px,10.8vw,144px)]"}`}
                  >
                    {/* blue sheet rises from the ground */}
                    <span aria-hidden="true" className={`absolute inset-0 origin-bottom bg-[#0295f4] transition-transform ${EASE} ${on ? "scale-y-100" : "scale-y-0"}`} />

                    <div className={`relative flex h-full flex-col justify-between pt-5 pb-5 transition-[padding] max-md:px-3.5 max-md:pt-3.5 max-md:pb-3.5 ${EASE} ${on ? "px-7 max-lg:px-5" : "px-5 max-lg:px-3"}`}>
                      <p className={`m-0 truncate pr-7 text-[clamp(17px,1.6vw,23px)] leading-tight font-bold tracking-[-0.03em] transition-colors duration-500 max-md:pr-3 max-md:text-[17px] ${on ? "text-white" : "text-[#0295f4]"}`}>{s.label}</p>
                      <p className={`m-0 flex origin-bottom-left text-[clamp(40px,5vw,70px)] leading-[0.8em] font-black whitespace-nowrap tabular-nums transition-[transform,color] max-md:text-[46px] ${EASE} ${on ? "scale-[1.85] text-white max-md:scale-[1.1]" : "scale-100 text-[#0295f4]"}`}>
                        <Roll key={`${on}-${seen}`} value={String(s.value)} play={seen && on} />
                        <span className="ml-[0.04em]">+</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* on the ground line: time left before the next card opens */}
                {on && inView && !hover && (
                  <span
                    key={open}
                    aria-hidden="true"
                    style={{ animation: `stat-time ${HOLD}ms linear both` }}
                    className="stat-anim absolute inset-x-0 -bottom-[6px] h-[6px] origin-left bg-[#0295f4] max-md:-bottom-[5px] max-md:h-[5px]"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}