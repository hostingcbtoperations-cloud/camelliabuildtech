import type { City, State } from "./types";

/** City -> Cities, Area -> Areas */
export const plural = (word: string) => (/[^aeiou]y$/i.test(word) ? word.slice(0, -1) + "ies" : `${word}s`);

/** "the USA" -> "USA", for buttons and labels */
export const short = (inSentence: string) => inSentence.replace(/^the /i, "");

export const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type CityInput = string | { name: string; intro: string };

/** Short way to write a state: region("Texas", "TX", ["Houston", "Dallas"], "note") */
export function region(name: string, abbr: string, cities: CityInput[], note?: string): State {
  return {
    name,
    abbr,
    note,
    slug: slugify(name),
    cities: cities.map((c): City =>
      typeof c === "string" ? { name: c, slug: slugify(c) } : { ...c, slug: slugify(c.name) },
    ),
  };
}
