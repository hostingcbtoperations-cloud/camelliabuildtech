"use client";

import { useEffect, useRef, useState } from "react";
import { pageContainer } from "@/components/ui/container";

/** Photos from /public. `focus` is the part that stays in view when the photo is cropped to 16:9. */
const BUILDINGS = [
  { name: "Hill house", image: "/slider11.webp", focus: "50% 46%" },
  { name: "Cultural center", image: "/1791220121218_brykss%20(1).webp", focus: "50% 20%" },
  { name: "Forest home", image: "/1791220197225_q362s.webp", focus: "50% 26%" },
  { name: "Hillside villa", image: "/1791220170780_v9i8a.webp", focus: "50% 32%" },
];

/** Light moods: a CSS filter plus an optional colour layer */
const MOODS = [
  { name: "Original", filter: "none", tint: "transparent", blend: "normal" },
  { name: "Golden hour", filter: "saturate(1.25) brightness(1.08)", tint: "rgba(255,150,50,0.62)", blend: "soft-light" },
  { name: "Soft morning", filter: "brightness(1.14) contrast(0.92) saturate(0.9)", tint: "rgba(255,205,190,0.3)", blend: "screen" },
  { name: "Bright day", filter: "brightness(1.32) contrast(1.02) saturate(1.12)", tint: "transparent", blend: "normal" },
  { name: "Overcast", filter: "saturate(0.42) brightness(1.12) contrast(0.92)", tint: "transparent", blend: "normal" },
  { name: "Blue hour", filter: "brightness(1.08) saturate(0.95)", tint: "rgba(70,130,220,0.6)", blend: "multiply" },
  { name: "Night", filter: "brightness(1) contrast(1.12)", tint: "rgba(45,80,165,0.72)", blend: "multiply" },
] as const;

const CLAY = "grayscale(1) brightness(1.55) contrast(0.68)";
const COVER = "absolute inset-0 size-full object-cover";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0096f5]";

/** One photo, clay on the left and the finished render on the right, with a line to drag */
export default function RenderCompare() {
  const root = useRef<HTMLDivElement>(null);
  const [building, setBuilding] = useState(0);
  const [mood, setMood] = useState(0);
  const [x, setX] = useState(50); // position of the line, %
  const touched = useRef(false);

  const active = BUILDINGS[building] ?? BUILDINGS[0]!;
  const look = MOODS[mood] ?? MOODS[0];

  // the line sweeps across once to show that it moves
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        const from = performance.now();
        const tick = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, Math.max(0, (now - from) / 2600));
          setX(50 + Math.sin(t * Math.PI * 2) * 34 * (1 - t));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative z-2 bg-white py-20 text-black max-md:py-14">
      <div className={pageContainer}>
        <div className="flex flex-col items-center gap-5 text-center max-md:gap-4">
          <h2 className="m-0 max-w-[960px] text-[clamp(34px,4.4vw,60px)] leading-[1.04] font-black tracking-[-0.05em] text-balance">
            One view, seven kinds of light.
          </h2>
          <p className="m-0 max-w-[600px] text-balance text-[17px] leading-[1.6] text-[#4a4a4a] max-md:text-base">
            Pick a building, choose the light, then drag the line to compare the clay model with the finished render.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(130px,168px)_minmax(0,1fr)] gap-5 border border-[#cfe6fa] bg-[#eef7ff] p-5 max-md:mt-7 max-md:grid-cols-1 max-md:gap-3 max-md:p-3">
          {/* ---- buildings ---- */}
          <div role="group" aria-label="Building" className="flex flex-col justify-between gap-3 max-md:-mx-3 max-md:flex-row max-md:justify-start max-md:overflow-x-auto max-md:px-3 max-md:pb-1">
            {BUILDINGS.map((b, i) => {
              const on = i === building;
              return (
                <button
                  key={b.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setBuilding(i)}
                  className={`group cursor-pointer border-2 p-1.5 text-left transition-colors duration-300 max-md:w-[132px] max-md:shrink-0 ${FOCUS} ${on ? "border-[#0096f5] bg-white" : "border-transparent bg-transparent hover:bg-white"}`}
                >
                  <span className="relative block aspect-[16/10] overflow-hidden bg-[#d6ecff]">
                    <img src={b.image} alt="" loading="lazy" style={{ objectPosition: b.focus, filter: on ? "none" : CLAY }} className={`${COVER} transition-[filter,scale] duration-500 group-hover:scale-105 motion-reduce:transition-none`} />
                  </span>
                  <span className="block px-0.5 pt-2 pb-0.5 text-[15px] leading-tight font-bold tracking-[-0.02em] text-black">{b.name}</span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0">
            {/* ---- compare ---- */}
            <div ref={root} className="relative aspect-[16/9] overflow-hidden bg-[#d6ecff] select-none max-md:aspect-[4/3]">
              {/* finished render */}
              <div className="absolute inset-0 isolate">
                {BUILDINGS.map((b, i) => (
                  <img
                    key={b.name}
                    src={b.image}
                    alt={i === building ? `${b.name}, finished render, ${look.name.toLowerCase()}` : ""}
                    aria-hidden={i !== building || undefined}
                    loading="lazy"
                    draggable={false}
                    style={{ objectPosition: b.focus, filter: look.filter }}
                    className={`${COVER} transition-[opacity,filter] duration-700 motion-reduce:transition-none ${i === building ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
                <span style={{ backgroundColor: look.tint, mixBlendMode: look.blend }} className="absolute inset-0 transition-[background-color] duration-700 motion-reduce:transition-none" />
              </div>
              {/* clay model, cut at the line */}
              <div aria-hidden="true" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} className="absolute inset-0">
                {BUILDINGS.map((b, i) => (
                  <img
                    key={b.name}
                    src={b.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    style={{ objectPosition: b.focus, filter: CLAY }}
                    className={`${COVER} transition-opacity duration-700 motion-reduce:transition-none ${i === building ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </div>

              <span style={{ opacity: x > 18 ? 1 : 0 }} className="absolute bottom-3 left-3 bg-white px-3 py-1.5 text-[14px] font-bold tracking-[-0.01em] transition-opacity duration-300">Clay model</span>
              <span style={{ opacity: x < 80 ? 1 : 0 }} className="absolute right-3 bottom-3 bg-black px-3 py-1.5 text-[14px] font-bold tracking-[-0.01em] text-white transition-opacity duration-300">Final render</span>

              {/* the real control: drag anywhere, or use the arrow keys */}
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={x}
                aria-label="Compare clay model and final render"
                aria-valuetext={`${Math.round(x)}% clay model`}
                onPointerDown={() => (touched.current = true)}
                onChange={(e) => {
                  touched.current = true;
                  setX(Number(e.target.value));
                }}
                className="peer absolute inset-0 z-2 m-0 size-full cursor-ew-resize touch-pan-y opacity-0"
              />
              <span aria-hidden="true" style={{ left: `${x}%` }} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#0096f5] peer-focus-visible:w-1">
                <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center border-2 border-white bg-[#0096f5] text-white shadow-[0_8px_22px_rgba(0,60,120,0.35)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" /></svg>
                </span>
              </span>
            </div>

            {/* ---- light ---- */}
            <div role="group" aria-label="Light" className="mt-4 grid grid-cols-7 gap-2 max-md:-mx-3 max-md:mt-3 max-md:flex max-md:overflow-x-auto max-md:px-3 max-md:pb-1">
              {MOODS.map((m, i) => {
                const on = i === mood;
                return (
                  <button
                    key={m.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setMood(i)}
                    className={`cursor-pointer border-2 p-1 text-left transition-colors duration-300 max-md:w-[108px] max-md:shrink-0 ${FOCUS} ${on ? "border-[#0096f5] bg-white" : "border-transparent bg-transparent hover:bg-white"}`}
                  >
                    <span className="relative isolate block aspect-[16/9] overflow-hidden">
                      <img src={active.image} alt="" loading="lazy" style={{ objectPosition: active.focus, filter: m.filter }} className={COVER} />
                      <span style={{ backgroundColor: m.tint, mixBlendMode: m.blend }} className="absolute inset-0" />
                    </span>
                    <span className="block truncate px-0.5 pt-1.5 text-[14px] leading-tight font-semibold tracking-[-0.02em] text-black">{m.name}</span>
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