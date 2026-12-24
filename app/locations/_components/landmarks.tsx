import type { ReactNode } from "react";

/**
 * Line drawings of well-known buildings. x = 0 is the middle, y = 0 is the ground.
 * `width` is the space each one needs in a skyline.
 */
export type LandmarkName =
  | "usa" | "uk" | "canada" | "australia" | "saudi-arabia" | "uae" | "malaysia" | "netherlands";

const FILL = "var(--art-fill)";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Horizontal floor lines for a tower that narrows from w0 (ground) to w1 (top). */
const floors = (w0: number, w1: number, h: number, step: number, x = 0) =>
  range(Math.floor(h / step) - 1)
    .map((i) => {
      const y = (i + 1) * step;
      const w = w0 + ((w1 - w0) * y) / h;
      return `M${(x - w).toFixed(1)} ${-y}H${(x + w).toFixed(1)}`;
    })
    .join("");

/** Stacked tiers: [half width, top height] from the ground up. */
const tiers = (list: [number, number][], x = 0) =>
  list
    .map(([w, h], i) => {
      const base = -(list[i - 1]?.[1] ?? 0); // top of the tier below, 0 for the first one
      return `M${x - w} ${base}V${-h}H${x + w}V${base}`;
    })
    .join("");

const shell = (x: number, w: number, h: number) =>
  `M${x} -30C${x + w * 0.05} ${-30 - h * 0.6} ${x + w * 0.35} ${-30 - h * 0.95} ${x + w} ${-30 - h}C${x + w * 0.72} ${-30 - h * 0.6} ${x + w * 0.66} ${-30 - h * 0.3} ${x + w * 0.74} -30Z`;

const gables: ((x: number, w: number, h: number) => string)[] = [
  // stepped
  (x, w, h) => `M${x} 0V${-h}h7v-12h7v-12h7v-12h${w - 42}v12h7v12h7v12h7V0Z`,
  // bell
  (x, w, h) => `M${x} 0V${-h}C${x + 12} ${-h} ${x + 10} ${-h - 34} ${x + w / 2} ${-h - 40}C${x + w - 10} ${-h - 34} ${x + w - 12} ${-h} ${x + w} ${-h}V0Z`,
  // pointed
  (x, w, h) => `M${x} 0V${-h}L${x + w / 2} ${-h - 42}L${x + w} ${-h}V0Z`,
];
const houses = [150, 176, 138, 166, 148, 180].map((h, i) => ({ x: -150 + i * 50, w: 48, h, gable: gables[i % 3]! }));

const klTower: [number, number][] = [[30, 250], [25, 305], [18, 345], [10, 375]];
const burj: [number, number][] = [[58, 58], [49, 122], [40, 190], [31, 258], [22, 322], [14, 380], [7, 428]];

export const landmarks: Record<LandmarkName, { width: number; art: ReactNode }> = {
  usa: {
    width: 120,
    art: (
      <>
        <path d="M-52 0V-34L-34 -372H34L52 -34V0Z" fill={FILL} />
        <path d={floors(52, 34, 372, 14)} strokeOpacity=".28" />
        <path d="M-52 -34 0 -372 52 -34M-52 -34H52M0 -372V-486M-9 -372V-388H9V-372" />
      </>
    ),
  },
  uk: {
    width: 330,
    art: (
      <>
        <path d="M-150 0V-206H-88V0Z" fill={FILL} />
        <path d="M-150 -206v-26l5 -12 5 12v26M-98 -206v-26l5 -12 5 12v26M-140 -216h42M-119 -216v-50M-119 -264h18v12h-18" />
        <path d={range(3).map((i) => `M${-138 + i * 18} -20V-190`).join("")} strokeOpacity=".4" />
        <path d="M-88 0V-104H84V0Z" fill={FILL} />
        <path d={range(9).map((i) => `M${-84 + i * 20} -104v-12l4 -10 4 10v12`).join("")} />
        <path d={range(17).map((i) => `M${-78 + i * 10} -12V-92`).join("") + "M-88 -52H84"} strokeOpacity=".35" />
        <path d="M-24 -104V-150L-6 -206 12 -150V-104" fill={FILL} />
        <path d="M84 0V-262H140V0Z" fill={FILL} />
        <path d={range(4).map((i) => `M${95 + i * 11} -14V-250`).join("")} strokeOpacity=".4" />
        <path d="M78 -262V-330H146V-262ZM84 -330 98 -366H126L140 -330ZM98 -366V-384H126V-366M98 -384 112 -440 126 -384" fill={FILL} />
        <circle cx="112" cy="-296" r="25" fill="#ffffff" />
        <path d="M112 -296V-314M112 -296 123 -289" strokeWidth="3" />
      </>
    ),
  },
  canada: {
    width: 270,
    art: (
      <>
        <path d="M-128 0V-30C-128 -96 -4 -96 -4 -30V0Z" fill={FILL} />
        <path d="M-128 -30H-4M-100 -64C-90 -40 -90 -30 -90 0M-32 -64C-42 -40 -42 -30 -42 0M-66 -80V0" strokeOpacity=".5" />
        <path d="M30 0 52 -316H64L86 0H68L58 -90 48 0Z" fill={FILL} />
        <path d="M58 -90V-316" strokeOpacity=".5" />
        <path d="M26 -330C26 -344 38 -350 46 -352H70C78 -350 90 -344 90 -330C90 -320 74 -314 66 -312H50C42 -314 26 -320 26 -330Z" fill="var(--cb-blue)" />
        <path d="M27 -331H89" />
        <path d="M53 -352 55 -410H61L63 -352M50 -410H66V-420H50ZM58 -420V-500" fill={FILL} />
      </>
    ),
  },
  australia: {
    width: 350,
    art: (
      <>
        <path d="M-165 0V-14H-150V-30H150V-14H165V0Z" fill={FILL} />
        <path d="M-150 -14H150" strokeOpacity=".5" />
        <path d={shell(-140, 74, 92)} fill="var(--art-mid)" />
        <path d={shell(-98, 104, 148)} fill="var(--art-mid)" />
        <path d={shell(-34, 118, 196)} fill="var(--cb-blue)" />
        <path d={shell(50, 66, 104)} fill="var(--art-mid)" />
        <path d={shell(100, 40, 58)} fill="var(--art-mid)" />
        <path d="M-90 -34C-80 -100 -52 -140 -10 -168M-26 -34C-12 -124 20 -178 66 -212M-132 -34C-126 -70 -108 -96 -80 -112M56 -34C62 -80 80 -108 104 -124" strokeOpacity=".45" />
      </>
    ),
  },
  "saudi-arabia": {
    width: 120,
    art: (
      <>
        <path d="M-50 0C-52 -140 -48 -290 -38 -414H38C48 -290 52 -140 50 0Z" fill={FILL} />
        <path d={floors(50, 44, 280, 14)} strokeOpacity=".28" />
        <path d="M-28 -402C-26 -282 26 -282 28 -402Z" fill="var(--art-back)" />
        <path d="M-38 -402H38M0 -300V0" strokeOpacity=".7" />
      </>
    ),
  },
  uae: {
    width: 140,
    art: (
      <>
        <path d={tiers(burj)} fill={FILL} />
        <path d={burj.map(([w, h], i) => floors(w, w, h, 12).split("M").slice(1).filter((_, k) => (k + 1) * 12 > (burj[i - 1]?.[1] ?? 0)).map((d) => `M${d}`).join("")).join("")} strokeOpacity=".25" />
        <path d="M-20 0V-322M20 0V-322M0 0V-428" strokeOpacity=".5" />
        <path d="M-4 -428 0 -520 4 -428" fill={FILL} />
      </>
    ),
  },
  malaysia: {
    width: 190,
    art: (
      <>
        {[-50, 50].map((x) => (
          <g key={x}>
            <path d={tiers(klTower, x)} fill={FILL} />
            <path d={floors(30, 30, 250, 11, x)} strokeOpacity=".35" />
            <path d={`M${x - 12} 0V-345M${x + 12} 0V-345`} strokeOpacity=".4" />
            <path d={`M${x - 10} -375 ${x} -402 ${x + 10} -375M${x} -402V-450`} fill={FILL} />
          </g>
        ))}
        <path d="M-20 -166H20V-180H-20Z" fill="var(--cb-blue)" />
        <path d="M-20 -118 0 -166 20 -118" />
      </>
    ),
  },
  netherlands: {
    width: 320,
    art: (
      <>
        {houses.map(({ x, w, h, gable }, i) => (
          <g key={x}>
            <path d={gable(x, w, h)} fill={i % 2 ? "var(--art-mid)" : FILL} />
            <path
              d={range(Math.floor((h - 44) / 32)).map((r) => range(3).map((c) => `M${x + 6 + c * 13} ${-52 - r * 32}v-20h9v20z`).join("")).join("")}
              strokeOpacity=".75"
              strokeWidth="1.1"
            />
            <path d={`M${x + 18} 0v-32h12v32M${x + w / 2} ${-h - 8}h.1`} />
          </g>
        ))}
      </>
    ),
  },
};

const PLACES: Record<string, LandmarkName> = {
  "usa-new-york": "usa",
  "usa-new-york-new-york-city": "usa",
  "uk-england-london": "uk",
  "canada-ontario": "canada",
  "canada-ontario-toronto": "canada",
  "australia-new-south-wales": "australia",
  "australia-new-south-wales-sydney": "australia",
  "saudi-arabia-riyadh-region": "saudi-arabia",
  "saudi-arabia-riyadh-region-riyadh": "saudi-arabia",
  "uae-dubai": "uae",
  "uae-dubai-downtown-dubai": "uae",
  "malaysia-kuala-lumpur": "malaysia",
  "malaysia-kuala-lumpur-klcc": "malaysia",
  "netherlands-north-holland": "netherlands",
  "netherlands-north-holland-amsterdam": "netherlands",
};

/** The landmark for a page, only where it really stands (the country, its region and its city). */
export const landmarkFor = (seed: string) =>
  landmarks[(PLACES[seed] ?? seed) as LandmarkName] as (typeof landmarks)[LandmarkName] | undefined;

/** All landmarks side by side, for the main locations page. */
export function WorldSkyline({ className }: { className?: string }) {
  const order: LandmarkName[] = ["netherlands", "australia", "usa", "uk", "saudi-arabia", "canada", "uae", "malaysia"];
  let x = 10;
  const placed = order.map((name) => {
    const at = x + landmarks[name].width / 2;
    x += landmarks[name].width + 22;
    return { name, at };
  });
  return (
    <svg viewBox={`0 0 ${x} 530`} preserveAspectRatio="xMidYMax slice" className={className} fill="none" stroke="var(--art-line)" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      {placed.map(({ name, at }) => (
        <g key={name} transform={`translate(${at} 529)`}>{landmarks[name].art}</g>
      ))}
      <path d={`M0 529H${x}`} strokeWidth="2" />
    </svg>
  );
}