"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";
import { play } from "./fx";

/* ========================================================================== */
/*  Bada Christmas tree (apna banaya SVG)                                      */
/*   lit = false : lights band, star pe chamakta ring ("tap me")              */
/*   lit = true  : neeche se upar ek-ek bulb jalta hai, golden garland        */
/*                 khinchti hai, star chamak ke ghoomta hai, phir bulbs        */
/*                 jhilmilate rehte hain                                       */
/* ========================================================================== */

type P = [number, number];
const COLORS = ["#ff4d5e", "#ffd166", "#4ade80", "#60a5fa", "#f472b6", "#fb923c"];

/* quadratic curve pe point */
const qp = (a: P, b: P, c: P, t: number): P => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1],
];

/* golden garlands (upar se niche) + har garland pe kitne bulb */
const GARLANDS: { p: [P, P, P]; n: number }[] = [
  { p: [[94, 86], [121, 100], [147, 87]], n: 4 },
  { p: [[73, 131], [118, 154], [166, 128]], n: 6 },
  { p: [[56, 183], [122, 208], [185, 178]], n: 7 },
  { p: [[40, 233], [118, 262], [200, 228]], n: 9 },
];

/* neeche wale bulb pehle jalte hain */
const BULBS = GARLANDS.flatMap((g, gi) =>
  Array.from({ length: g.n }, (_, k) => {
    const [x, y] = qp(...g.p, 0.08 + (0.84 * k) / (g.n - 1));
    return { x, y, c: COLORS[(gi * 3 + k) % COLORS.length], gi };
  }),
).map((b, i, all) => ({ ...b, order: all.length - 1 - i }));

const TIERS = [
  "M120 138 L24 250 Q120 274 216 250 Z",
  "M120 104 L40 200 Q120 220 200 200 Z",
  "M120 70 L58 150 Q120 166 182 150 Z",
  "M120 40 L78 100 Q120 112 162 100 Z",
];
/* har tier ka left half halka (3D feel) */
const SHINE = ["M120 138 L24 250 Q72 264 120 266 Z", "M120 104 L40 200 Q80 212 120 214 Z", "M120 70 L58 150 Q90 160 120 161 Z", "M120 40 L78 100 Q100 107 120 109 Z"];

const BALLS: { x: number; y: number; c: string }[] = [
  { x: 108, y: 116, c: "#ef4444" },
  { x: 140, y: 112, c: "#fbbf24" },
  { x: 90, y: 166, c: "#fbbf24" },
  { x: 152, y: 162, c: "#ef4444" },
  { x: 120, y: 176, c: "#e2e8f0" },
  { x: 72, y: 218, c: "#ef4444" },
  { x: 106, y: 226, c: "#e2e8f0" },
  { x: 150, y: 222, c: "#fbbf24" },
  { x: 178, y: 212, c: "#e2e8f0" },
];

const star = (cx: number, cy: number, R: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(" ");

export default function ChristmasTree({ lit, className }: { lit: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);

  // sab bulb jal jaane ke baad: random jhilmil
  useEffect(() => {
    if (!lit || !svg.current) return;
    let anims: (Animation | null)[] = [];
    const t = setTimeout(() => {
      anims = Array.from(svg.current?.querySelectorAll("[data-glow]") ?? []).map((el, i) =>
        play(el, [{ opacity: 0.9 }, { opacity: 0.15 }, { opacity: 0.9 }], {
          duration: 900 + ((i * 337) % 1300),
          delay: (i * 173) % 900,
          iterations: Infinity,
          easing: "ease-in-out",
        }),
      );
      anims.push(
        play(svg.current?.querySelector("[data-star]"), [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], {
          duration: 1800,
          iterations: Infinity,
          easing: "ease-in-out",
        }),
      );
    }, BULBS.length * 55 + 500);
    return () => {
      clearTimeout(t);
      anims.forEach((a) => a?.cancel());
    };
  }, [lit]);

  return (
    <svg ref={svg} viewBox="0 0 240 320" aria-hidden="true" className={cn("overflow-visible", className)}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22865a" />
          <stop offset="1" stopColor="#0c4a30" />
        </linearGradient>
        <radialGradient id={`${id}h`}>
          <stop offset="0" stopColor="#ffe08a" stopOpacity=".95" />
          <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}b`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      {/* zameen ki barf */}
      <ellipse cx="120" cy="300" rx="116" ry="15" fill="#ffffff" opacity=".95" />
      <ellipse cx="120" cy="296" rx="84" ry="7" fill="#e2ecf7" />

      {/* tana */}
      <rect x="109" y="258" width="22" height="30" rx="3" fill="#7c4a2d" />

      {/* gifts */}
      <g>
        <rect x="44" y="266" width="42" height="30" rx="3" fill="#d61f2c" />
        <rect x="61" y="266" width="8" height="30" fill="#fbbf24" />
        <rect x="40" y="260" width="50" height="9" rx="2" fill="#b3121f" />
        <rect x="150" y="258" width="46" height="38" rx="3" fill="#fbbf24" />
        <rect x="169" y="258" width="8" height="38" fill="#d61f2c" />
        <rect x="146" y="251" width="54" height="9" rx="2" fill="#f59e0b" />
        <rect x="118" y="276" width="30" height="21" rx="3" fill="#3b82f6" />
        <rect x="130" y="276" width="6" height="21" fill="#e2e8f0" />
      </g>

      {/* tiers */}
      {TIERS.map((d, i) => (
        <g key={d}>
          <path d={d} fill={`url(#${id}g)`} stroke="#0a3d27" strokeWidth="1" />
          <path d={SHINE[i]} fill="#ffffff" opacity=".07" />
        </g>
      ))}

      {/* ornaments */}
      {BALLS.map((b) => (
        <g key={`${b.x}-${b.y}`}>
          <circle cx={b.x} cy={b.y} r="5.5" fill={b.c} />
          <circle cx={b.x - 1.8} cy={b.y - 1.8} r="1.6" fill="#fff" opacity=".7" />
        </g>
      ))}

      {/* golden garlands (light pe khinchti hain) */}
      {GARLANDS.map((g, i) => (
        <path
          key={i}
          d={`M${g.p[0].join(" ")} Q${g.p[1].join(" ")} ${g.p[2].join(" ")}`}
          fill="none"
          stroke="#f5c451"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={lit ? 0 : 1}
          className="transition-[stroke-dashoffset] duration-[1200ms] ease-out"
          style={{ transitionDelay: `${(GARLANDS.length - i) * 180}ms` }}
        />
      ))}

      {/* bulbs: glow + core */}
      {BULBS.map((b) => (
        <g key={`${b.x}-${b.y}`}>
          <circle
            data-glow
            cx={b.x}
            cy={b.y}
            r="7"
            fill={b.c}
            filter={`url(#${id}b)`}
            className="transition-opacity duration-300"
            style={{ opacity: lit ? 0.9 : 0, transitionDelay: `${b.order * 55}ms` }}
          />
          <circle
            cx={b.x}
            cy={b.y}
            r="3.4"
            className="transition-[fill] duration-300"
            style={{ fill: lit ? b.c : "#2b3b4a", transitionDelay: `${b.order * 55}ms` }}
          />
        </g>
      ))}

      {/* star */}
      <g data-star className="origin-center [transform-box:fill-box]">
        <circle cx="120" cy="34" r="30" fill={`url(#${id}h)`} className="transition-opacity duration-700" style={{ opacity: lit ? 1 : 0, transitionDelay: lit ? `${BULBS.length * 55}ms` : "0ms" }} />
        {!lit && <circle cx="120" cy="34" r="20" fill="none" stroke="#ffd166" strokeWidth="2" className="origin-center [transform-box:fill-box] motion-safe:animate-ping" />}
        <polygon
          points={star(120, 34, 17, 7.5)}
          stroke="#b45309"
          strokeWidth="1"
          className="transition-[fill] duration-500"
          style={{ fill: lit ? "#ffd166" : "#c9a54a", transitionDelay: lit ? `${BULBS.length * 55}ms` : "0ms" }}
        />
      </g>
    </svg>
  );
}

/* ========================================================================== */
/*  Chhota tree icon (bar + floating button ke liye), bulbs jhilmilate hain   */
/* ========================================================================== */
export function MiniTree({ className }: { className?: string }) {
  const dots: [number, number, string][] = [
    [20, 16, "#ff4d5e"],
    [16, 24, "#ffd166"],
    [25, 25, "#60a5fa"],
    [13, 33, "#4ade80"],
    [21, 34, "#ff4d5e"],
    [29, 32, "#ffd166"],
  ];
  return (
    <svg viewBox="0 0 40 48" aria-hidden="true" className={className}>
      <rect x="17.5" y="38" width="5" height="7" rx="1" fill="#7c4a2d" />
      <path d="M20 22 L7 39 Q20 42 33 39 Z" fill="#15803d" />
      <path d="M20 14 L10 29 Q20 32 30 29 Z" fill="#1a9a55" />
      <path d="M20 7 L13 19 Q20 21 27 19 Z" fill="#22b866" />
      {dots.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="1.7" fill={c} className="motion-safe:animate-pulse" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <polygon points={star(20, 6, 5, 2.2)} fill="#ffd166" />
    </svg>
  );
}
