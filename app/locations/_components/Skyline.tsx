import { landmarkFor } from "./landmarks";

/**
 * Wireframe skyline drawn from the location's slug, so each page gets its own
 * and no stock photo is needed.
 */
function seeded(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

const BASE = 560;

export default function Skyline({
  seed,
  className,
  width: W = 900,
  center = W / 2,
  symbolId,
}: {
  seed: string;
  className?: string;
  /** Drawing width; use a larger number for wide sections. */
  width?: number;
  /** Where the landmark or tallest tower stands. */
  center?: number;
  /** Draws a reusable <symbol> with this id instead of an image. */
  symbolId?: string;
}) {
  const rnd = seeded(seed);
  const int = (min: number, max: number) => Math.round(min + rnd() * (max - min));

  let back = "";
  for (let x = -10; x < W; ) {
    const w = int(38, 80);
    back += `M${x} ${BASE}V${BASE - int(130, 330)}h${w}V${BASE}`;
    x += w + int(0, 10);
  }

  const landmark = landmarkFor(seed);
  const from = center - (landmark?.width ?? 0) / 2 - 8;
  const to = center + (landmark?.width ?? 0) / 2 + 8;

  const towers: { x: number; w: number; h: number; roof: number; grid: string }[] = [];
  let tall = landmark ? -1 : int(3, 4);
  if (!landmark && W > 900) tall = Infinity; // set when the drawing reaches the center
  for (let x = 20, i = 0; x < W - 40; i++) {
    if (tall === Infinity && x > center - 90) tall = i;
    let w = i === tall ? 104 : int(66, 118);
    if (landmark && x < to && x + w > from) {
      // Keep the middle free: shorten this building, or continue after the landmark.
      if (from - x >= 44) w = Math.round(from - x);
      else {
        x = Math.round(to);
        continue;
      }
    }
    const h = i === tall ? int(400, 430) : landmark ? int(80, 215) : int(100, 270);
    const floor = int(11, 17);
    const bay = w / int(4, 7);
    let grid = "";
    for (let y = BASE - h + floor; y < BASE; y += floor) grid += `M${x} ${y}h${w}`;
    if (rnd() > 0.35 || i === tall)
      for (let c = bay; c < w - 1; c += bay) grid += `M${Math.round(x + c)} ${BASE - h}V${BASE}`;
    towers.push({ x, w, h, roof: i === tall ? 3 : int(0, 2), grid });
    x += w + int(4, 22);
  }

  // Tower crane over the building two along from the tallest.
  const site = towers[landmark ? towers.length - 2 : Math.min(tall + 2, towers.length - 1)] ?? { x: center - 40, w: 80, h: 200 };
  const cx = site.x + Math.round(site.w / 2);
  const cy = BASE - site.h - 150;
  let mast = `M${cx - 7} ${cy}V${BASE - site.h}M${cx + 7} ${cy}V${BASE - site.h}`;
  for (let y = cy, i = 0; y < BASE - site.h - 14; y += 15, i++)
    mast += i % 2 ? `M${cx + 7} ${y}L${cx - 7} ${y + 15}` : `M${cx - 7} ${y}L${cx + 7} ${y + 15}`;
  let jib = `M${cx - 190} ${cy}H${cx + 66}M${cx - 190} ${cy}L${cx - 170} ${cy - 14}H${cx + 7}`;
  for (let x = cx - 170, i = 0; x < cx - 14; x += 15, i++)
    jib += i % 2 ? `M${x} ${cy}L${x + 15} ${cy - 14}` : `M${x} ${cy - 14}L${x + 15} ${cy}`;

  const art = (
    <>
      <path d={back} fill="var(--art-back)" stroke="var(--art-line)" strokeOpacity=".22" />
      <g transform={landmark ? `translate(${cx * 2} 0) scale(-1 1)` : undefined}>
      <g stroke="var(--art-line)" strokeWidth="1.4">
        <path d={mast + jib} strokeOpacity=".75" />
        <path d={`M${cx - 7} ${cy}L${cx} ${cy - 44}L${cx + 7} ${cy}M${cx} ${cy - 44}L${cx - 130} ${cy - 14}M${cx} ${cy - 44}L${cx + 60} ${cy}`} strokeOpacity=".75" />
      </g>
      <path d={`M${cx + 40} ${cy}h22v20h-22z`} fill="var(--cb-blue)" stroke="var(--art-line)" />
      {/* trolley with its load, moves along the crane arm */}
      <g className="cb-trolley" stroke="var(--art-line)">
        <path d={`M${cx - 128} ${cy}v70`} strokeWidth="1.4" strokeOpacity=".75" />
        <path d={`M${cx - 134} ${cy - 3}h12v6h-12zM${cx - 140} ${cy + 70}h24v12h-24z`} fill="var(--cb-blue)" />
      </g>
      </g>
      {towers.map((t) => {
        const top = BASE - t.h;
        const mid = t.x + t.w / 2;
        return (
          <g key={t.x} stroke="var(--art-line)">
            {t.roof === 3 && (
              <path d={`M${t.x} ${top}l18 -34h${t.w - 36}l18 34M${mid} ${top - 34}v-72`} fill="var(--art-fill)" strokeWidth="1.6" />
            )}
            {t.roof === 1 && <path d={`M${t.x + 12} ${top}v-16h${t.w - 24}v16`} fill="var(--art-fill)" strokeOpacity=".8" />}
            {t.roof === 2 && <path d={`M${t.x} ${top}l${t.w} -26v26`} fill="var(--art-fill)" strokeOpacity=".8" />}
            <rect x={t.x} y={top} width={t.w} height={t.h} fill="var(--art-fill)" strokeWidth="1.6" />
            <path d={t.grid} strokeOpacity=".3" />
          </g>
        );
      })}
      {landmark && (
        <g transform={`translate(${center} ${BASE})`} stroke="var(--art-line)" strokeWidth="1.6" strokeLinejoin="round">{landmark.art}</g>
      )}
    </>
  );

  const box = { viewBox: `0 0 ${W} ${BASE}`, preserveAspectRatio: "xMidYMax slice", fill: "none" };
  if (symbolId) return <symbol id={symbolId} {...box}>{art}</symbol>;
  return (
    <svg {...box} className={className} aria-hidden="true">
      {art}
    </svg>
  );
}

const SHARED = 6;
const seedOf = (href: string) => href.replace(/^\/locations\//, "").replace(/\//g, "-");

/**
 * Drawing ids for a list of places, plus the drawings themselves. Places without a
 * landmark share six skylines, so a page with 50 states stays light.
 */
export function placeArt(hrefs: string[]) {
  const ids = hrefs.map((href, i) => (landmarkFor(seedOf(href)) ? `sky-${seedOf(href)}` : `sky-shared-${i % SHARED}`));
  const symbols = (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {[...new Set(ids)].map((id) => (
        <Skyline key={id} seed={id.replace(/^sky-(?!shared)/, "")} symbolId={id} />
      ))}
    </svg>
  );
  return { ids, symbols };
}