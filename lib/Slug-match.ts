/* -------------------------------------------------------------------------- */
/*  lib/slug-match.ts                                                          */
/*  Galat / adhoora URL aaye to sabse milta-julta asli slug dhoondo.           */
/*   3d-structural-bim-modeling           → 3d-structural-bim-modeling-services */
/*   3d-structural-bim-modeling-serivces  → 3d-structural-bim-modeling-services */
/*   2d-to-3d-cad-convrsion               → 2d-to-3d-cad-conversion             */
/*  Services aur blogs dono me use hota hai.                                   */
/* -------------------------------------------------------------------------- */

/** "-services" / "-service" (aur aam typos) hata kar normalize */
const SUFFIX = /-(services?|serivces?|servcies?|servces?|sevices?|srvices?)$/;

export const normalizeSlug = (s: string) =>
  decodeURIComponent(s)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(SUFFIX, "");

/** Levenshtein distance (kitne letter badalne se dono same honge) */
function distance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur: number[] = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min((prev[j] ?? 0) + 1, (cur[j - 1] ?? 0) + 1, (prev[j - 1] ?? 0) + cost);
    }
    prev = cur;
  }
  return prev[b.length] ?? Infinity;
}

/**
 * Sabse milta-julta slug lautao, ya null (agar koi bharosemand match nahi).
 * - Pehle: "-services" hata kar exact match
 * - Phir: chhote typos (≈15% letters tak) — sirf tab jab ek hi saaf winner ho
 */
export function findClosestSlug(slug: string, candidates: readonly string[]): string | null {
  if (!slug || candidates.includes(slug)) return null;
  const n = normalizeSlug(slug);
  if (n.length < 3) return null;

  // 1) "-services" ka fark ya case/space ka fark
  const exact = candidates.filter((c) => normalizeSlug(c) === n);
  if (exact.length === 1) return exact[0] ?? null;

  // 2) chhote spelling mistakes
  const limit = Math.max(2, Math.floor(n.length * 0.15));
  let best: string | null = null;
  let bestD = Infinity;
  let tie = false;
  for (const c of candidates) {
    const d = distance(n, normalizeSlug(c));
    if (d < bestD) {
      best = c;
      bestD = d;
      tie = false;
    } else if (d === bestD) {
      tie = true;
    }
  }
  return best && bestD <= limit && !tie ? best : null;
}