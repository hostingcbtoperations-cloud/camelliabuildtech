import type { Link } from "@/types/content";

/** Dummy image (picsum) — seed same rahega to image bhi same rahegi */
export const dummy = (seed: string, w: number, h: number) => `https://picsum.photos/seed/camellia-${seed}/${w}/${h}`;

/** /services/<slug> */
export const svcHref = (slug: string) => `/services/${slug}`;

/** "More Services" sidebar — BIM child pages (current page apne aap highlight) */
export const bimMoreServices: Link[] = [
  { label: "PDF to BIM Conversion Services", href: svcHref("pdf-to-bim-conversion-services") },
  { label: "Architectural BIM Services", href: svcHref("architectural-bim-services") },
  { label: "Structural BIM Services", href: svcHref("structural-bim-services") },
  { label: "MEP BIM Services", href: svcHref("mep-bim-services") },
  { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
  { label: "BIM Coordination & Clash Detection", href: svcHref("bim-coordination-and-clash-detection") },
];
