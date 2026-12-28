import { COUNTRY_MAPS, type PlaceMap } from "./place-maps";
import { locationMapAsset } from "./location-art";
import LocationShowcaseView, { type ShowcaseBox } from "./LocationShowcaseView";

type Place = { name: string; href: string };
/** Map geometry stays on the server, never in client component props. */
type Box = Place & { map?: Omit<PlaceMap, "pin" | "cities"> & { pin?: [number, number] } };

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

/** Resolve map artwork on the server and send only the small rendering model. */
export default function LocationShowcase({
  items,
  within = [],
  featuredCount,
  allLabel,
}: {
  items: Place[];
  within?: string[];
  featuredCount?: number;
  allLabel?: string;
}) {
  const boxes: ShowcaseBox[] = addMaps(items, within).map(({ name, href, map }) => ({
    name,
    href,
    map: map ? { width: map.width, pin: map.pin, asset: locationMapAsset(map) } : undefined,
  }));
  return <LocationShowcaseView boxes={boxes} featuredCount={featuredCount} allLabel={allLabel} />;
}
