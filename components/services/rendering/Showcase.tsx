"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import type { RenderingService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";

/** right card: the same photo as pencil sketch, clay model and final render */
const STAGE_IMAGE = "/1791220163816_dg6k0n.webp";
const STAGES = ["Pencil sketch", "Clay model", "Final render"];
const SWATCHES = ["#f1efea", "#d8c7ae", "#b0713f", "#5d6b45", "#1c1c1c"];

const SWATCH_X = ["left-[65.5%]", "left-[72.1%]", "left-[78.7%]", "left-[85.3%]", "left-[91.9%]"];

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
const COVER = "absolute inset-0 size-full object-cover";

/** turns any photo into a pencil drawing with blend modes, no extra image needed */
function Sketch({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <span className="absolute inset-0 isolate block overflow-hidden bg-white">
      <img src={src} alt={alt} loading="lazy" className={`${COVER} grayscale`} />
      <img src={src} alt="" aria-hidden="true" loading="lazy" className={`${COVER} mix-blend-color-dodge blur-[5px] grayscale invert`} />
    </span>
  );
}

/** one piece of the board: flies to its place when the card comes into view */
function Piece({ on, delay, from, className, children }: { on: boolean; delay: number; from: string; className: string; children?: ReactNode }) {
  return (
    <div
      style={{ transform: on ? "none" : from, transitionDelay: `${on ? delay : 0}ms` }}
      className={`absolute overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.16)] transition-[transform,opacity] duration-1000 motion-reduce:transform-none! motion-reduce:opacity-100! ${EASE} ${on ? "opacity-100" : "opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

function CardText({ title, text, href, link }: { title: string; text: string; href: string; link: string }) {
  return (
    <>
      <h3 className="m-0 mt-7 text-[clamp(24px,2.2vw,32px)] leading-[1.15] font-extrabold tracking-[-0.04em] text-black">{title}</h3>
      <p className="m-0 mt-3 max-w-[56ch] text-[17px] leading-[1.6] text-[#4a4a4a] max-md:text-base">{text}</p>
      <Link href={href} className="group/link mt-6 inline-flex items-center gap-4 border-b-2 border-black pb-2 text-[17px] font-bold tracking-[-0.02em] text-black no-underline">
        {link}
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={`transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 ${EASE}`}>
          <path d="M3 13 13 3M5 3h8v8" />
        </svg>
      </Link>
    </>
  );
}

/** Two large cards: a material board and one image in three render stages */
export default function Showcase({ data }: { data: RenderingService["showcase"] }) {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [stage, setStage] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // plays sketch -> clay -> final once; stops as soon as a button is used
  useEffect(() => {
    if (!on) return;
    const next = (n: number) => () => {
      if (!touched.current) setStage(n);
    };
    const a = setTimeout(next(1), 1700);
    const b = setTimeout(next(2), 3500);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [on]);

  const pick = (i: number) => data.items[i % Math.max(1, data.items.length)];
  const [a, b, c] = [pick(0), pick(1), pick(3)];

  return (
    <section className="relative z-2 bg-[#FAF9F6] py-24 text-black max-md:py-14">
      <div className={pageContainer}>
        <SplitReveal
          text={data.title}
          className="max-w-[960px] text-[clamp(32px,4.4vw,60px)] leading-[1.06] font-black tracking-[-0.05em] text-black"
        />

        <div ref={root} className="mt-14 grid grid-cols-2 gap-x-8 gap-y-14 max-md:mt-9 max-md:grid-cols-1">
          {/* ---- 1) material board ---- */}
          <div className="md:order-2">
            {/* same height as the other card: 5:4 image + 53px button row */}
            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#ece9e2,#d9d4c9)] pb-[calc(80%+53px)]">
              <Piece on={on} delay={0} from="translate(-60px,-30px)" className="top-[3%] left-[2.5%] h-[56%] w-[61%]">
                {a && <img src={a.image} alt={a.title} loading="lazy" className={COVER} />}
              </Piece>
              <Piece on={on} delay={120} from="translate(70px,-30px)" className="top-[3%] left-[65.5%] h-[41%] w-[32%]">
                {b && <img src={b.image} alt={b.title} loading="lazy" className={COVER} />}
              </Piece>
              {SWATCHES.map((color, i) => (
                <Piece key={color} on={on} delay={260 + i * 60} from="translateY(50px)" className={`top-[47%] h-[12%] w-[5.5%] ${SWATCH_X[i] ?? ""}`}>
                  <span className="absolute inset-0" style={{ background: color }} />
                </Piece>
              ))}
              {/* pencil drawing on paper */}
              <Piece on={on} delay={200} from="translate(-60px,60px) rotate(-5deg)" className="top-[62%] left-[5%] h-[34%] w-[49%] bg-white">
                <span className="absolute inset-[5%]">{a && <Sketch src={a.image} />}</span>
              </Piece>
              {/* timber slats and one more reference */}
              <Piece on={on} delay={420} from="translate(80px,40px)" className="top-[62%] left-[77%] h-[34%] w-[20.5%] bg-[repeating-linear-gradient(90deg,#b98350_0_11px,#8f5c31_11px_13px,#3a2413_13px_18px)]" />
              <Piece on={on} delay={340} from="translateY(80px)" className="top-[66%] left-[57%] h-[27%] w-[27%]">
                {c && <img src={c.image} alt={c.title} loading="lazy" className={COVER} />}
              </Piece>
            </div>
            <CardText
              title="Start with your references."
              text="Send your CAD files, reference photos and material palettes. We bring them together into one clear direction for your render."
              href="/contact"
              link="Start your project"
            />
          </div>

          {/* ---- 2) one image, three stages ---- */}
          <div>
            <div className="border border-black/15 bg-white">
              {/* 5:4 keeps the whole house inside the frame */}
              <div className="relative aspect-[5/4] overflow-hidden">
                <Sketch src={STAGE_IMAGE} alt={`Modern glass house, ${(STAGES[stage] ?? "").toLowerCase()}`} />
                {["brightness-[1.5] contrast-[0.62] grayscale", ""].map((look, i) => (
                  <img
                    key={i}
                    src={STAGE_IMAGE}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={`${COVER} transition-[clip-path] duration-[1300ms] ${EASE} ${look} ${stage > i ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
                  />
                ))}
              </div>
              <div role="group" aria-label="Render stage" className="grid grid-cols-3 border-t border-black/15">
                {STAGES.map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={stage === i}
                    onClick={() => {
                      touched.current = true;
                      setStage(i);
                    }}
                    className={`h-[52px] cursor-pointer border-black/15 px-2 text-[15px] font-bold tracking-[-0.02em] transition-colors duration-300 not-first:border-l focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0096f5] max-xs:text-[14px] ${stage === i ? "bg-black text-white" : "bg-white text-black hover:bg-black/5"}`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <CardText
              title="Approve every stage."
              text="Review the sketch and the clay model before we add light, materials and texture. You always know what the final image will look like."
              href="/services/architectural-rendering-services"
              link="See our rendering process"
            />
          </div>
        </div>
      </div>
    </section>
  );
}