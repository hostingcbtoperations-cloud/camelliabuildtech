"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import type { Crumb } from "@/components/ui/PageHero";
import type { HouseModel, Rect } from "./houseModel";
import poster from "./hero-poster.webp"; // shown only where the browser has no 3D support

/**
 * Scroll story (progress p = 0..1):
 *   0.00  pencil drawing, a frame shows the finished render under the cursor
 *   0.05  the frame opens to the full screen, tool panels slide in
 *   0.32  the villa opens floor by floor (exploded view with labels)
 *   0.56  the floors close, day turns to night, lamps switch on
 *   0.72  night stage: villa on a mirror floor beside the text and button
 * Everything is measured from the bottom of the site header, so nothing sits behind it.
 * While the hero is on screen the site header stays visible; after it, Header.tsx hides and shows as usual.
 */
const LAYERS = [
  { name: "Final render", note: "Print quality", from: 0.26, look: { azimuth: 0.5, evening: 1, sketch: 0 } },
  { name: "Materials", note: "Timber and stone", from: 0.17, look: { azimuth: -0.5, evening: 0, sketch: 0 } },
  { name: "Pencil sketch", note: "Your drawing", from: 0, look: { azimuth: -0.6, evening: 0, sketch: 1 } },
];
const SWATCHES = [["Timber", "#b0713f"], ["Plaster", "#f1efea"], ["Stone", "#55524f"], ["Glass", "#9fc4d8"]] as const;
const VIEWS = [-0.62, 0, 0.62];
/** labels of the exploded view; `at` is a point on the building in metres, `part` the floor it belongs to */
const FLOORS = [
  { title: "Roof", note: "Plaster shell, timber ceiling", at: [2.4, 7, 5.3], part: 3, side: 1 },
  { title: "Upper floor", note: "Bedroom, glass balcony", at: [-9.1, 4.6, 5.3], part: 2, side: -1 },
  { title: "Ground floor", note: "Living, dining, entrance", at: [8.4, 3.4, 4.2], part: 1, side: 1 },
  { title: "Garden", note: "Pool, deck and planting", at: [-11.7, 0, 9], part: 0, side: -1 },
] as const;
const PROMPTS = ["Add timber cladding", "Light the interiors", "Set the scene at dusk"];
/** corners of the selection frame */
const CORNERS = [[0, 0], [1, 0], [1, 1], [0, 1]] as const;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** progress of p inside [a, b], 0..1 */
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

/** split the title in two lines of similar length */
function splitTitle(title: string): string[] {
  const words = title.trim().split(/\s+/);
  let best = 1;
  let min = Infinity;
  for (let i = 1; i < words.length; i++) {
    const longest = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
    if (longest < min) {
      min = longest;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")].filter(Boolean);
}

const CSS = `
html[data-scroll-hero] #header { position: fixed !important; top: var(--sh-top, 0px) !important; transform: none !important; translate: none !important; transition: none !important; }
@keyframes sh-up { from { transform: translateY(105%); } }
@keyframes sh-fade { from { opacity: 0; transform: translateY(16px); } }
@keyframes sh-tick { 0% { transform: translateY(-100%); } 60%, 100% { transform: translateY(100%); } }
@media (prefers-reduced-motion: reduce) { .sh-anim, .sh-anim * { animation: none !important; } }
`;

type Props = { title: string; text: string; button: { label: string; href: string }; crumbs: Crumb[] };

export default function ScrollHero({ title: heading, text: copy, button, crumbs }: Props) {
  const root = useRef<HTMLElement>(null);
  const lines = splitTitle(heading);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends Element = HTMLElement,>(name: string): T => el.querySelector(`[data-sh="${name}"]`) as T;
    const all = <T extends Element = HTMLElement,>(name: string): T[] => Array.from(el.querySelectorAll(`[data-sh="${name}"]`)) as T[];

    const stage = q("stage"), title = q("title"), intro = q("intro"), hint = q("hint"), veil = q("veil"), trail = q("trail");
    const canvas = q<HTMLCanvasElement>("canvas"), still = q("still"), end = q("end"), endItems = all("endItem");
    const frame = q<SVGSVGElement>("frame"), border = q<SVGRectElement>("border"), chip = q("chip"), typed = q("typed");
    const handles = all<SVGRectElement>("handle"), leftPanel = q("left"), rightPanel = q("right");
    const rows = all("row"), views = all("view");
    const notes = all("note"), leaders = all<SVGPolylineElement>("leader"), dots = all<SVGCircleElement>("dot");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    // components/layout/Header.tsx and the Christmas bar above it
    const findHeader = () => document.getElementById("header");
    const barEnd = () => Math.max(0, document.getElementById("promo-bar")?.getBoundingClientRect().bottom ?? 0);
    const page = document.documentElement;
    let header = findHeader();

    let vw = 0, vh = 0, mobile = false;
    let first = { head: 0, room: 0, houseY: 0, house: 0, introTop: 0 };
    let last3 = { cx: 0, cy: 0, size: 0 }, endLeft = 0, endTop = 0, endScale = 1;
    let inset = -1, bar = 0;
    let p = -1, raf = 0, last = performance.now(), visible = true, alive = true;
    let house: HouseModel | null = null;
    let readyAt = 0; // when the 3D model (or its fallback) is on screen
    let slow = 0, frames = 0;
    const mouse = { x: 0, y: 0, at: -1e9 };
    const f = { x: 0, y: 0, tilt: 0, init: false };

    const layout = () => {
      vw = stage.clientWidth;
      vh = stage.clientHeight;
      mobile = vw < 768;
      const headH = header?.offsetHeight ?? 0;
      bar = document.getElementById("promo-bar")?.offsetHeight ?? 0;
      // space above the hero on the first screen: the header, or whatever the page has there
      const head = clamp(Math.max(el.getBoundingClientRect().top + window.scrollY, headH + bar), 0, vh * 0.3);
      const room = vh - head;

      /* first screen: title, building and button share `room` */
      if (mobile) {
        const size = Math.min(vw * 0.125, room * 0.075);
        title.style.fontSize = `${size}px`;
        // long titles: at most a third of the screen
        const over = title.offsetHeight / (room * 0.3);
        if (over > 1) title.style.fontSize = `${size / Math.sqrt(over)}px`;
      }
      else {
        title.style.fontSize = "100px";
        const widest = Math.max(1, ...all("line").map((n) => n.getBoundingClientRect().width));
        title.style.fontSize = `${Math.min((vw * 0.88 * 100) / widest, room * 0.178)}px`;
      }
      const titleTop = room * 0.045;
      title.style.top = `${titleTop}px`;
      trail.style.top = `${room - trail.offsetHeight}px`;
      const introTop = room - (mobile ? trail.offsetHeight + room * 0.03 : room * 0.055) - intro.offsetHeight;
      intro.style.top = `${introTop}px`;
      veil.style.top = `${introTop - 30}px`;
      const titleEnd = titleTop + title.offsetHeight;
      const free = introTop - titleEnd + parseFloat(title.style.fontSize) * (mobile ? 0.1 : 0.62);
      const size = Math.min(free / 1.42, vw * (mobile ? 0.32 : 0.25));
      first = { head, room, introTop, house: size, houseY: introTop - 6 - size * 0.7 };

      /* last screen: text column on the left edge of the logo, building in the rest */
      const logo = header?.querySelector("img")?.getBoundingClientRect();
      const top = clamp(headH, 0, vh * 0.24), area = vh - top;
      if (mobile) {
        trail.style.left = "0px";
        const space = area * 0.56;
        endScale = Math.min(1, space / Math.max(1, end.offsetHeight));
        endLeft = (vw - end.offsetWidth * endScale) / 2;
        endTop = vh - area * 0.04 - end.offsetHeight * endScale;
        const size2 = Math.min((endTop - top) / 1.7, vw * 0.285);
        last3 = { cx: vw / 2, cy: top + (endTop - top) * 0.5, size: size2 };
      } else {
        endLeft = clamp(logo && logo.left > 8 ? logo.left : vw * 0.055, 24, vw * 0.12);
        trail.style.left = `${endLeft}px`;
        endScale = Math.min(1, (area * 0.84) / Math.max(1, end.offsetHeight));
        endTop = top + (area - end.offsetHeight * endScale) / 2;
        const from = endLeft + end.offsetWidth * endScale + vw * 0.02, to = vw - 20;
        const size2 = Math.min((to - from) / 3.75, area * 0.42);
        last3 = { cx: (from + to) / 2 - size2 * 0.06, cy: top + area * 0.47, size: size2 };
      }
      frame.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
      house?.resize(vw, vh);
      p = -1;
    };

    const draw = (now: number) => {
      raf = visible ? requestAnimationFrame(draw) : 0;
      const dt = clamp(now - last, 1, 64);
      last = now;
      if (!header?.isConnected) {
        header = findHeader();
        if (header) {
          ro.observe(header);
          layout();
        }
      }

      // bar closed or changed height
      if (window.scrollY < vh && (document.getElementById("promo-bar")?.offsetHeight ?? 0) !== bar) layout();

      const box = el.getBoundingClientRect();
      const holds = box.bottom > (header?.offsetHeight ?? 0) + 4;
      page.toggleAttribute("data-scroll-hero", holds);
      if (holds) page.style.setProperty("--sh-top", `${barEnd()}px`);
      let goal = clamp(-box.top / Math.max(1, box.height - vh));
      if (calm.matches) goal = goal < 0.2 ? 0 : goal < 0.66 ? 0.48 : 1; // three still states, no camera moves
      p = p < 0 || calm.matches ? goal : mix(p, goal, 1 - Math.exp(-dt / 95));
      if (Math.abs(p - goal) < 0.0002) p = goal;

      // how much of the stage the header covers right now
      const top = Math.max(0, box.top);
      const cover = header ? clamp(header.getBoundingClientRect().bottom - top, 0, vh * 0.3) : 0;
      inset = inset < 0 || box.top > 0 ? cover : mix(inset, cover, 1 - Math.exp(-dt / 90));

      const t = readyAt ? Math.max(0, now - readyAt) / 1000 : 0;
      const wander = calm.matches ? 0 : t;
      const open = ease(seg(p, 0.05, 0.2)); // frame grows to full screen
      const lift = ease(seg(p, 0.31, 0.42)) * (1 - ease(seg(p, 0.55, 0.65))); // floors apart, then together
      const evening = ease(seg(p, 0.56, 0.7));
      const night = ease(seg(p, 0.66, 0.84));
      const finish = ease(seg(p, 0.66, 0.86)); // building moves to its final place

      /* building on screen */
      const area = vh - inset;
      const wide = Math.min(area * 0.4, vw * (mobile ? 0.275 : 0.2));
      const apart = Math.min(area * 0.325, vw * (mobile ? 0.215 : 0.19));
      let size = mix(first.house, wide, open);
      size = mix(mix(size, apart, lift), last3.size, finish);
      const cx = mix(vw / 2, last3.cx, finish);
      const cy = mix(mix(inset + first.houseY, inset + area * mix(0.49, 0.5, lift), open), last3.cy, finish);
      const view: Rect = { x: 0, y: 0, w: vw, h: vh };

      /* selection frame: follows the cursor, wanders over the building when idle */
      const idle = now - mouse.at > 2200;
      const side = Math.min(mobile ? vw * 0.44 : vw * 0.2, first.house * 1.35);
      const tx = idle ? vw / 2 + Math.sin(wander * 0.55 + 0.9) * first.house * 0.8 : mouse.x;
      const ty = idle ? inset + first.houseY + Math.sin(wander * 0.85) * first.house * 0.1 : mouse.y - top;
      if (!f.init) Object.assign(f, { x: tx, y: ty, init: true });
      const follow = 1 - Math.exp(-dt / (idle ? 420 : 110));
      f.x = mix(f.x, tx, follow);
      f.y = mix(f.y, ty, follow);
      f.tilt = mix(f.tilt, idle ? 0 : clamp(mouse.x / vw - 0.5, -0.5, 0.5), 1 - Math.exp(-dt / 400));

      const pop = !readyAt ? 0 : calm.matches ? 1 : ease(seg(t, 1.5, 2.3));
      const lowest = Math.max(inset + side / 2 + 8, inset + first.introTop - side / 2 - 32);
      const fx = clamp(f.x, side / 2 + 8, vw - side / 2 - 8), fy = clamp(f.y, inset + side / 2 + 8, lowest);
      const fw = mix(side * pop, vw, open), fh = mix(side * pop, vh, open);
      const reveal: Rect = { x: mix(fx, vw / 2, open) - fw / 2, y: mix(fy, vh / 2, open) - fh / 2, w: fw, h: fh };

      /* 3D */
      if (house) {
        const sway = calm.matches ? 0 : Math.sin(wander * 0.3) * mix(0.03, 0.07, night) - f.tilt * mix(0.16, 0.22, night);
        const walk = seg(p, 0.03, 0.9);
        house.render({
          view,
          reveal,
          cx,
          cy,
          size,
          azimuth: mix(-0.62, 0.52, walk * walk * (3 - 2 * walk)) + sway,
          elevation: mix(mix(mix(0.13, 0.24, open), 0.2, lift), 0.13, night),
          evening,
          sketch: open >= 1 ? 0 : calm.matches ? 1 : clamp(t / 1.7),
          explode: lift,
          night,
          time: wander,
        });
        if (t > 3 && !document.hidden) {
          slow += dt;
          if (++frames === 45) {
            if (slow / frames > 26) house.lighter();
            slow = frames = 0;
          }
        }
      } else {
        still.style.clipPath = `inset(${Math.max(0, reveal.y)}px ${Math.max(0, vw - reveal.x - reveal.w)}px ${Math.max(0, vh - reveal.y - reveal.h)}px ${Math.max(0, reveal.x)}px)`;
      }

      /* frame outline */
      const frameOn = `${pop * (1 - seg(open, 0.85, 1))}`;
      border.setAttribute("x", `${reveal.x}`);
      border.setAttribute("y", `${reveal.y}`);
      border.setAttribute("width", `${Math.max(0, reveal.w)}`);
      border.setAttribute("height", `${Math.max(0, reveal.h)}`);
      border.style.opacity = frameOn;
      handles.forEach((h, i) => {
        const corner = CORNERS[i];
        if (!corner) return;
        h.setAttribute("x", `${reveal.x + corner[0] * reveal.w - 4.5}`);
        h.setAttribute("y", `${reveal.y + corner[1] * reveal.h - 4.5}`);
        h.style.opacity = frameOn;
      });
      chip.style.opacity = `${pop * (1 - seg(p, 0.03, 0.07))}`;
      chip.style.transform = `translate3d(${clamp(reveal.x + reveal.w - (mobile ? 150 : 60), 12, vw - 250)}px,${reveal.y + reveal.h - 22}px,0)`;

      /* typed brief */
      const cycle = 3.4, k = (t % cycle) / cycle;
      const word = PROMPTS[Math.floor(t / cycle) % PROMPTS.length] ?? "";
      const text = calm.matches ? word : word.slice(0, Math.round(word.length * clamp(k < 0.8 ? k / 0.42 : (1 - k) / 0.14)));
      if (typed.textContent !== text) typed.textContent = text;

      /* first screen copy */
      const out = seg(p, 0.02, 0.08);
      intro.style.opacity = veil.style.opacity = trail.style.opacity = `${1 - out}`;
      intro.style.transform = `translate3d(0,${inset - out * 24}px,0)`;
      veil.style.transform = `translate3d(0,${inset}px,0)`;
      trail.style.transform = `translate3d(0,${inset}px,0)`;
      intro.style.visibility = trail.style.visibility = out === 1 ? "hidden" : "visible";
      hint.style.opacity = `${seg(p, 0.02, 0.06) * (1 - seg(p, 0.5, 0.56))}`;
      title.style.transform = `translate3d(0,${inset}px,0)`;

      /* tool panels */
      const shown = ease(seg(p, 0.13, 0.2)) * (1 - ease(seg(p, 0.29, 0.35)));
      const away = (1 - shown) * 120;
      leftPanel.style.transform = mobile ? `translate3d(0,${away}%,0)` : `translate3d(${-away}%,${inset}px,0)`;
      rightPanel.style.transform = `translate3d(${away}%,${inset}px,0)`;
      leftPanel.style.visibility = rightPanel.style.visibility = shown > 0 ? "visible" : "hidden";
      const active = LAYERS.findIndex((layer) => p >= layer.from);
      rows.forEach((row, i) => (row.dataset.on = String(i === active)));
      views.forEach((item, i) => (item.dataset.on = String(i === (p < 0.22 ? 0 : p < 0.27 ? 1 : 2))));

      /* floor labels, pinned to the model */
      FLOORS.forEach((floor, i) => {
        const dot = dots[i], leader = leaders[i], note = notes[i];
        if (!dot || !leader || !note) return;
        const on = house ? ease(seg(p, 0.385 + i * 0.012, 0.425 + i * 0.012)) * (1 - seg(p, 0.545, 0.57)) : 0;
        const at = house && on > 0 ? house.project(floor.at, floor.part) : { x: 0, y: 0 };
        const w = note.offsetWidth, h = note.offsetHeight;
        const lx = mobile
          ? floor.side < 0 ? 14 : vw - 14 - w
          : floor.side < 0 ? Math.max(24, vw * 0.5 - size * 2.05 - w) : Math.min(vw - 24 - w, vw * 0.5 + size * 2.05);
        const ly = clamp(at.y - h / 2 - (mobile ? size * 0.42 : size * 0.16), inset + 14, vh - h - 14);
        const edge = floor.side < 0 ? lx + w + 12 : lx - 12, my = ly + h / 2;
        dot.setAttribute("cx", `${at.x}`);
        dot.setAttribute("cy", `${at.y}`);
        dot.style.opacity = `${on}`;
        leader.setAttribute("points", mobile ? "" : `${at.x},${at.y} ${mix(at.x, edge, 0.55)},${my} ${edge},${my}`);
        leader.style.strokeDashoffset = `${1 - on}`;
        leader.style.opacity = on > 0 ? "1" : "0";
        note.style.opacity = `${seg(on, 0.45, 1)}`;
        note.style.transform = `translate3d(${lx}px,${ly + (1 - on) * 14}px,0)`;
      });

      /* last screen copy, line after line */
      const done = seg(p, 0.79, 0.93);
      end.style.transform = `translate3d(${endLeft}px,${endTop}px,0) scale(${endScale})`;
      end.style.visibility = done > 0 ? "visible" : "hidden";
      endItems.forEach((item, i) => {
        const on = ease(seg(done, i * 0.22, i * 0.22 + 0.5));
        item.style.opacity = `${on}`;
        item.style.transform = `translate3d(0,${(1 - on) * 34}px,0)`;
      });
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || calm.matches) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.at = performance.now();
    };
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (!visible) page.removeAttribute("data-scroll-hero");
      if (visible && !raf && alive) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    const ro = new ResizeObserver(layout);

    layout();
    void document.fonts?.ready.then(() => alive && layout());
    ro.observe(stage);
    if (header) ro.observe(header);
    io.observe(el);
    el.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(draw);

    // the 3D library is loaded after the page, so the headline and button never wait for it
    import("./houseModel")
      .then(({ createHouse }) => {
        if (!alive) return;
        house = createHouse(canvas, mobile);
        house.resize(vw, vh);
        for (const [i, layer] of LAYERS.entries()) {
          const target = rows[i]?.querySelector("canvas");
          if (target) house.snapshot(target, layer.look);
        }
        for (const [i, azimuth] of VIEWS.entries()) {
          const target = views[i]?.querySelector("canvas");
          if (target) house.snapshot(target, { azimuth, evening: 0, sketch: 0 });
        }
      })
      .catch(() => {
        still.style.visibility = "visible";
      })
      .finally(() => {
        readyAt = performance.now();
      });

    return () => {
      alive = false;
      page.removeAttribute("data-scroll-hero");
      page.style.removeProperty("--sh-top");
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", move);
      house?.dispose();
    };
  }, []);

  const panel = "border border-white/10 bg-[#10182b] text-white shadow-[0_24px_60px_rgba(8,19,38,0.28)]";
  return (
    <section ref={root} className="relative h-[620vh] bg-[#FAF9F6] text-[#10182b]">
      <style>{CSS}</style>
      <div data-sh="stage" className="sh-anim sticky top-0 h-[100svh] overflow-hidden">
        {/* drafting grid */}
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(0,150,245,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(0,150,245,0.09)_1px,transparent_1px)] bg-[size:48px_48px] bg-center [mask-image:radial-gradient(ellipse_at_50%_60%,#000_10%,transparent_65%)]" />

        <h1 data-sh="title" className="absolute inset-x-0 top-0 m-0 px-4 text-center text-[12vw] font-extrabold leading-[0.95] tracking-[-0.05em] md:whitespace-nowrap md:px-0 md:text-[8vw] md:leading-[0.94]">
          {lines.map((line, i) => (
            <span key={line} className="-mb-[0.24em] -mt-[0.08em] overflow-hidden pb-[0.24em] pt-[0.08em] md:block">
              <span data-sh="line" className="animate-[sh-up_.9s_cubic-bezier(.2,.7,.2,1)_both] md:inline-block" style={{ animationDelay: `${i * 110}ms` }}>{line}</span>{" "}
            </span>
          ))}
        </h1>

        <img data-sh="still" src={poster.src} alt="" className="pointer-events-none invisible absolute inset-0 h-full w-full max-w-none object-cover" />
        {/* the tiny rotation stops Chrome cutting the canvas where a fixed header covers it */}
        <canvas data-sh="canvas" role="img" aria-label="3D model of a modern villa: a pencil drawing becomes a finished render, opens floor by floor and lights up at night" style={{ transform: "rotate(0.002deg)" }} className="pointer-events-none absolute inset-0 block h-full w-full" />

        <div data-sh="veil" aria-hidden="true" className="absolute inset-x-0 bottom-[-30vh] bg-[linear-gradient(transparent,rgba(250,249,246,0.94)_40px)]" />
        <div data-sh="intro" className="absolute inset-x-0 z-10 px-6 text-center">
          <div className="animate-[sh-fade_.8s_.9s_cubic-bezier(.2,.7,.2,1)_both]">
            {/* tall screens only; the last scene shows it on every screen */}
            <p className="mx-auto mb-5 mt-0 hidden max-w-[680px] text-balance text-[17px] font-medium leading-[1.5] md:block [@media(max-height:759px)]:hidden">{copy}</p>
            <Button href={button.href} variant="brand">{button.label}</Button>
          </div>
        </div>

        <nav data-sh="trail" aria-label="Breadcrumb" className="absolute left-0 z-10">
          <ol className="m-0 flex h-11 list-none items-center gap-3 bg-white px-6 text-sm font-medium text-slate-600 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-[#0096f5]" />}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page">{c.label}</span>
                ) : (
                  <a href={c.href} className="font-bold text-slate-900 hover:text-[#0070b8]">{c.label}</a>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <svg data-sh="frame" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
          <rect data-sh="border" fill="none" stroke="#0096f5" strokeWidth="1.5" />
          {CORNERS.map((_, i) => <rect key={i} data-sh="handle" width="9" height="9" fill="#FAF9F6" stroke="#0096f5" strokeWidth="1.5" />)}
          {FLOORS.map((floor) => (
            <g key={floor.title}>
              <polyline data-sh="leader" pathLength={1} fill="none" stroke="#0096f5" strokeWidth="1.5" strokeDasharray="1" strokeDashoffset="1" opacity="0" />
              <circle data-sh="dot" r="5" fill="#0096f5" stroke="#fff" strokeWidth="2" opacity="0" />
            </g>
          ))}
        </svg>

        <div data-sh="chip" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 flex h-11 w-[238px] items-center justify-between bg-[#10182b] pl-4 text-[14px] font-semibold text-white opacity-0">
          <span><span data-sh="typed" /><i className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-[#3cb4ff]" /></span>
          <span className="grid h-11 w-11 place-items-center bg-[#0096f5]">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 13 13 3M5 3h8v8" /></svg>
          </span>
        </div>

        {FLOORS.map((floor) => (
          <div key={floor.title} data-sh="note" className={`pointer-events-none absolute left-0 top-0 bg-[#FAF9F6]/85 px-1 opacity-0 ${floor.side < 0 ? "text-left md:text-right" : "text-right md:text-left"}`}>
            <strong className="block whitespace-nowrap text-[16px] font-extrabold leading-tight tracking-[-0.02em] md:text-[clamp(20px,2vw,30px)]">{floor.title}</strong>
            <span className="mt-1 hidden whitespace-nowrap text-[15px] leading-snug text-[#4b566b] md:block">{floor.note}</span>
          </div>
        ))}

        {/* left panel; becomes a bottom strip on phones */}
        <div data-sh="left" aria-hidden="true" className={`pointer-events-none invisible absolute inset-x-0 bottom-0 z-10 p-2 md:inset-x-auto md:bottom-auto md:left-5 md:top-5 md:w-[clamp(200px,16vw,264px)] md:p-0 ${panel}`}>
          <p className="m-0 hidden border-b border-white/10 px-4 py-3 text-[14px] font-bold md:block">Layers</p>
          <div className="grid grid-cols-3 gap-1 md:grid-cols-1 md:gap-0.5 md:p-1.5">
            {LAYERS.map((layer) => (
              <div key={layer.name} data-sh="row" className="p-1.5 transition-colors duration-300 data-[on=true]:bg-[#0070c0] md:flex md:items-center md:gap-3 md:p-2">
                <canvas width={180} height={120} className="block aspect-[3/2] w-full bg-[#faf9f6] md:w-[62px] md:shrink-0" />
                <span className="mt-1.5 block md:mt-0">
                  <strong className="block text-[12px] font-bold leading-tight md:text-[14px]">{layer.name}</strong>
                  <span className="mt-1 hidden text-[13px] leading-tight text-white/80 md:block">{layer.note}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div data-sh="right" aria-hidden="true" className={`pointer-events-none invisible absolute right-5 top-5 z-10 hidden w-[clamp(200px,16vw,264px)] md:block ${panel}`}>
          <p className="m-0 border-b border-white/10 px-4 py-3 text-[14px] font-bold">Render settings</p>
          <div className="px-4 pb-4 pt-3">
            <p className="m-0 text-[13px] text-white/80">Materials</p>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
              {SWATCHES.map(([name, color]) => (
                <span key={name} className="flex items-center gap-2 text-[13px]"><i className="block h-5 w-5 shrink-0" style={{ background: color }} />{name}</span>
              ))}
            </div>
            <p className="m-0 mt-4 text-[13px] text-white/80">Camera views</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {VIEWS.map((view) => (
                <span key={view} data-sh="view" className="block border-2 border-transparent transition-colors duration-300 data-[on=true]:border-[#0096f5]">
                  <canvas width={150} height={100} className="block aspect-[3/2] w-full bg-[#faf9f6]" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div data-sh="hint" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 hidden h-10 w-px -translate-x-1/2 overflow-hidden bg-[#0096f5]/25 opacity-0 md:block">
          <span className="block h-full w-full animate-[sh-tick_1.8s_ease-in-out_infinite] bg-[#0096f5]" />
        </div>

        <div data-sh="end" className="invisible absolute left-0 top-0 z-10 w-[88vw] origin-top-left text-center text-white md:w-[min(40vw,600px)] md:text-left">
          <p data-sh="endItem" className="m-0 text-balance text-[clamp(24px,min(3.3vw,7.2vh),56px)] font-extrabold leading-[1.08] tracking-[-0.035em]">{heading}</p>
          <p data-sh="endItem" className="mb-0 mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[#cdd8e8] md:mt-5 md:text-[clamp(15px,1.15vw,18px)]">{copy}</p>
          <div data-sh="endItem" className="mt-5 md:mt-7"><Button href={button.href} variant="brand">{button.label}</Button></div>
        </div>
      </div>
    </section>
  );
}
