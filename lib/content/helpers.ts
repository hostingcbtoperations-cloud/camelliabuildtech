/** Dummy image (picsum) — seed same rahega to image bhi same rahegi */
export const dummy = (seed: string, w: number, h: number) => `https://picsum.photos/seed/camellia-${seed}/${w}/${h}`;

/** /services/<slug> */
export const svcHref = (slug: string) => `/services/${slug}`;
