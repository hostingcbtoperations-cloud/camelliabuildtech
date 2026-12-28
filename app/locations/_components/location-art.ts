/** Stable asset names shared by the server components and generate-location-art.mjs.
 * Keys depend on geometry and flag content. Regenerate assets after source changes.
 */
const ROOT = "/location-art";

function hashText(value: string): string {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++) {
    result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  }
  return (result >>> 0).toString(16).padStart(8, "0");
}

type Outline = { width: number; path: string };

export function locationMapAsset(map: Outline): string {
  return `${ROOT}/map-${hashText(`${map.width}:${map.path}`)}.svg`;
}

export function locationFlagAsset(svg: string): string {
  return `${ROOT}/flag-${hashText(svg)}.svg`;
}

export function locationEmblemAsset(map: Outline, flag: string): string {
  return `${ROOT}/emblem-${hashText(`${map.width}:${map.path}:${flag}`)}.svg`;
}
