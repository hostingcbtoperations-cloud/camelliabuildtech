import { FLAGS } from "./country-flags";
import { findCountry, pageMap } from "./LocationShowcase";

const flagUrl = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

/** Flag of the first country in the list, or undefined. */
export function findFlag(names: string[]) {
  const country = names.map(findCountry).find(Boolean);
  return country && FLAGS[country.match];
}

/** Small flag before a country name. Shows nothing for other names. */
export function FlagIcon({ name }: { name: string }) {
  const flag = findFlag([name]);
  if (!flag) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={flagUrl(flag.svg)} alt="" width={24} height={18} className="h-[18px] w-6 shadow-[0_0_0_1px_rgba(0,0,0,.12)]" />;
}

/**
 * Map of the page's country or state, filled with the country's flag. On city pages a pin marks the city.
 * `within` holds the names in the breadcrumb, such as ["Locations", "USA", "Texas"].
 */
export default function CountryEmblem({ within, className = "" }: { within: string[]; className?: string }) {
  const flag = findFlag(within);
  const map = pageMap(within);
  if (!flag || !map) return null;

  // The flag covers the whole map. On a narrow map it is made narrower, so more of it can be seen.
  const w = map.width < 105 ? Math.max(map.width * 1.1, 84) : Math.max(map.width, (140 * 4) / 3);
  const h = map.width < 105 ? 140 : (w * 3) / 4;

  return (
    <svg aria-hidden="true" viewBox={`-3 -3 ${map.width + 6} 146`} className={`overflow-visible drop-shadow-[0_18px_30px_rgba(5,8,13,.45)] ${className}`}>
      <defs>
        <clipPath id="cb-emblem-map">
          <path d={map.path} />
        </clipPath>
        {/* Light and dark folds, so the flag looks like cloth */}
        <linearGradient id="cb-emblem-folds" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="62" y2="16" spreadMethod="repeat">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d={map.path} fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinejoin="round" />
      <g clipPath="url(#cb-emblem-map)">
        <image href={flagUrl(flag.svg)} x={(map.width - w) / 2} y={(140 - h) / 2} width={w} height={h} preserveAspectRatio="none" />
        <rect x="0" y="0" width={map.width} height="140" fill="url(#cb-emblem-folds)" />
      </g>
      {map.pin && (
        <g transform={`translate(${map.pin[0]} ${map.pin[1]})`}>
          <circle r="7" fill="#05080d" className="origin-center animate-ping [animation-duration:2.4s] [transform-box:fill-box] motion-reduce:animate-none" />
          <circle r="4.5" fill="#05080d" stroke="#ffffff" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}