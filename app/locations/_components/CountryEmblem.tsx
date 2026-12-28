import { FLAGS } from "./country-flags";
import { findCountry, pageMap } from "./LocationShowcase";

import { locationEmblemAsset, locationFlagAsset } from "./location-art";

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
  return <img src={locationFlagAsset(flag.svg)} alt="" width={24} height={18} className="h-[18px] w-6 shadow-[0_0_0_1px_rgba(0,0,0,.12)]" />;
}

/**
 * Map of the page's country or state, filled with the country's flag. On city pages a pin marks the city.
 * `within` holds the names in the breadcrumb, such as ["Locations", "USA", "Texas"].
 */
export default function CountryEmblem({ within, className = "" }: { within: string[]; className?: string }) {
  const flag = findFlag(within);
  const map = pageMap(within);
  if (!flag || !map) return null;

  // The flag-filled outline is now one cacheable image; the pin remains live.
  return (
    <svg aria-hidden="true" viewBox={`-3 -3 ${map.width + 6} 146`} className={`overflow-visible drop-shadow-[0_18px_30px_rgba(5,8,13,.45)] ${className}`}>
      <image href={locationEmblemAsset(map, flag.svg)} x={-3} y={-3} width={map.width + 6} height={146} />
      {map.pin && (
        <g transform={`translate(${map.pin[0]} ${map.pin[1]})`}>
          <circle r="7" fill="#05080d" className="origin-center animate-ping [animation-duration:2.4s] [transform-box:fill-box] motion-reduce:animate-none" />
          <circle r="4.5" fill="#05080d" stroke="#ffffff" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}