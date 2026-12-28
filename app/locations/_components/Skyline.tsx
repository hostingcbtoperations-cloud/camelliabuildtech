import { landmarkFor } from "./landmarks";
import SkylineDrawing from "./SkylineDrawing";

// Keep the existing default export and server-side placeArt API.
export default SkylineDrawing;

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
        <SkylineDrawing key={id} seed={id.replace(/^sky-(?!shared)/, "")} symbolId={id} />
      ))}
    </svg>
  );
  return { ids, symbols };
}