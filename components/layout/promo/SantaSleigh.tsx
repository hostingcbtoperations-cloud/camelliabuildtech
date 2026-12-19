"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import { isPromoLive, openPromo } from "@/lib/content/promo";
import { play, reducedMotion } from "./fx";

/* ========================================================================== */
/*  1) SantaSleigh  : Santa sleigh + reindeer RANDOM aate hain: kabhi left,   */
/*                    kabhi right se; lehar / gota / chadhaai wali udaan;     */
/*                    random oonchai, speed aur time. Udte hue parachute pe   */
/*                    gift giraate hain: gift ya Santa pakdo -> offer popup.  */
/*  2) WalkingSanta : footer ki barf pe Santa random taraf se chalta aata hai,*/
/*                    beech me rukta hai, haath hila ke kuch bolta hai.       */
/*  Sab apne banaye SVG, animation Web Animations API se (koi CSS file nahi). */
/*  "Reduce motion" on ho to Santa nahi aata.                                  */
/* ========================================================================== */

/* -------- reindeer (left ki taraf mooh), legs alag hilti hain -------- */
function Reindeer({ x, y, lead }: { x: number; y: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-bob>
      {/* peeche ki taangen */}
      <g data-leg="b" className="origin-top [transform-box:fill-box]">
        <path d="M16 6 L22 20 L20 21" stroke="#6b4423" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M11 7 L15 21 L13 22" stroke="#5a381c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>
      {/* aage ki taangen */}
      <g data-leg="f" className="origin-top [transform-box:fill-box]">
        <path d="M-12 5 L-20 16 L-22 15" stroke="#6b4423" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M-7 6 L-13 18 L-15 17" stroke="#5a381c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>
      {/* body */}
      <ellipse cx="2" cy="0" rx="21" ry="10" fill="#8b5a2b" />
      <ellipse cx="0" cy="4" rx="15" ry="5" fill="#c89a6a" opacity=".7" />
      <path d="M22 -3 q7 -4 6 3" fill="#f3e3cf" />
      {/* gardan + sir */}
      <path d="M-14 -4 L-22 -18 L-14 -20 L-8 -6 Z" fill="#8b5a2b" />
      <ellipse cx="-24" cy="-20" rx="9" ry="6" fill="#8b5a2b" transform="rotate(-15 -24 -20)" />
      <circle cx="-23" cy="-22" r="1.3" fill="#1f2937" />
      <path d="M-18 -25 l3 -4" stroke="#6b4423" strokeWidth="2" strokeLinecap="round" />
      {/* seeng */}
      <path d="M-20 -25 L-16 -38 M-17 -34 L-11 -38 M-18 -30 L-12 -31 M-24 -26 L-26 -38 M-25 -34 L-31 -37" stroke="#6b4423" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* naak */}
      {lead ? (
        <>
          <circle data-nose cx="-33" cy="-18" r="7" fill="#ff4d5e" opacity=".45" className="origin-center [transform-box:fill-box]" />
          <circle cx="-33" cy="-18" r="3.2" fill="#ef4444" />
        </>
      ) : (
        <circle cx="-32" cy="-18" r="2.4" fill="#3b2412" />
      )}
      {/* gale ka patta */}
      <path d="M-16 -9 L-9 -4" stroke="#d61f2c" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-12" cy="-5" r="1.8" fill="#fbbf24" />
      </g>
    </g>
  );
}

function Sleigh({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
  return (
    <svg ref={svgRef} viewBox="0 0 340 120" className="h-auto w-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.35)]" aria-hidden="true">
      <defs>
        <linearGradient id="sl-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="1" stopColor="#a50f20" />
        </linearGradient>
        <radialGradient id="sl-dust">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* jaadui dhool (peeche, right side) */}
      <g data-dust>
        {[
          [318, 78, 6],
          [334, 70, 4.5],
          [348, 82, 4],
          [362, 72, 3],
          [376, 80, 2.4],
          [390, 74, 1.8],
        ].map(([cx = 0, cy = 0, r = 0], i) => (
          <circle key={i} cx={cx} cy={cy} r={r * 2.2} fill="url(#sl-dust)" opacity={1 - i * 0.13} />
        ))}
        <path d="M305 80 Q350 66 400 76" stroke="#ffd166" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" fill="none" opacity=".8" />
      </g>

      {/* lagaam (reins) */}
      <path d="M40 50 Q90 44 120 54 Q170 60 222 56" stroke="#7c4a2d" strokeWidth="1.6" fill="none" />
      <path d="M40 50 Q90 52 120 54" stroke="#fbbf24" strokeWidth="1" fill="none" opacity=".8" />

      <Reindeer x={52} y={62} lead />
      <Reindeer x={128} y={66} />

      {/* sleigh */}
      <g>
        {/* bori */}
        <ellipse cx="292" cy="44" rx="20" ry="18" fill="#8a5a33" />
        <path d="M280 30 q12 -8 24 0" stroke="#5e3b1e" strokeWidth="3" fill="none" />
        <rect x="282" y="20" width="12" height="12" fill="#16a34a" />
        <rect x="287" y="20" width="3" height="12" fill="#fbbf24" />
        <rect x="296" y="24" width="9" height="9" fill="#3b82f6" />

        {/* Santa */}
        <ellipse cx="248" cy="48" rx="18" ry="17" fill="#d61f2c" />
        <rect x="232" y="54" width="32" height="5" fill="#1f2937" />
        <rect x="245" y="54" width="6" height="5" fill="#fbbf24" />
        <path d="M232 46 Q226 52 222 56" stroke="#d61f2c" strokeWidth="7" strokeLinecap="round" />
        <circle cx="221" cy="57" r="3.6" fill="#1f2937" />
        {/* hilta haath */}
        <g data-wave className="origin-bottom-left [transform-box:fill-box]">
          <path d="M258 42 Q266 34 268 22" stroke="#d61f2c" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="268" cy="20" r="3.8" fill="#1f2937" />
        </g>
        <circle cx="245" cy="26" r="9" fill="#f4c7a3" />
        <path d="M236 27 Q236 44 245 46 Q254 44 254 27 Q250 33 245 32 Q240 33 236 27 Z" fill="#ffffff" />
        <path d="M239 29 Q245 33 251 29" stroke="#e5e7eb" strokeWidth="2" fill="none" />
        <circle cx="240" cy="27" r="2" fill="#f08a8a" />
        <circle cx="242" cy="23" r="1.2" fill="#1f2937" />
        {/* topi (peeche udti hui) */}
        <path d="M236 19 Q246 6 258 14 Q268 18 274 30 L262 22 Z" fill="#d61f2c" />
        <rect x="234" y="17" width="22" height="5" fill="#ffffff" transform="rotate(-8 245 19)" />
        <circle cx="275" cy="31" r="4" fill="#ffffff" />

        {/* sleigh ki body */}
        <path d="M206 58 Q198 74 214 80 L304 80 Q322 80 322 62 L322 36 Q322 26 312 30 L308 58 Z" fill="url(#sl-body)" stroke="#fbbf24" strokeWidth="2.2" />
        <path d="M214 66 L300 66" stroke="#fbbf24" strokeWidth="1.4" opacity=".8" />
        <path d="M228 70 q8 -6 16 0 q8 6 16 0 q8 -6 16 0 q8 6 16 0" stroke="#fde68a" strokeWidth="1.4" fill="none" />
        {/* runner */}
        <path d="M222 80 L222 90 M296 80 L296 90" stroke="#c99a3a" strokeWidth="2.4" />
        <path d="M196 86 Q200 94 214 92 L308 92 Q326 92 326 82" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

/* random number helpers */
const rand = (a: number, b: number) => a + Math.random() * (b - a);
// array kabhi khaali nahi hota, isliye T hi lautata hai (noUncheckedIndexedAccess ke saath bhi)
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)] as T;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* Parachute pe girta gift (click -> offer) */
function dropGift(layer: HTMLElement, x: number, y: number) {
  const colors = [
    ["#d61f2c", "#fbbf24"],
    ["#16a34a", "#fde68a"],
    ["#3b82f6", "#ffffff"],
    ["#f5c451", "#d61f2c"],
  ];
  const [box, rib] = pick(colors);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "Catch the gift: open Christmas offer");
  btn.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:46px;height:70px;padding:0;border:0;background:none;cursor:pointer;pointer-events:auto;`;
  btn.innerHTML = `<svg viewBox="0 0 46 70" width="46" height="70" style="overflow:visible;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))">
    <path d="M3 22 Q23 -6 43 22 Z" fill="#ffffff"/>
    <path d="M3 22 Q8 12 13 22 Z M23 22 Q28 6 33 22 Z" fill="#ef4444"/>
    <path d="M3 22 Q23 -6 43 22" stroke="#e5e7eb" fill="none"/>
    <path d="M4 22 L16 46 M42 22 L30 46 M23 22 L23 46" stroke="#94a3b8" stroke-width="1"/>
    <rect x="12" y="46" width="22" height="20" fill="${box}"/>
    <rect x="21" y="46" width="4" height="20" fill="${rib}"/>
    <rect x="10" y="42" width="26" height="6" fill="${box}" style="filter:brightness(.85)"/>
    <rect x="21" y="42" width="4" height="6" fill="${rib}"/>
    <path d="M23 42c-3-6-9-7-9-3s5 3 9 3zM23 42c3-6 9-7 9-3s-5 3-9 3z" fill="${rib}"/>
  </svg>`;
  btn.onclick = () => {
    btn.animate([{ transform: "scale(1)" }, { transform: "scale(1.6)", opacity: 0 }], { duration: 350, fill: "forwards" });
    openPromo();
  };
  layer.appendChild(btn);
  const H = window.innerHeight;
  const drift = rand(-80, 80);
  const fall = btn.animate(
    [
      { transform: "translate(-50%,0) rotate(0deg) scale(.4)", opacity: 0 },
      { transform: `translate(calc(-50% + ${drift * 0.2}px),40px) rotate(-10deg) scale(1)`, opacity: 1, offset: 0.08 },
      { transform: `translate(calc(-50% + ${drift * 0.5}px),${(H - y) * 0.35}px) rotate(10deg)`, offset: 0.35 },
      { transform: `translate(calc(-50% + ${drift * 0.2}px),${(H - y) * 0.65}px) rotate(-9deg)`, offset: 0.65 },
      { transform: `translate(calc(-50% + ${drift}px),${H - y + 40}px) rotate(6deg)`, opacity: 0.9 },
    ],
    { duration: rand(9000, 12000), easing: "linear", fill: "forwards" },
  );
  fall.onfinish = () => btn.remove();
}

type Path = "wave" | "swoop" | "climb";

export default function SantaSleigh() {
  const [on, setOn] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLButtonElement>(null);
  const flip = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [say, setSay] = useState("Ho ho ho! Catch me 🎁");

  useEffect(() => {
    if (isPromoLive() && !reducedMotion()) setOn(true);
  }, []);

  useEffect(() => {
    if (!on) return;
    const el = fly.current;
    const lay = layer.current;
    if (!el || !lay) return;
    let alive = true;
    let current: Animation | null = null;

    // reindeer ki taangen + dhool hamesha chalti rahein
    const loops = [
      ...Array.from(svg.current?.querySelectorAll("[data-leg]") ?? []).map((g, i) =>
        play(g, [{ transform: "rotate(-22deg)" }, { transform: "rotate(22deg)" }], {
          duration: 340,
          delay: (i % 2) * 170,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
        }),
      ),
      play(svg.current?.querySelector("[data-dust]"), [{ opacity: 1 }, { opacity: 0.45 }], { duration: 500, iterations: Infinity, direction: "alternate" }),
      ...Array.from(svg.current?.querySelectorAll("[data-bob]") ?? []).map((g, i) =>
        play(g, [{ transform: "translateY(0)" }, { transform: "translateY(-4px)" }], { duration: 340, delay: i * 120, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }),
      ),
      play(svg.current?.querySelector("[data-nose]"), [{ opacity: 0.2, transform: "scale(.7)" }, { opacity: 0.9, transform: "scale(1.5)" }], {
        duration: 600,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      }),
      play(svg.current?.querySelector("[data-wave]"), [{ transform: "rotate(0deg)" }, { transform: "rotate(-35deg)" }], {
        duration: 380,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      }),
    ];

    const flight = async () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const sw = el.offsetWidth || 300;
      const head = document.getElementById("header")?.getBoundingClientRect().bottom ?? 120;
      const top = Math.max(head + 60, 140);
      const bottom = Math.max(top + 80, H * 0.6);
      const ltr = Math.random() < 0.5; // kis taraf se aaye
      const path: Path = pick(["wave", "wave", "swoop", "climb"]);
      const base = rand(top + 40, bottom - 40);
      const amp = rand(30, 70);
      const freq = rand(1.5, 3.5);
      const dur = rand(9000, 15000);
      const scale = rand(0.8, 1.1);
      const loop = Math.random() < 0.4; // kabhi-kabhi hawa me pura chakkar
      const R = rand(55, 80);
      const dir = ltr ? 1 : -1;

      const yAt = (t: number) => {
        if (path === "swoop") return top + 20 + Math.sin(t * Math.PI) * (bottom - top - 40); // neeche gota, phir upar
        if (path === "climb") return bottom - t * (bottom - top) + Math.sin(t * Math.PI * 4) * 14; // neeche se upar chadhaai
        return base + Math.sin(t * Math.PI * freq) * amp; // lehar
      };
      const N = 90;
      const frames: Keyframe[] = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const x = ltr ? -sw - 40 + t * (W + sw + 80) : W + 40 - t * (W + sw + 80);
        const y = Math.min(Math.max(yAt(t), top), H - 160);
        const dy = yAt(Math.min(1, t + 0.01)) - yAt(t);
        let tilt = Math.max(-14, Math.min(14, (dy / 3) * (ltr ? 1 : -1)));
        let lx = 0;
        let ly = 0;
        if (loop && t > 0.42 && t < 0.6) {
          const th = ((t - 0.42) / 0.18) * Math.PI * 2;
          lx = -dir * R * Math.sin(th);
          ly = -R * (1 - Math.cos(th));
          tilt += -dir * ((th * 180) / Math.PI);
        }
        frames.push({
          transform: `translate(${(x + lx).toFixed(1)}px,${(y + ly).toFixed(1)}px) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(2)})`,
        });
      }

      if (flip.current) flip.current.style.transform = ltr ? "scaleX(-1)" : "none";
      setSay(loop ? "Watch this! Wheee! 🎢" : pick(["Ho ho ho! Catch me 🎁", "Catch a falling gift! 🎁", "20% off is flying by! ✨", "Merry Christmas! 🎄"]));

      current = play(el, frames, { duration: dur, easing: "linear", fill: "both" });
      if (!current) return;

      // sleigh ke peeche chamakti chingariyan
      const trail = setInterval(() => {
        const r = el.getBoundingClientRect();
        if (r.right < 0 || r.left > W) return;
        const sx = ltr ? r.left + r.width * 0.04 : r.right - r.width * 0.04;
        const sy = r.top + r.height * 0.72 + rand(-8, 8);
        const p = document.createElement("span");
        const gold = Math.random() < 0.7;
        p.textContent = Math.random() < 0.5 ? "✦" : "•";
        p.style.cssText = `position:absolute;left:${sx}px;top:${sy}px;font-size:${rand(8, 16)}px;line-height:1;color:${gold ? "#ffd166" : "#ffffff"};text-shadow:0 0 8px ${gold ? "#ffb02e" : "#bfdbfe"};pointer-events:none;`;
        lay.appendChild(p);
        p.animate(
          [
            { transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 1 },
            { transform: `translate(calc(-50% + ${-dir * rand(20, 60)}px), calc(-50% + ${rand(20, 70)}px)) scale(.2) rotate(${rand(-180, 180)}deg)`, opacity: 0 },
          ],
          { duration: rand(700, 1300), easing: "cubic-bezier(.2,.7,.3,1)" },
        ).onfinish = () => p.remove();
      }, 55);

      // udaan ke beech 1-3 gift giraao
      const drops = Math.floor(rand(1, 4));
      const timers = Array.from({ length: drops }, () =>
        setTimeout(() => {
          const r = el.getBoundingClientRect();
          if (alive && r.right > 40 && r.left < W - 40) dropGift(lay, r.left + r.width * (ltr ? 0.25 : 0.75), r.top + r.height * 0.6);
        }, rand(0.2, 0.8) * dur),
      );
      try {
        await current.finished;
      } catch {
        /* cancel hua */
      }
      timers.forEach(clearTimeout);
      clearInterval(trail);
    };

    (async () => {
      await wait(rand(2500, 5000)); // pehli baar
      while (alive) {
        await flight();
        if (!alive) break;
        await wait(rand(9000, 22000)); // agli udaan random time baad
      }
    })();

    return () => {
      alive = false;
      current?.cancel();
      loops.forEach((a) => a?.cancel());
    };
  }, [on]);

  if (!on) return null;

  return (
    <div ref={layer} className="pointer-events-none fixed inset-0 z-[97] overflow-hidden">
      <button
        ref={fly}
        type="button"
        onClick={openPromo}
        aria-label="Santa is here! Open the Christmas offer"
        className="group pointer-events-auto absolute top-0 left-0 w-[330px] cursor-pointer max-md:w-[200px]"
        style={{ transform: "translate(-600px, 0)" }}
      >
        <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 text-[12px] font-bold whitespace-nowrap text-[#c8102e] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110 max-md:-top-6 max-md:text-[10.5px]">
          {say}
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-white" />
        </span>
        <div ref={flip}>
          <Sleigh svgRef={svg} />
        </div>
      </button>
    </div>
  );
}

/* ========================================================================== */
/*  Footer ki barf pe chalta Santa (right ki taraf mooh)                      */
/* ========================================================================== */
function SantaWalker({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
  return (
    <svg ref={svgRef} viewBox="0 0 70 92" className="h-full w-auto overflow-visible" aria-hidden="true">
      <ellipse cx="36" cy="88" rx="18" ry="3.5" fill="#94a3b8" opacity=".45" />
      {/* bori (peeche) */}
      <ellipse cx="17" cy="38" rx="15" ry="18" fill="#8a5a33" />
      <path d="M8 24 q9 -7 18 0" stroke="#5e3b1e" strokeWidth="3" fill="none" />
      <rect x="10" y="14" width="10" height="10" fill="#16a34a" />
      <rect x="14" y="14" width="2.5" height="10" fill="#fbbf24" />
      <circle cx="24" cy="18" r="4" fill="#ef4444" />
      {/* peeche wali taang */}
      <g data-leg className="origin-top [transform-box:fill-box]">
        <rect x="27" y="60" width="8" height="17" fill="#b3121f" />
        <ellipse cx="33" cy="80" rx="7" ry="4" fill="#111827" />
      </g>
      {/* body */}
      <ellipse cx="37" cy="50" rx="15" ry="17" fill="#d61f2c" />
      <rect x="22" y="63" width="30" height="5" fill="#ffffff" />
      <rect x="22" y="53" width="30" height="5" fill="#1f2937" />
      <rect x="34" y="52.5" width="6" height="6" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
      <path d="M37 36 L37 63" stroke="#ffffff" strokeWidth="3" />
      {/* aage wali taang */}
      <g data-leg className="origin-top [transform-box:fill-box]">
        <rect x="37" y="60" width="8" height="17" fill="#d61f2c" />
        <ellipse cx="43" cy="80" rx="7" ry="4" fill="#1f2937" />
      </g>
      {/* bori pakda haath */}
      <path d="M29 40 Q22 34 20 24" stroke="#d61f2c" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="20" cy="24" r="3.4" fill="#1f2937" />
      {/* hilta haath */}
      <g data-arm className="origin-top-left [transform-box:fill-box]">
        <path d="M46 42 Q54 46 57 52" stroke="#d61f2c" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="57.5" cy="53" r="3.4" fill="#1f2937" />
      </g>
      {/* sir */}
      <circle cx="40" cy="25" r="9" fill="#f4c7a3" />
      <path d="M31 26 Q31 44 40 46 Q50 44 50 26 Q46 32 40 31 Q35 32 31 26 Z" fill="#ffffff" />
      <path d="M35 29 Q41 33 47 29" stroke="#e5e7eb" strokeWidth="2" fill="none" />
      <circle cx="47" cy="26" r="2.2" fill="#f08a8a" />
      <circle cx="44" cy="21" r="1.3" fill="#1f2937" />
      {/* topi (peeche latakti) */}
      <path d="M31 19 Q39 4 52 15 L48 17 Q38 10 28 26 Z" fill="#d61f2c" />
      <path d="M31 19 Q24 22 22 30" stroke="#d61f2c" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="21.5" cy="31" r="4" fill="#ffffff" />
      <rect x="30" y="16" width="23" height="5" fill="#ffffff" transform="rotate(-6 41 18)" />
    </svg>
  );
}

const MESSAGES = ["Ho ho ho! 🎅", "Merry Christmas! 🎄", "20% off inside! 🎁", "Got a project? Let's talk! ✨", "Happy New Year! 🎉"];

export function WalkingSanta() {
  const wrap = useRef<HTMLDivElement>(null);
  const flip = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [say, setSay] = useState<string | null>(null);

  useEffect(() => {
    const el = wrap.current;
    const host = el?.parentElement;
    if (!el || !host || reducedMotion()) return;
    let alive = true;
    let move: Animation | null = null;

    // chalne wali animation (rukte waqt pause)
    const walk = [
      play(body.current, [{ transform: "translateY(0) rotate(-2deg)" }, { transform: "translateY(-4px) rotate(2deg)" }], {
        duration: 330,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      }),
      ...Array.from(svg.current?.querySelectorAll("[data-leg]") ?? []).map((g, i) =>
        play(g, [{ transform: "rotate(-24deg)" }, { transform: "rotate(24deg)" }], {
          duration: 330,
          delay: i * 330,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
        }),
      ),
    ];
    const arm = svg.current?.querySelector("[data-arm]");
    let armAnim: Animation | null = play(arm, [{ transform: "rotate(10deg)" }, { transform: "rotate(-25deg)" }], {
      duration: 420,
      iterations: Infinity,
      direction: "alternate",
      easing: "ease-in-out",
    });
    let walking = false;
    const setWalking = (yes: boolean) => {
      walking = yes;
      walk.forEach((a) => (yes ? a?.play() : a?.pause()));
    };
    const footX = () => el.getBoundingClientRect().left - host.getBoundingClientRect().left + el.offsetWidth / 2;

    // barf pe pairon ke nishaan (dheere-dheere mit jaate hain)
    let side = 1;
    const steps = setInterval(() => {
      if (!walking) return;
      side *= -1;
      const f = document.createElement("span");
      f.style.cssText = `position:absolute;left:${footX() + side * 5}px;bottom:${host.clientHeight < 100 ? 5 : 9}px;width:8px;height:3.5px;border-radius:50%;background:rgba(100,116,139,.45);pointer-events:none;`;
      host.appendChild(f);
      f.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 5000 }).onfinish = () => f.remove();
    }, 330);

    // kabhi-kabhi barf pe gift rakh deta hai (click -> offer)
    const leaveGift = () => {
      const g = document.createElement("button");
      g.type = "button";
      g.setAttribute("aria-label", "Santa left a gift: open Christmas offer");
      g.style.cssText = `position:absolute;left:${footX() + 26}px;bottom:${host.clientHeight < 100 ? 6 : 12}px;width:34px;height:34px;padding:0;border:0;background:none;cursor:pointer;pointer-events:auto;`;
      g.innerHTML = `<svg viewBox="0 0 34 34" width="34" height="34" style="overflow:visible;filter:drop-shadow(0 4px 5px rgba(0,0,0,.3))">
        <rect x="4" y="14" width="26" height="18" fill="#d61f2c"/><rect x="15" y="14" width="4" height="18" fill="#fbbf24"/>
        <rect x="2" y="9" width="30" height="7" fill="#b3121f"/><rect x="15" y="9" width="4" height="7" fill="#fbbf24"/>
        <path d="M17 9c-3-6-10-7-10-3s6 3 10 3zM17 9c3-6 10-7 10-3s-6 3-10 3z" fill="#fbbf24"/>
        <path d="M3 10h28" stroke="#fff" stroke-width="2"/></svg>`;
      g.onclick = () => openPromo();
      host.appendChild(g);
      g.animate([{ transform: "translateY(-30px) scale(.3)", opacity: 0 }, { transform: "translateY(4px) scale(1.1)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }], {
        duration: 600,
        easing: "cubic-bezier(.34,1.56,.64,1)",
      });
      const wig = g.animate([{ transform: "rotate(0)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(8deg)" }, { transform: "rotate(0)" }], {
        duration: 700,
        delay: 1500,
        iterations: 6,
        endDelay: 0,
      });
      setTimeout(() => {
        wig.cancel();
        g.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(.6)" }], { duration: 500, fill: "forwards" }).onfinish = () => g.remove();
      }, 9000);
    };

    const go = async (from: number, to: number, speed: number) => {
      move = play(el, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], {
        duration: (Math.abs(to - from) / speed) * 1000,
        easing: "linear",
        fill: "forwards",
      });
      if (move) await move.finished.catch(() => {});
    };

    (async () => {
      await wait(rand(800, 3000));
      while (alive) {
        const W = host.clientWidth;
        const ltr = Math.random() < 0.5; // kis taraf se aaye
        const speed = rand(45, 75); // px / sec
        const start = ltr ? -110 : W + 20;
        const end = ltr ? W + 20 : -110;
        const stopAt = rand(0.25, 0.75) * W; // beech me random jagah rukta hai
        if (flip.current) flip.current.style.transform = ltr ? "none" : "scaleX(-1)";
        el.style.opacity = "1";

        setWalking(true);
        await go(start, stopAt, speed);
        if (!alive) break;

        // rukta hai, zor se haath hilaata hai, kuch bolta hai
        setWalking(false);
        armAnim?.cancel();
        armAnim = play(arm, [{ transform: "rotate(10deg)" }, { transform: "rotate(-70deg)" }], {
          duration: 260,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
        });
        play(body.current, [{ transform: "translateY(0)" }, { transform: "translateY(-10px)" }, { transform: "translateY(0)" }], {
          duration: 500,
          easing: "cubic-bezier(.34,1.56,.64,1)",
        });
        const gift = Math.random() < 0.5;
        if (gift) leaveGift();
        setSay(gift ? "A gift for you! 🎁" : pick(MESSAGES));
        await wait(rand(2200, 3500));
        setSay(null);
        armAnim?.cancel();
        armAnim = play(arm, [{ transform: "rotate(10deg)" }, { transform: "rotate(-25deg)" }], {
          duration: 420,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
        });
        if (!alive) break;

        setWalking(true);
        await go(stopAt, end, speed);
        await wait(rand(2000, 7000)); // screen ke bahar thoda intezaar
      }
    })();

    return () => {
      alive = false;
      clearInterval(steps);
      move?.cancel();
      armAnim?.cancel();
      walk.forEach((a) => a?.cancel());
    };
  }, []);

  return (
    <div ref={wrap} className="absolute bottom-[10px] left-0 h-[96px] opacity-0 max-md:bottom-[6px] max-md:h-[64px]" style={{ transform: "translateX(-200px)" }}>
      <span
        className={`absolute -top-9 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 text-[12px] font-bold whitespace-nowrap text-[#c8102e] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.4)] transition-[opacity,transform] duration-300 max-md:-top-7 max-md:text-[10.5px] ${say ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-90 opacity-0"}`}
      >
        {say ?? MESSAGES[0]}
        <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-white" />
      </span>
      <div ref={flip} className="h-full">
        <div ref={body} className="h-full origin-bottom">
          <SantaWalker svgRef={svg} />
        </div>
      </div>
    </div>
  );
}
