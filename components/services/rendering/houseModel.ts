import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";

/** Real-time villa for the hero. Units are metres. No model file is needed: everything is built here. */

export type Rect = { x: number; y: number; w: number; h: number };
export type Shot = {
  /** picture area the camera fills, in canvas px */
  view: Rect;
  /** part of the picture shown as a finished render, in canvas px */
  reveal: Rect;
  /** screen position of the building centre, in px inside `view` */
  cx: number;
  cy: number;
  /** building height on screen, px */
  size: number;
  azimuth: number;
  elevation: number;
  /** 0 = day, 1 = evening with the lights on */
  evening: number;
  /** 0..1 how much of the pencil drawing is drawn; 0 hides it */
  sketch: number;
  /** 0 = in one piece, 1 = floors lifted apart */
  explode: number;
  /** 0..1 night stage: mirror floor, glow, turning ring and floating lights */
  night: number;
  /** seconds, for the floating lights */
  time: number;
};
export type HouseModel = {
  resize(w: number, h: number): void;
  render(shot: Shot): void;
  /** draw one small picture into another canvas (used for the panel thumbnails) */
  snapshot(target: HTMLCanvasElement, look: { azimuth: number; evening: number; sketch: number }): void;
  /** draw fewer pixels on slow devices */
  lighter(): void;
  /** screen position (canvas px) of a point on the building, after render() */
  project(p: readonly [number, number, number], part?: number): { x: number; y: number };
  dispose(): void;
};

const CENTRE = new THREE.Vector3(-0.2, 3.1, 1.6);
const HEIGHT = 8.4;
const FLOOR = -0.95;
/** how far each part rises in the exploded view: garden, ground floor, upper floor, roof */
const LIFT = [0, 1.9, 5, 8.2] as const;

/* small seeded random, so the model is the same on every visit */
function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function paint(size: number, draw: (g: CanvasRenderingContext2D, n: number) => void, color = true) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (g) draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createHouse(canvas: HTMLCanvasElement, small: boolean): HouseModel {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.autoClear = false;
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const rnd = random(4217);
  const scene = new THREE.Scene();
  const drawing = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 2, 1600);
  const trash: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => {
    trash.push(x);
    return x;
  };

  /* ---------- materials ---------- */
  const planks = (base: string, dark: string, light: string, rows: number) =>
    keep(paint(1024, (g, n) => {
      const w = n / rows;
      for (let i = 0; i < rows; i++) {
        g.fillStyle = base;
        g.fillRect(i * w, 0, w, n);
        g.fillStyle = rnd() > 0.5 ? dark : light;
        g.globalAlpha = rnd() * 0.32;
        g.fillRect(i * w, 0, w, n);
        for (let k = 0; k < 26; k++) {
          g.strokeStyle = rnd() > 0.4 ? dark : light;
          g.globalAlpha = 0.05 + rnd() * 0.16;
          g.lineWidth = 0.6 + rnd() * 1.8;
          const x = i * w + rnd() * w, bend = (rnd() - 0.5) * 9;
          g.beginPath();
          g.moveTo(x, 0);
          g.bezierCurveTo(x + bend, n * 0.3, x - bend, n * 0.7, x, n);
          g.stroke();
        }
        g.globalAlpha = 0.75;
        g.fillStyle = "#1a0f08";
        g.fillRect(i * w, 0, 2.5, n);
      }
      g.globalAlpha = 1;
    }));
  const speckle = (base: string, dots: number, spread: number) =>
    keep(paint(1024, (g, n) => {
      g.fillStyle = base;
      g.fillRect(0, 0, n, n);
      for (let i = 0; i < 60; i++) {
        const x = rnd() * n, y = rnd() * n, r = 60 + rnd() * 200;
        const f = g.createRadialGradient(x, y, 0, x, y, r);
        const v = rnd() > 0.5 ? 255 : 0;
        f.addColorStop(0, `rgba(${v},${v},${v},${0.05 * spread})`);
        f.addColorStop(1, `rgba(${v},${v},${v},0)`);
        g.fillStyle = f;
        g.fillRect(0, 0, n, n);
      }
      for (let i = 0; i < dots; i++) {
        const v = rnd() > 0.5 ? 255 : 0;
        g.fillStyle = `rgba(${v},${v},${v},${rnd() * 0.14 * spread})`;
        g.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 2, 1 + rnd() * 2);
      }
    }));
  const stoneMap = keep(paint(1024, (g, n) => {
    g.fillStyle = "#2b2c30";
    g.fillRect(0, 0, n, n);
    const rows = 16, h = n / rows;
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 120;
      while (x < n) {
        const w = 90 + rnd() * 190, v = 58 + rnd() * 52;
        g.fillStyle = `rgb(${v + 6},${v + 3},${v})`;
        g.fillRect(x + 2, r * h + 2, w - 4, h - 4);
        for (let k = 0; k < 40; k++) {
          g.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "0,0,0"},${rnd() * 0.1})`;
          g.fillRect(x + 2 + rnd() * (w - 8), r * h + 2 + rnd() * (h - 8), 2 + rnd() * 16, 1 + rnd() * 3);
        }
        x += w;
      }
    }
  }));
  const ripple = keep(paint(512, (g, n) => {
    g.fillStyle = "#1590ae";
    g.fillRect(0, 0, n, n);
    // caustics: wavy bright cells that tile
    const img = g.getImageData(0, 0, n, n), k = (Math.PI * 2) / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const a = Math.sin(x * k * 5 + Math.sin(y * k * 4) * 2.1), b = Math.sin(y * k * 6 + Math.sin(x * k * 3 + 1) * 2.4), c = Math.sin((x + y) * k * 4 + a * 1.3 + b);
      const v = Math.pow(1 - Math.abs((a + b + c) / 3), 5), i = (y * n + x) * 4;
      img.data[i] = 14 + v * 120;
      img.data[i + 1] = 128 + v * 105;
      img.data[i + 2] = 160 + v * 85;
    }
    g.putImageData(img, 0, 0);
  }));
  const std = (o: THREE.MeshStandardMaterialParameters) => keep(new THREE.MeshStandardMaterial(o));
  const M = {
    white: std({ map: speckle("#f1efea", 9000, 0.5), roughness: 0.82 }),
    wood: std({ map: planks("#a5683a", "#4c2811", "#d79b62", 8), roughness: 0.62 }),
    deck: std({ map: planks("#8d7158", "#46321f", "#b99a7c", 7), roughness: 0.7 }),
    stone: std({ map: stoneMap, roughness: 0.92 }),
    metal: std({ color: "#17191d", roughness: 0.38, metalness: 0.75 }),
    paving: std({ map: speckle("#c9c5bd", 16000, 0.8), roughness: 0.86 }),
    lawn: std({ map: speckle("#4f6f2c", 42000, 1.9), roughness: 1 }),
    inside: std({ color: "#ead9c1", roughness: 0.9, emissive: "#ffb765", emissiveIntensity: 0 }),
    fabric: std({ color: "#d9d3c8", roughness: 1 }),
    dark: std({ color: "#3a332d", roughness: 0.8 }),
    lamp: std({ color: "#fff3dc", emissive: "#ffc67a", emissiveIntensity: 0.4 }),
    strip: std({ color: "#ffe9c8", emissive: "#ffb45c", emissiveIntensity: 0.2 }),
    water: std({ map: ripple, emissiveMap: ripple, color: "#ffffff", roughness: 0.05, metalness: 0.1, emissive: "#ffffff", emissiveIntensity: 0.05 }),
    glass: std({ color: "#a9c6d6", roughness: 0.03, metalness: 0.55, transparent: true, opacity: 0.23, depthWrite: false, envMapIntensity: 2.2 }),
    bark: std({ color: "#5b4636", roughness: 1 }),
  };
  type Mat = keyof typeof M;

  /* ---------- box builder: one mesh per material, plus the pencil drawing ---------- */
  type Bag = { p: number[]; n: number[]; t: number[] };
  const bags = new Map<string, Bag>();
  const model = new THREE.Group();
  const parts = LIFT.map(() => new THREE.Group());
  model.add(...parts);
  scene.add(model);
  let part = 0; // the part that new boxes belong to
  const inPart = (o: THREE.Object3D, n: number) => parts[n]?.add(o);
  const paper: Bag = { p: [], n: [], t: [] };
  const bold: number[] = [];
  const thin: number[] = [];
  const guides: number[] = [];
  const TILE: Partial<Record<Mat, number>> = { wood: 1.3, deck: 1.1, stone: 2.6, white: 5, paving: 5, lawn: 9, water: 3.4 };

  const line = (to: number[], a: number[], b: number[], loose: number) => {
    const [ax = 0, ay = 0, az = 0] = a, [bx = 0, by = 0, bz = 0] = b;
    const len = Math.hypot(bx - ax, by - ay, bz - az);
    if (len < 0.01) return;
    const d = [(bx - ax) / len, (by - ay) / len, (bz - az) / len] as const;
    const passes = loose > 0 ? 2 : 1;
    for (let k = 0; k < passes; k++) {
      const o1 = loose * (0.05 + rnd() * 0.22), o2 = loose * (0.05 + rnd() * 0.22);
      const j = () => (rnd() - 0.5) * 0.045 * loose * k * 1.6;
      to.push(ax - d[0] * o1 + j(), ay - d[1] * o1 + j(), az - d[2] * o1 + j());
      to.push(bx + d[0] * o2 + j(), by + d[1] * o2 + j(), bz + d[2] * o2 + j());
    }
  };
  /** pen: 0 not drawn, 1 thin line, 2 main outline. grain: direction of the boards */
  const box = (mat: Mat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, pen: 0 | 1 | 2 = 1, grain: "y" | "x" | "z" = "y") => {
    const key = `${part}:${mat}`;
    const bag = bags.get(key) ?? { p: [], n: [], t: [] };
    bags.set(key, bag);
    const s = 1 / (TILE[mat] ?? 2);
    const face = (q: number[][], n: number[]) => {
      for (const i of [0, 1, 2, 0, 2, 3]) {
        const [x = 0, y = 0, z = 0] = q[i] ?? [];
        const along = grain === "y" ? y : grain === "x" ? x : z;
        // boards run along `grain`; the texture repeats across it
        const across = grain === "y" ? (Math.abs(n[0] ?? 0) > 0.5 ? z : x) : Math.abs(n[1] ?? 0) > 0.5 ? (grain === "x" ? z : x) : y;
        const flat = grain === "y" && Math.abs(n[1] ?? 0) > 0.5;
        const uv = flat ? [x * s, z * s] : [across * s, along * s * 0.4];
        if (mat === "stone") [uv[0], uv[1]] = [across * s, y * s];
        for (const b of mat === "glass" || pen === 0 ? [bag] : [bag, paper]) {
          b.p.push(x, y, z);
          b.n.push(n[0] ?? 0, n[1] ?? 0, n[2] ?? 0);
          b.t.push(uv[0] ?? 0, uv[1] ?? 0);
        }
      }
    };
    face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1]);
    face([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1]);
    face([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0]);
    face([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0]);
    face([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0]);
    face([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]);
    if (!pen) return;
    const to = pen === 2 ? bold : thin, loose = pen === 2 ? 1 : 0;
    for (const y of [y0, y1]) {
      line(to, [x0, y, z0], [x1, y, z0], loose);
      line(to, [x0, y, z1], [x1, y, z1], loose);
      line(to, [x0, y, z0], [x0, y, z1], loose);
      line(to, [x1, y, z0], [x1, y, z1], loose);
    }
    for (const x of [x0, x1]) for (const z of [z0, z1]) line(to, [x, y0, z], [x, y1, z], loose);
  };

  /* ---------- the villa ---------- */
  // model base: a slab of garden
  box("lawn", -11.8, 11.8, -0.32, 0, -6.6, 12.2, 1);
  box("white", -11.8, 11.8, -0.95, -0.32, -6.6, 12.2, 2);
  // plinth, terrace, steps
  box("paving", -9.6, 9.6, 0, 0.3, -5.2, 5.6, 2);
  box("deck", -9.6, 1.4, 0, 0.32, 5.6, 7.2, 1, "x");
  for (let i = 0; i < 3; i++) box("paving", 3.2, 7.4, 0, 0.3 - i * 0.1, 5.6 + i * 0.42, 6.02 + i * 0.42, 1);
  // pool
  box("white", -9.6, 1.4, 0, 0.34, 7.2, 7.5, 1);
  box("white", -9.6, 1.4, 0, 0.34, 10.9, 11.2, 2);
  box("white", -9.6, -9.3, 0, 0.34, 7.5, 10.9, 1);
  box("white", 1.1, 1.4, 0, 0.34, 7.5, 10.9, 1);
  box("water", -9.3, 1.1, 0.02, 0.24, 7.5, 10.9, 0);

  // ground floor
  part = 1;
  box("paving", -7.5, 7, 0.3, 0.35, -4.4, 3.4, 0);
  box("inside", -7.2, 7, 0.3, 3.2, -4.4, -4.1, 0);
  box("white", -7.5, -7.2, 0.3, 3.2, -4.4, 3.4, 2);
  box("wood", -7.18, 2.4, 3.1, 3.18, -4, 3.3, 0, "z");
  box("white", -7.9, 8.6, 3.2, 3.55, -4.8, 4.4, 2);
  box("wood", 6.6, 7, 0.3, 3.2, -4.4, 3.2, 1);
  box("inside", 2.4, 2.5, 0.3, 3.2, -4, 1.4, 0);
  for (let i = 0; i < 21; i++) box("wood", 2.9 + i * 0.18, 2.99 + i * 0.18, 0.3, 3.2, 3.02, 3.2, i % 2 ? 0 : 1);
  box("wood", 2.6, 6.6, 0.3, 3.2, 2.9, 3, 1);
  box("metal", 4.3, 5.7, 0.3, 2.75, 3.2, 3.26, 2);
  box("strip", 5.42, 5.46, 1, 2.1, 3.26, 3.31, 0);
  box("strip", 2.9, 6.6, 3.16, 3.2, 3.6, 3.66, 0);
  // full-height glazing, ground
  for (const x of [-7.1, -5.2, -3.3, -1.4, 0.5, 2.3]) box("metal", x - 0.04, x + 0.04, 0.3, 3.2, 3.2, 3.3, 1);
  box("metal", -7.2, 2.4, 0.3, 0.38, 3.18, 3.32, 1);
  box("metal", -7.2, 2.4, 3.08, 3.2, 3.18, 3.32, 1);
  box("glass", -7.1, 2.3, 0.38, 3.08, 3.24, 3.26, 0);

  // stone core that ties both floors together
  box("stone", 2.5, 4.3, 0.3, 3.56, -2.6, 1.6, 2);
  part = 2;
  box("stone", 2.5, 4.3, 3.56, 8, -2.6, 1.6, 2);

  // upper floor: white cantilevered frame, timber lined
  const U = { x0: -9.2, x1: 2.5, y0: 3.55, y1: 7.1, z0: -3.4, z1: 5.4 };
  box("white", U.x0, U.x1, U.y0, U.y0 + 0.34, U.z0, U.z1, 2);
  part = 3;
  box("white", U.x0, U.x1, U.y1 - 0.34, U.y1, U.z0, U.z1, 2);
  part = 2;
  box("white", U.x0, U.x0 + 0.34, U.y0 + 0.34, U.y1 - 0.34, U.z0, U.z1, 2);
  box("white", U.x1 - 0.34, U.x1, U.y0 + 0.34, U.y1 - 0.34, U.z0, U.z1, 2);
  part = 3;
  box("wood", U.x0 + 0.34, U.x1 - 0.34, U.y1 - 0.42, U.y1 - 0.34, U.z0, U.z1 - 0.1, 1, "z");
  part = 2;
  box("wood", U.x0 + 0.34, U.x0 + 0.42, U.y0 + 0.34, U.y1 - 0.42, U.z0, U.z1 - 0.1, 1);
  box("wood", U.x1 - 0.42, U.x1 - 0.34, U.y0 + 0.34, U.y1 - 0.42, U.z0, U.z1 - 0.1, 1);
  box("deck", U.x0 + 0.42, U.x1 - 0.42, U.y0 + 0.34, U.y0 + 0.38, 3.2, U.z1 - 0.1, 0, "x");
  box("strip", U.x0 + 0.5, U.x1 - 0.5, U.y1 - 0.47, U.y1 - 0.42, 3.5, 3.56, 0);
  box("inside", U.x0 + 0.42, U.x1 - 0.42, U.y0 + 0.34, U.y1 - 0.42, -3.1, -3, 0);
  const g0 = U.y0 + 0.36, g1 = U.y1 - 0.42;
  for (const x of [-8.72, -6.1, -3.35, -0.6, 2.04]) box("metal", x - 0.04, x + 0.04, g0, g1, 3.1, 3.2, 1);
  box("metal", U.x0 + 0.42, U.x1 - 0.42, g0, g0 + 0.07, 3.08, 3.22, 1);
  box("metal", U.x0 + 0.42, U.x1 - 0.42, g1 - 0.07, g1, 3.08, 3.22, 1);
  box("glass", U.x0 + 0.42, U.x1 - 0.42, g0, g1, 3.14, 3.16, 0);
  // sliding timber screens
  for (let i = 0; i < 17; i++) box("wood", -8.55 + i * 0.14, -8.48 + i * 0.14, g0, g1, 4.3, 4.38, i % 2 ? 0 : 1);
  // balcony glass
  box("glass", U.x0 + 0.42, U.x1 - 0.42, g0, g0 + 1, U.z1 - 0.2, U.z1 - 0.17, 0);
  box("metal", U.x0 + 0.42, U.x1 - 0.42, g0 + 1, g0 + 1.05, U.z1 - 0.22, U.z1 - 0.15, 1);

  // roof terrace on the right
  part = 1;
  box("deck", 4.3, 8.3, 3.55, 3.6, -4.5, 4.1, 0, "x");
  box("glass", 4.35, 8.4, 3.6, 4.6, 4.15, 4.18, 0);
  box("glass", 8.37, 8.4, 3.6, 4.6, -4.5, 4.15, 0);
  box("metal", 4.35, 8.42, 4.6, 4.65, 4.13, 4.2, 1);
  box("metal", 8.35, 8.42, 4.6, 4.65, -4.5, 4.15, 1);
  box("wood", 4.3, 7.8, 6.1, 6.2, -3.6, 1.2, 2, "x");
  for (const z of [-3.4, 1]) box("metal", 7.55, 7.65, 3.55, 6.1, z, z + 0.1, 1);
  box("fabric", 5.1, 7.4, 3.6, 4, -1.6, -0.6, 1);
  box("fabric", 5.1, 7.4, 4, 4.4, -1.8, -1.55, 1);

  // furniture
  box("fabric", -6.2, -3.4, 0.3, 0.78, 0.2, 1.2, 1);
  box("fabric", -6.2, -3.4, 0.78, 1.2, 0, 0.26, 1);
  box("fabric", -6.5, -6.1, 0.3, 1, 0, 1.2, 1);
  box("dark", -5.4, -4.1, 0.3, 0.62, 1.7, 2.4, 1);
  box("wood", -1.6, 1.3, 1.02, 1.1, 0, 1.1, 1, "x");
  for (const x of [-1.4, 1]) box("dark", x, x + 0.08, 0.3, 1.02, 0.1, 1, 1);
  for (const x of [-1.3, -0.4, 0.5]) for (const z of [-0.6, 1.3]) {
    box("fabric", x, x + 0.5, 0.75, 0.82, z, z + 0.45, 1);
    box("fabric", x, x + 0.5, 0.82, 1.35, z < 0 ? z : z + 0.4, z < 0 ? z + 0.05 : z + 0.45, 0);
  }
  box("dark", -6.6, -1.8, 1.3, 2.6, -4.08, -4.02, 0);
  part = 2;
  box("fabric", -5.6, -2.8, 4, 4.5, -2.2, 0.4, 1);
  box("wood", -6, -2.4, 3.95, 5.2, -2.5, -2.3, 1);
  box("dark", -0.2, 1.7, 3.9, 6.2, -2.9, -2.5, 0);
  // loungers by the pool
  part = 0;
  for (const x of [-7.6, -5.7]) {
    box("fabric", x, x + 0.75, 0.56, 0.68, 5.7, 7, 1);
    box("wood", x, x + 0.75, 0.46, 0.56, 5.65, 7.05, 1, "z");
  }
  // planters
  box("dark", 7.7, 9.2, 0.3, 0.8, 3.9, 5.2, 1);
  box("dark", -9.4, -8, 0.3, 0.8, 3.9, 5.2, 1);

  const mesh = (bag: Bag, mat: THREE.Material) => {
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(bag.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(bag.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(bag.t, 2));
    return new THREE.Mesh(g, mat);
  };
  bags.forEach((bag, key) => {
    const [n = "0", name = "white"] = key.split(":");
    const m = mesh(bag, M[name as Mat]);
    m.castShadow = name !== "glass" && name !== "water";
    m.receiveShadow = name !== "glass";
    if (name === "glass") m.renderOrder = 2;
    inPart(m, Number(n));
  });

  // pendant lamps
  const bulb = keep(new THREE.SphereGeometry(0.17, 20, 14));
  for (const x of [-1.1, -0.15, 0.8]) {
    const m = new THREE.Mesh(bulb, M.lamp);
    m.position.set(x, 2.15, 0.55);
    inPart(m, 1);
  }

  /* ---------- planting ---------- */
  const leafShape = keep(new THREE.CircleGeometry(0.062, 5));
  leafShape.scale(1, 1.7, 1);
  const leafMat = std({ roughness: 0.85, side: THREE.DoubleSide });
  const blobs: { x: number; y: number; z: number; r: number; n: number; hue: number }[] = [];
  const bark: { a: THREE.Vector3; b: THREE.Vector3; r: number }[] = [];
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const tree = (x: number, z: number, h: number, hue: number) => {
    const fork = v(x + 0.15, h * 0.42, z);
    bark.push({ a: v(x, 0, z), b: fork, r: 0.13 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + rnd(), d = h * (0.13 + rnd() * 0.12);
      const tip = v(x + Math.cos(a) * d, h * (0.62 + rnd() * 0.24), z + Math.sin(a) * d);
      bark.push({ a: fork, b: tip, r: 0.05 });
      blobs.push({ x: tip.x, y: tip.y, z: tip.z, r: h * (0.13 + rnd() * 0.05), n: small ? 520 : 1150, hue });
    }
    // loose scribble for the drawing
    for (let k = 0; k < 3; k++) {
      let last: number[] | null = null;
      for (let i = 0; i <= 44; i++) {
        const a = (i / 44) * Math.PI * 2, wob = 1 + Math.sin(a * 7 + k * 2) * 0.09 + (rnd() - 0.5) * 0.09;
        const p = [x + Math.cos(a) * h * 0.3 * wob, h * 0.72 + Math.sin(a) * h * 0.26 * wob, z + Math.cos(a + k) * 0.4];
        if (last) line(guides, last, p, 0);
        last = p;
      }
    }
    line(bold, [x - 0.1, 0, z], [x, h * 0.5, z], 0.6);
    line(bold, [x + 0.12, 0, z], [x + 0.16, h * 0.5, z], 0.6);
  };
  tree(-10.5, -4, 8.4, 0.24);
  tree(10.3, -4.2, 9, 0.26);
  tree(10.3, 7.2, 5.4, 0.21);
  tree(-2.6, -5.8, 9.6, 0.27);
  tree(6.2, -5.7, 8.6, 0.25);
  for (const [x, z, r] of [[8.45, 4.55, 0.62], [-8.7, 4.55, 0.6], [10.5, 3.4, 0.6], [10.7, 1.9, 0.72], [10.5, 0.4, 0.6], [2.5, 6.7, 0.45], [2.4, 7.8, 0.6], [2.5, 9.1, 0.5], [-10.7, 6.2, 0.6], [-10.7, 7.8, 0.72], [-10.6, 9.4, 0.55]] as const)
    blobs.push({ x, y: r * 0.75 + (Math.abs(x) < 9 && z < 5 ? 0.7 : 0), z, r, n: small ? 420 : 900, hue: 0.23 + rnd() * 0.06 });

  const total = blobs.reduce((s, b) => s + b.n, 0);
  const leaves = keep(new THREE.InstancedMesh(leafShape, leafMat, total));
  const o = new THREE.Object3D(), tint = new THREE.Color();
  let li = 0;
  for (const b of blobs) for (let i = 0; i < b.n; i++) {
    const th = rnd() * Math.PI * 2, u = rnd() * 2 - 1, rr = b.r * (0.62 + 0.42 * rnd()), q = Math.sqrt(1 - u * u);
    o.position.set(b.x + Math.cos(th) * q * rr, b.y + u * rr * 0.85, b.z + Math.sin(th) * q * rr);
    o.lookAt(b.x + Math.cos(th) * q * 9 + (rnd() - 0.5) * 9, b.y + u * 9 + 3 + (rnd() - 0.5) * 9, b.z + Math.sin(th) * q * 9 + (rnd() - 0.5) * 9);
    o.rotateZ(rnd() * 6);
    o.scale.setScalar(0.7 + rnd() * 0.8);
    o.updateMatrix();
    leaves.setMatrixAt(li, o.matrix);
    leaves.setColorAt(li++, tint.setHSL(b.hue + (rnd() - 0.5) * 0.03, 0.42 + rnd() * 0.2, 0.1 + rnd() * 0.1 + u * 0.045));
  }
  leaves.castShadow = leaves.receiveShadow = true;
  inPart(leaves, 0);
  const stick = keep(new THREE.CylinderGeometry(0.6, 1, 1, 7));
  for (const s of bark) {
    const m = new THREE.Mesh(stick, M.bark);
    m.position.copy(s.a).add(s.b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(v(0, 1, 0), s.b.clone().sub(s.a).normalize());
    m.scale.set(s.r, s.a.distanceTo(s.b), s.r);
    m.castShadow = true;
    inPart(m, 0);
  }

  // soft shadow of the model on the page
  const shade = keep(new THREE.ShadowMaterial({ opacity: 0.2 }));
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(260, 260)), shade);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  floor.receiveShadow = true;
  scene.add(floor);

  /* ---------- sky and light ---------- */
  const DAY = { top: "#2f7fc4", low: "#cfe6f3", glow: "#fff3dd", page: "#faf9f6" };
  const EVE = { top: "#173a78", low: "#f2a77c", glow: "#ffc59a", page: "#0b1730" };
  const col = (a: string, b: string, t: number, to: THREE.Color) => to.set(a).lerp(tint.set(b), t);
  const skyMat = keep(new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { top: { value: new THREE.Color() }, low: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, k: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec3 d; uniform vec3 top, low, glow; uniform float k;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*n(p); p *= 2.1; a *= 0.5; } return s; }
      void main(){
        float y = max(normalize(d).y, 0.0);
        vec3 c = mix(low, top, 1.0 - exp(-y * mix(6.0, 14.0, k)));
        vec2 q = normalize(d).xz / (y + 0.16) * vec2(0.8, 1.5);
        float cl = smoothstep(0.5, 0.82, fbm(q * 1.4)) * smoothstep(0.02, 0.14, y) * 0.62;
        c = mix(c, mix(glow, mix(low, glow, 0.35), k), cl);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  const sky = new THREE.Mesh(keep(new THREE.SphereGeometry(200, 32, 20)), skyMat);
  const page = new THREE.Color(); // plain background, same colour as the web page

  const sun = new THREE.DirectionalLight("#fff1da", 3);
  sun.position.set(-15, 21, 24);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1536 : 3072);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 18, bottom: -18, near: 1, far: 80 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3;
  const hemi = new THREE.HemisphereLight("#cfe4f5", "#8a8468", 1);
  scene.add(sun, hemi);
  const lamps = ([[-4.6, 2.5, 0.6, 1], [0, 2.4, 0.6, 1], [-6, 6, 0.4, 1], [-1.4, 6, 0.4, 1], [4.8, 2.7, 4.6, 0.55], [-3.5, 6.2, 4.6, 0.5], [6.2, 5.6, -0.6, 0.45]] as const).map(([x, y, z, power]) => {
    const l = new THREE.PointLight("#ffb566", 0, 13, 1.7);
    l.position.set(x, y, z);
    l.userData.power = power;
    inPart(l, y > 5.8 && x < 3 ? 2 : 1);
    return l;
  });

  let mood = -1;
  const setMood = (k: number) => {
    if (Math.abs(k - mood) < 0.002) return;
    mood = k;
    const s = skyMat.uniforms;
    col(DAY.top, EVE.top, k, s.top!.value as THREE.Color);
    col(DAY.low, EVE.low, k, s.low!.value as THREE.Color);
    col(DAY.glow, EVE.glow, k, s.glow!.value as THREE.Color);
    s.k!.value = k;
    // white page -> warm sunset -> night blue
    if (k < 0.5) col(DAY.page, "#efb98f", k * 2, page);
    else col("#efb98f", EVE.page, k * 2 - 1, page);
    shade.opacity = THREE.MathUtils.lerp(0.2, 0.34, k);
    sun.color.set("#fff0d8").lerp(tint.set("#ff9f6b"), k);
    sun.intensity = THREE.MathUtils.lerp(3.3, 0.5, k);
    hemi.color.set("#d6e8f6").lerp(tint.set("#6d7fb8"), k);
    hemi.groundColor.set("#a39a7c").lerp(tint.set("#3b3440"), k);
    hemi.intensity = THREE.MathUtils.lerp(1.15, 0.95, k);
    scene.environmentIntensity = THREE.MathUtils.lerp(0.55, 0.32, k);
    const on = THREE.MathUtils.smoothstep(k, 0.25, 0.9);
    lamps.forEach((l) => (l.intensity = (1.5 + on * 34) * (l.userData.power as number)));
    M.inside.emissiveIntensity = 0.06 + on * 0.42;
    M.lamp.emissiveIntensity = 0.5 + on * 3;
    M.strip.emissiveIntensity = 0.3 + on * 3.4;
    M.water.emissiveIntensity = 0.06 + on * 0.75;
  };

  // reflections come from our own sky
  {
    const pm = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    setMood(0.25);
    envScene.add(new THREE.Mesh(sky.geometry, skyMat));
    const ground = new THREE.Mesh(keep(new THREE.CircleGeometry(150, 24)), keep(new THREE.MeshBasicMaterial({ color: "#55603f" })));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -2;
    envScene.add(ground);
    const target = keep(pm.fromScene(envScene, 0, 1, 400));
    scene.environment = target.texture;
    pm.dispose();
    mood = -1;
  }

  /* ---------- pencil drawing ---------- */
  const paperMat = keep(new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    polygonOffset: true,
    polygonOffsetFactor: 1.5,
    polygonOffsetUnits: 2,
    uniforms: { alpha: { value: 0 } },
    vertexShader: "varying vec3 w, n; void main(){ w = position; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec3 w, n; uniform float alpha;
      float pen(float v, float width){ float f = abs(fract(v) - 0.5), a = fwidth(v); return 1.0 - smoothstep(width, width + a * 1.2, f); }
      void main(){
        vec3 N = normalize(n);
        float lit = max(dot(N, normalize(vec3(-0.45, 0.62, 0.62))), 0.0);
        if (N.y < -0.5) lit = 0.0;
        // rooms behind the glass read darker than the facade
        float deep = smoothstep(3.0, -2.0, w.z) * step(-7.3, w.x) * step(w.x, 2.4) * step(abs(N.y), 0.5) * step(w.y, 6.8);
        float shade = clamp(1.0 - lit * 1.25 + deep * 0.5, 0.0, 1.0);
        float u = abs(N.y) > 0.5 ? w.x + w.z * 0.35 : (abs(N.x) > 0.5 ? w.z : w.x);
        float t = abs(N.y) > 0.5 ? w.z : w.y;
        float a = pen((u + t * 0.8) * 4.2, 0.05) * smoothstep(0.26, 0.5, shade);
        float b = pen((u - t * 0.9) * 4.6, 0.05) * smoothstep(0.7, 0.92, shade);
        float ink = clamp(a * 0.42 + b * 0.34 + shade * 0.07, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(1.0), vec3(0.063, 0.094, 0.169), ink), alpha);
      }`,
  }));
  drawing.add(mesh(paper, paperMat));
  // loose construction lines and a few ground contours
  for (const [a, b] of [[[-15, 7.1, 5.4], [9, 7.1, 5.4]], [[-9.2, -0.5, 5.4], [-9.2, 9.5, 5.4]], [[2.5, -0.5, 5.4], [2.5, 9.6, 5.4]], [[-13, 3.55, 5.4], [13, 3.55, 5.4]], [[8.6, 0, 4.4], [8.6, 7.4, 4.4]], [[-9.2, 7.1, -7], [-9.2, 7.1, 11]], [[2.5, 7.1, -7], [2.5, 7.1, 11]], [[-16, 0, 5.6], [16, 0, 5.6]]] as const) line(guides, [...a], [...b], 1);
  for (let k = 0; k < 5; k++) {
    let last: number[] | null = null;
    for (let i = 0; i <= 40; i++) {
      const a = Math.PI * (-0.12 + (i / 40) * 1.24), R = 13.5 + k * 1.5;
      const p = [Math.cos(a) * R * 1.12, 0, 1 + Math.sin(a) * R * 0.82 + Math.sin(a * 6 + k) * 0.4];
      if (last) line(guides, last, p, 0);
      last = p;
    }
  }
  const pens = ([[bold, 1.9, 0.95], [thin, 1, 0.72], [guides, 0.9, 0.3]] as const).map(([pts, width, opacity]) => {
    const g = keep(new LineSegmentsGeometry());
    g.setPositions(pts);
    const m = keep(new LineMaterial({ color: 0x10182b, linewidth: width, transparent: true, opacity }));
    const l = new LineSegments2(g, m);
    l.frustumCulled = false;
    drawing.add(l);
    return { g, m, count: pts.length / 6 };
  });

  /* ---------- night stage: glow, mirror floor, turning ring, floating lights ---------- */
  const backdrop = new THREE.Scene();
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const glowMat = keep(new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    transparent: true,
    uniforms: { at: { value: new THREE.Vector2(0.5, 0.5) }, ratio: { value: 1 }, k: { value: 0 } },
    vertexShader: "varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `varying vec2 v; uniform vec2 at; uniform float ratio, k;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 d = (v - at) * vec2(ratio, 1.0);
        float halo = exp(-dot(d, d) * 3.4), low = exp(-pow((v.y - at.y + 0.16) * 5.5, 2.0)) * exp(-d.x * d.x * 1.3);
        vec3 c = vec3(0.09, 0.33, 0.72) * halo * 0.75 + vec3(0.95, 0.52, 0.27) * low * 0.34;
        c += (h(gl_FragCoord.xy) - 0.5) / 160.0;
        gl_FragColor = vec4(c * k, 0.0);
      }`,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
  }));
  const glowQuad = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), glowMat);
  glowQuad.frustumCulled = false;
  backdrop.add(glowQuad);

  // polished floor: the page colour laid over a mirrored copy of the model
  const polish = keep(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { tone: { value: new THREE.Color() }, k: { value: 1 } },
    vertexShader: "varying vec2 w; void main(){ w = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec2 w; uniform vec3 tone; uniform float k;
      void main(){
        // melts into the glow far away, so no hard horizon
        gl_FragColor = vec4(tone, k * (1.0 - smoothstep(14.0, 85.0, length(w))));
        #include <colorspace_fragment>
      }`,
  }));
  const polished = new THREE.Mesh(keep(new THREE.CircleGeometry(100, 72)), polish);
  polished.rotation.x = -Math.PI / 2;
  polished.position.y = FLOOR - 0.01;
  polished.renderOrder = -2;
  scene.add(polished);

  const ring = new THREE.Group();
  const ringMat = keep(new THREE.LineBasicMaterial({ color: "#3cb4ff", transparent: true, opacity: 0, toneMapped: false }));
  {
    const pts: number[] = [];
    for (const [R, from, to] of [[15.4, 0, 1], [16.6, 0.04, 0.3], [16.6, 0.42, 0.61], [16.6, 0.7, 0.94]] as const)
      for (let i = 0; i < 180; i++) {
        const a = (from + ((to - from) * i) / 180) * Math.PI * 2, b = (from + ((to - from) * (i + 1)) / 180) * Math.PI * 2;
        pts.push(Math.cos(a) * R, 0, Math.sin(a) * R, Math.cos(b) * R, 0, Math.sin(b) * R);
      }
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2, R = i % 10 ? 15.75 : 16.3;
      pts.push(Math.cos(a) * 15.4, 0, Math.sin(a) * 15.4, Math.cos(a) * R, 0, Math.sin(a) * R);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    ring.add(new THREE.LineSegments(g, ringMat));
    ring.position.set(0, FLOOR + 0.02, 2.8);
    scene.add(ring);
  }

  const sparkMat = keep(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, k: { value: 0 }, size: { value: 1 } },
    vertexShader: `attribute float seed; uniform float time, size; varying float a;
      void main(){
        vec3 p = position;
        p.x += sin(time * 0.35 + seed * 40.0) * 0.9;
        p.y += sin(time * 0.5 + seed * 70.0) * 0.6;
        p.z += cos(time * 0.3 + seed * 55.0) * 0.9;
        a = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(time * (0.7 + seed) + seed * 90.0), 2.0);
        vec4 q = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * q;
        gl_PointSize = size * (0.5 + seed) / -q.z;
      }`,
    fragmentShader: "varying float a; uniform float k; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float s = exp(-d * d * 7.0) * (1.0 - smoothstep(0.85, 1.0, d)); gl_FragColor = vec4(vec3(1.0, 0.78, 0.48) * s * a * k, 1.0); }",
  }));
  {
    const pts: number[] = [], seeds: number[] = [];
    for (let i = 0; i < 130; i++) {
      const a = rnd() * Math.PI * 2, R = 7 + rnd() * 17;
      pts.push(Math.cos(a) * R, 0.2 + rnd() * rnd() * 13, 2.8 + Math.sin(a) * R);
      seeds.push(rnd());
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    g.setAttribute("seed", new THREE.Float32BufferAttribute(seeds, 1));
    const m = new THREE.Points(g, sparkMat);
    m.frustumCulled = false;
    model.add(m);
  }

  /* ---------- camera ---------- */
  let W = 1, H = 1;
  let view: Rect = { x: 0, y: 0, w: 1, h: 1 };
  const tmp = new THREE.Vector3(), look = new THREE.Vector3();
  let apart = -1;
  const aim = (s: Shot) => {
    view = s.view;
    camera.aspect = s.view.w / s.view.h;
    const dist = (HEIGHT * s.view.h) / (s.size * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const ce = Math.cos(s.elevation);
    look.copy(CENTRE);
    look.y += s.explode * 3.9;
    camera.position.set(look.x + Math.sin(s.azimuth) * ce * dist, look.y + Math.sin(s.elevation) * dist, look.z + Math.cos(s.azimuth) * ce * dist);
    camera.lookAt(look);
    camera.setViewOffset(s.view.w, s.view.h, s.view.w / 2 - s.cx, s.view.h / 2 - s.cy, s.view.w, s.view.h);
    camera.updateMatrixWorld();
  };

  return {
    resize(w, h) {
      W = w;
      H = h;
      renderer.setSize(w, h, false);
      pens.forEach((p) => p.m.resolution.set(w, h));
    },
    lighter() {
      renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() * 0.75));
      renderer.setSize(W, H, false);
    },
    render(s) {
      aim(s);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, W, H);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      const viewport = () => renderer.setViewport(s.view.x, H - s.view.y - s.view.h, s.view.w, s.view.h);
      if (s.sketch > 0) {
        viewport();
        paperMat.uniforms.alpha!.value = THREE.MathUtils.smoothstep(s.sketch, 0.35, 0.9);
        pens.forEach((p) => (p.g.instanceCount = Math.floor(p.count * Math.min(1, s.sketch * 1.05))));
        renderer.render(drawing, camera);
      }
      if (s.reveal.w > 1 && s.reveal.h > 1) {
        setMood(s.evening);
        if (Math.abs(s.explode - apart) > 0.0005) {
          apart = s.explode;
          parts.forEach((g, i) => (g.position.y = (LIFT[i] ?? 0) * apart));
          renderer.shadowMap.needsUpdate = true;
        }
        ringMat.opacity = s.night * 0.55;
        ring.rotation.y = s.time * 0.03 + s.night * 1.2;
        sparkMat.uniforms.k!.value = s.night;
        sparkMat.uniforms.time!.value = s.time;
        sparkMat.uniforms.size!.value = s.view.h * renderer.getPixelRatio() * 0.55;
        const mirror = s.night > 0.01;
        polished.visible = mirror;
        (polish.uniforms.tone!.value as THREE.Color).copy(page);
        polish.uniforms.k!.value = 1 - s.night * 0.3;

        renderer.setScissorTest(true);
        renderer.setScissor(s.reveal.x, H - s.reveal.y - s.reveal.h, s.reveal.w, s.reveal.h);
        renderer.setClearColor(page, 1);
        renderer.clear(true, true, true);
        viewport();
        if (mirror) {
          glowMat.uniforms.k!.value = s.night;
          glowMat.uniforms.ratio!.value = s.view.w / s.view.h;
          (glowMat.uniforms.at!.value as THREE.Vector2).set(s.cx / s.view.w, 1 - s.cy / s.view.h);
          renderer.render(backdrop, flat);
          // reflection: the same model upside down below the floor
          model.scale.y = -1;
          model.position.y = FLOOR * 2;
          polished.visible = floor.visible = ring.visible = false;
          renderer.render(scene, camera);
          model.scale.y = 1;
          model.position.y = 0;
          polished.visible = floor.visible = ring.visible = true;
          renderer.clear(false, true, false);
        }
        renderer.render(scene, camera);
        renderer.setScissorTest(false);
      }
    },
    snapshot(target, shot) {
      const w = Math.min(240, W), h = Math.min(160, H), all: Rect = { x: 0, y: 0, w, h };
      const width = pens.map((p) => p.m.linewidth);
      if (shot.sketch > 0) pens.forEach((p) => (p.m.linewidth *= 0.55));
      this.render({ view: all, reveal: shot.sketch > 0 ? { x: 0, y: 0, w: 0, h: 0 } : all, cx: w / 2, cy: h * 0.56, size: h * 0.44, azimuth: shot.azimuth, elevation: 0.2, evening: shot.evening, sketch: shot.sketch, explode: 0, night: 0, time: 0 });
      pens.forEach((p, i) => (p.m.linewidth = width[i] ?? 1));
      const g = target.getContext("2d"), k = renderer.getPixelRatio();
      if (!g) return;
      g.fillStyle = "#faf9f6";
      g.fillRect(0, 0, target.width, target.height);
      g.drawImage(canvas, 0, 0, w * k, h * k, 0, 0, target.width, target.height);
    },
    project(p, n = 0) {
      tmp.set(p[0], p[1] + (LIFT[n] ?? 0) * Math.max(0, apart), p[2]).project(camera);
      return { x: view.x + ((tmp.x + 1) / 2) * view.w, y: view.y + ((1 - tmp.y) / 2) * view.h };
    },
    dispose() {
      trash.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
