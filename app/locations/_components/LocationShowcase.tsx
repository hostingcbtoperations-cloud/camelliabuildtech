import Link from "next/link";
import { COUNTRY_MAPS, type PlaceMap } from "./place-maps";
import { ArrowUpRight } from "./ui";
import { locationMapAsset } from "./location-art";

type Place = { name: string; href: string };
/** `pin` is missing when the position of a city is not known. */
type Box = Place & { map?: Omit<PlaceMap, "pin" | "cities"> & { pin?: [number, number] } };

const EASE = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

/** Boxes per row on large screens. */
const perRow = (count: number) => (count < 4 ? count : count === 5 || count === 6 || count === 9 ? 3 : 4);
const COLUMNS: Record<number, string> = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 xl:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" };

/** Every box is drawn as 460 x 300, so the lines can be placed over the whole strip. */
const BOX = { w: 460, h: 300, right: 28, top: 24, scale: 1.45 };

/** Other names people use for the same place. */
const ALIASES: Record<string, string> = {
  dc: "district of columbia",
  "washington dc": "district of columbia",
  nsw: "new south wales",
  act: "australian capital territory",
  "new york city": "new york",
};

/** One spelling for every way to write a place name. */
function placeKey(name: string) {
  const key = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[.’'`]/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(saint|st) /, "st ");
  return ALIASES[key] ?? key.replace(/ (city|state)$/, "");
}

export const findCountry = (name: string) => COUNTRY_MAPS.find((x) => new RegExp(x.match, "i").test(name.trim()));

function cityPin(cities: string, name: string): [number, number] | undefined {
  const found = `|${cities}`.split(`|${placeKey(name)}:`)[1]?.split("|")[0]?.split(",").map(Number);
  return found && [found[0]!, found[1]!];
}

/** Finds the map of each place. Countries and states get their own outline; a city gets a pin on the map of its state. */
function addMaps(items: Place[], within: string[]): Box[] {
  const country = within.map(findCountry).find(Boolean);
  if (!country) return items.map((x) => ({ ...x, map: findCountry(x.name) }));

  const region = within
    .filter((x) => !findCountry(x))
    .map((x) => country.regions.find((r) => r.key === placeKey(x)))
    .find(Boolean);
  if (region) return items.map((x) => ({ ...x, map: { ...region, pin: cityPin(region.cities, x.name) } }));

  return items.map((x) => {
    const own = country.regions.find((r) => r.key === placeKey(x.name));
    if (own) return { ...x, map: own };
    const pin = cityPin(country.cities, x.name);
    return { ...x, map: pin && { ...country, pin } };
  });
}

/** Map for the page itself: its state if it has one, else its country. City pages also get the pin of the city. */
export function pageMap(within: string[]): Box["map"] {
  const country = within.map(findCountry).find(Boolean);
  if (!country) return undefined;
  const isRegion = (name: string) => country.regions.find((r) => r.key === placeKey(name));
  const map = within.filter((x) => !findCountry(x)).map(isRegion).find(Boolean) ?? country;
  const last = within.at(-1) ?? "";
  const depth = within.length - 1 - within.findIndex((x) => findCountry(x));
  // Country page: 0, state page: 1, city page: 2, or 1 when the country has no states here
  const isCity = depth > 1 || (depth === 1 && !isRegion(last));
  return { width: map.width, path: map.path, pin: isCity ? cityPin(map.cities, last) : undefined };
}

/** True when at least half of the places have a map. */
export const hasMaps = (items: Place[], within: string[] = []) =>
  items.length > 0 && addMaps(items, within).filter((x) => x.map).length * 2 >= items.length;

/** Curves from each pin to the next one in the same row. */
function routes(boxes: Box[], columns: number) {
  const pins = boxes.map(({ map }, i) =>
    map?.pin && {
      x: ((i % columns) + 1) * BOX.w - BOX.right - (map.width - map.pin[0]) * BOX.scale,
      y: Math.floor(i / columns) * BOX.h + BOX.top + map.pin[1] * BOX.scale,
    },
  );
  return pins.slice(1).flatMap((b, i) => {
    const a = pins[i];
    if (!a || !b || (i + 1) % columns === 0) return [];
    return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x + b.x) / 2).toFixed(1)} ${(Math.min(a.y, b.y) - 110).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  });
}

/**
 * Light map strip: a dotted map, name and arrow for each place, joined by a moving line.
 * Boxes never change size. Works with countries, states and cities. Place it inside <InView>.
 */
export default function LocationShowcase({
  items,
  within = [],
  featuredCount,
  allLabel,
}: {
  items: Place[];
  /** Names of the pages above this list, such as ["USA", "Texas"]. Leave empty for a list of countries. */
  within?: string[];
  /** How many places show before the "show all" button. All of them when not set. */
  featuredCount?: number;
  allLabel?: string;
}) {
  const boxes = addMaps(items, within);
  const split = Boolean(featuredCount) && items.length > featuredCount!;
  const columns = split ? 4 : perRow(items.length);
  // Rounded up, so the last row is full
  const first = split ? Math.ceil(featuredCount! / columns) * columns : items.length;
  const rest = boxes.slice(first);

  return (
    <div
      className="cb-up relative isolate mx-auto overflow-hidden border border-[#0b3a63]/15 bg-[linear-gradient(100deg,#ffffff_0%,#e3f1fd_55%,#ffffff_100%)]"
      style={{ maxWidth: columns < 4 ? columns * BOX.w : undefined }}
    >
      <style>{`@keyframes cb-route{from{stroke-dashoffset:112}to{stroke-dashoffset:0}}.cb-route{animation:cb-route 4.5s linear infinite}@media (prefers-reduced-motion:reduce){.cb-route{animation:none;opacity:0}}`}</style>
      {/* Drawing grid */}
      <div aria-hidden="true" className="absolute inset-0 -z-1 bg-[linear-gradient(rgba(11,58,99,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(11,58,99,.06)_1px,transparent_1px)] bg-[size:36px_36px]" />

      <Strip boxes={boxes.slice(0, first)} columns={columns} id="a" moving />

      {rest.length > 0 && (
        <details className="group/all">
          <summary className="flex cursor-pointer list-none items-center justify-center gap-3 border-t border-[#0b3a63]/15 bg-[#ffffff] py-6 text-[20px] font-semibold tracking-[-0.03em] text-black transition-colors duration-300 group-open/all:hidden hover:bg-[var(--cb-blue)] hover:text-white focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-black [&::-webkit-details-marker]:hidden">
            {allLabel || "View all locations"}
            <span aria-hidden="true" className="text-[1.3em] leading-none">+</span>
          </summary>
          <Strip boxes={rest} columns={columns} id="b" />
        </details>
      )}
    </div>
  );
}

function Strip({ boxes, columns, id, moving = false }: { boxes: Box[]; columns: number; id: string; /** Pulsing pins and travelling lights. */ moving?: boolean }) {
  const rows = Math.ceil(boxes.length / columns);
  // One long name makes all names smaller, so they stay the same size
  const long = boxes.some((x) => x.name.length > 15);
  return (
    <div className="relative">
      <ul className={`m-0 grid list-none grid-cols-1 p-0 ${COLUMNS[columns]}`}>
        {boxes.map(({ name, href, map }, i) => {
          const dots = `cb-map-dots-${id}${i}`;
          return (
            <li key={href} className="min-w-0 shadow-[-1px_-1px_0_rgba(11,58,99,.15)]">
              <Link prefetch={false}
                href={href}
                className="group relative isolate block h-[132px] overflow-hidden text-black no-underline transition-colors duration-300 hover:text-white focus-visible:text-white focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-black sm:aspect-[460/300] sm:h-auto"
              >
                {/* Blue fill that rises on hover */}
                <span aria-hidden="true" className={`absolute inset-0 -z-1 origin-bottom scale-y-0 bg-[color-mix(in_srgb,var(--cb-blue)_78%,#00284a)] transition-transform ${EASE} group-hover:scale-y-100 group-focus-visible:scale-y-100`} />

                {map && (
                  <>
                    {/* Soft light behind the map */}
                    <span aria-hidden="true" className="absolute top-[8%] right-[4%] -z-1 h-[70%] w-[62%] bg-[radial-gradient(closest-side,var(--cb-blue),transparent)] opacity-15" />
                    <svg
                      aria-hidden="true"
                      viewBox={`0 0 ${map.width} 140`}
                      className={`absolute top-[20px] right-[84px] h-[92px] w-auto overflow-visible text-[color:var(--cb-blue)] transition-[color] sm:top-[8%] sm:right-[6.09%] sm:h-[67.67%] ${EASE} group-hover:text-white group-focus-visible:text-white`}
                    >
                      <defs>
                        <mask id={dots} x={-1} y={-1} width={map.width + 2} height={142} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                          <image href={locationMapAsset(map)} x={-1} y={-1} width={map.width + 2} height={142} />
                        </mask>
                      </defs>
                      <rect x={-1} y={-1} width={map.width + 2} height={142} fill="currentColor" mask={`url(#${dots})`} />
                      {map.pin && (
                        <>
                          {moving && (
                            <circle cx={map.pin[0]} cy={map.pin[1]} r="6" fill="#05080d" className="origin-center animate-ping [animation-duration:2.4s] [transform-box:fill-box] motion-reduce:animate-none" style={{ animationDelay: `${(i % 4) * 500}ms` }} />
                          )}
                          <circle cx={map.pin[0]} cy={map.pin[1]} r="4" fill="#05080d" stroke="#ffffff" strokeWidth="1.5" />
                        </>
                      )}
                    </svg>
                  </>
                )}

                <span className="absolute inset-0 flex items-center justify-between gap-3 pl-5 sm:items-end sm:pl-[clamp(18px,1.4vw,28px)]">
                  <h3
                    className={`m-0 max-w-[5.5em] leading-[1] font-bold tracking-[-0.05em] sm:max-w-none sm:pb-[clamp(18px,1.4vw,28px)] ${long ? "text-[clamp(22px,1.7vw,33px)]" : "text-[clamp(26px,2.15vw,42px)]"}`}
                  >
                    {name}
                  </h3>
                  <span aria-hidden="true" className={`grid h-full w-[64px] shrink-0 place-items-center text-[color:var(--cb-blue)] transition-colors group-hover:text-white group-focus-visible:text-white sm:h-[clamp(52px,3.7vw,72px)] sm:w-[clamp(52px,3.7vw,72px)] sm:bg-[var(--cb-blue)] sm:text-white ${EASE} sm:group-hover:bg-[#ffffff] sm:group-hover:text-black sm:group-focus-visible:bg-[#ffffff] sm:group-focus-visible:text-black`}>
                    <ArrowUpRight className={`h-6 w-6 transition-[rotate] ${EASE} group-hover:rotate-45`} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Lines between the pins of a row. Large screens only. */}
      <svg aria-hidden="true" viewBox={`0 0 ${columns * BOX.w} ${rows * BOX.h}`} fill="none" className="pointer-events-none absolute inset-0 hidden h-full w-full xl:block">
        {routes(boxes, columns).map((d, i) => (
          <g key={d} strokeLinecap="round">
            <path d={d} stroke="#0b3a63" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="1 7" />
            {moving && (
              <path d={d} pathLength={100} stroke="#05080d" strokeWidth="3" strokeDasharray="12 100" className="cb-route" style={{ animationDelay: `${(i % 6) * 0.9}s`, animationFillMode: "backwards" }} />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}