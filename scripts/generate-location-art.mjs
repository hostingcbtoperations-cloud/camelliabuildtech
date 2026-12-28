// Run from the repository root with Node.js 22.18+ (or Node 24/26):
// node scripts/generate-location-art.mjs
import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { COUNTRY_MAPS } from "../app/locations/_components/place-maps.ts";
import { FLAGS } from "../app/locations/_components/country-flags.ts";
import { locationMapAsset, locationFlagAsset, locationEmblemAsset } from "../app/locations/_components/location-art.ts";

const root = new URL("../public/", import.meta.url);
const assets = new Map();
const xmlns = 'xmlns="http://www.w3.org/2000/svg"';
const credits = '<!-- Map outlines: Natural Earth (public domain). City positions: GeoNames, CC BY 4.0. -->';
const flagCredits = '<!-- Flag artwork: flag-icons, MIT, Copyright (c) 2013 Panayiotis Lipiridis. -->';

function add(url, text) {
  if (assets.has(url) && assets.get(url) !== text) throw Error(`Asset hash collision: ${url}`);
  assets.set(url, text);
}
function nestedFlag(svg, x, y, width, height) {
  return svg.replace(/^<svg\b([^>]*)>/, (_, attrs) => {
    const kept = attrs.replace(/\s(?:x|y|width|height|preserveAspectRatio)="[^"]*"/g, "");
    return `<svg${kept} x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none">`;
  });
}

for (const country of COUNTRY_MAPS) {
  const flag = FLAGS[country.match];
  if (flag) add(locationFlagAsset(flag.svg), flagCredits + flag.svg);
  for (const map of [country, ...country.regions]) {
    const width = map.width;
    const path = map.path;
    if (!/^[MmLlHhVvCcSsQqTtAaZz0-9.,+\-\s]+$/.test(path)) throw Error("Unexpected path data");
    // An alpha mask: all existing dots and outlines are white, so the outer
    // component can apply currentColor (including hover/focus/theme changes).
    add(locationMapAsset(map), `${credits}<svg ${xmlns} viewBox="-1 -1 ${width + 2} 142"><defs><pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.5" fill="#fff"/></pattern></defs><path d="${path}" fill="url(#dots)" stroke="#fff" stroke-width="0.8" stroke-linejoin="round"/></svg>`);
    if (!flag) continue;
    const w = width < 105 ? Math.max(width * 1.1, 84) : Math.max(width, (140 * 4) / 3);
    const h = width < 105 ? 140 : (w * 3) / 4;
    // Identical static emblem art; animated city marker remains in React.
    const embeddedFlag = nestedFlag(flag.svg, (width - w) / 2, (140 - h) / 2, w, h);
    add(locationEmblemAsset(map, flag.svg), `${credits}${flagCredits}<svg ${xmlns} viewBox="-3 -3 ${width + 6} 146"><defs><clipPath id="cb-emblem-map"><path d="${path}"/></clipPath><linearGradient id="cb-emblem-folds" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="62" y2="16" spreadMethod="repeat"><stop offset="0" stop-color="#000" stop-opacity="0.2"/><stop offset="0.3" stop-color="#fff" stop-opacity="0.16"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.2"/></linearGradient></defs><path d="${path}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round"/><g clip-path="url(#cb-emblem-map)">${embeddedFlag}<rect x="0" y="0" width="${width}" height="140" fill="url(#cb-emblem-folds)"/></g></svg>`);
  }
}
await mkdir(new URL("location-art/", root), { recursive: true });
for (const [url, contents] of assets) {
  await writeFile(fileURLToPath(new URL(url.slice(1), root)), contents, "utf8");
}
console.log(`Generated ${assets.size} content-addressed SVG assets`);
