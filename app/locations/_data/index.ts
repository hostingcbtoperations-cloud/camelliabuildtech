import type { Metadata } from "next";
import { cache } from "react";
import { usa } from "./usa";
import { uk } from "./uk";
import { australia } from "./australia";
import { canada } from "./canada";
import { saudiArabia } from "./saudi-arabia";
import { uae } from "./uae";
import { malaysia } from "./malaysia";
import { netherlands } from "./netherlands";
import { SITE_URL } from "./content";
import { fetchContent, fetchLocationRows, isConfigured, type LocationRow } from "./db";
import { baseContent, fillAll, type Content, type PageKind, type Tokens } from "./page-content";
import { plural, short } from "./helpers";
import type { City, Country, State } from "./types";

/** Starter list. Used until the database is connected and has locations in it. */
export const starterCountries: Country[] = [
  usa,
  uk,
  canada,
  australia,
  saudiArabia,
  uae,
  malaysia,
  netherlands,
];

/** All published locations: from the database if set up, else the starter list. */
export const getCountries = cache(async (): Promise<Country[]> => {
  if (!isConfigured()) return starterCountries;
  const rows = await fetchLocationRows();
  return rows?.length ? buildTree(rows) : starterCountries;
});

const savedContent = cache(async () => (isConfigured() ? await fetchContent() : null) ?? {});

/** The finished text for a page: defaults, then the admin's changes for this kind of page, then for this page. */
export async function pageContent(kind: PageKind, tokens: Tokens = {}, own?: Content): Promise<Content> {
  return fillAll({ ...baseContent(kind, await savedContent(), true), ...own }, tokens);
}

/** Names that can be used inside the texts, like {place}. */
export function tokensFor(country: Country, state?: State, city?: City): Tokens {
  const common = {
    country: short(country.inSentence),
    adjective: country.adjective,
    codes: country.codes,
    regions: country.regionLabelPlural,
    places: plural(country.placeLabel),
  };
  if (state && city) return { ...common, place: `${city.name},\u00a0${state.abbr}`, name: city.name, state: state.name };
  if (state) return { ...common, place: state.name, name: state.name, state: state.name };
  return { ...common, place: country.inSentence, name: common.country };
}

const absolute = (url: string) => (url.startsWith("/") ? SITE_URL + url : url);

/** Title, description, canonical, robots and sharing tags for a page. */
export function seoMetadata(c: Content, path: string, photo?: string): Metadata {
  const title = c["seo.title"] || "Camellia Buildtech"; // a page never goes out without a title
  const description = c["seo.description"];
  const image = c["seo.ogImage"] || photo;
  const show = c["seo.robots"] !== "noindex";
  const sharing = {
    title: c["seo.ogTitle"] || title,
    description: c["seo.ogDescription"] || description,
    ...(image && { images: [absolute(image)] }),
  };
  return {
    title: { absolute: title }, // the full title is written in the admin, so the site must not add its name again
    description,
    alternates: { canonical: absolute(c["seo.canonical"] || path) },
    robots: { index: show, follow: true },
    openGraph: { ...sharing, type: "website", url: SITE_URL + path, siteName: "Camellia Buildtech" },
    twitter: { ...sharing, card: image ? "summary_large_image" : "summary" },
  };
}

function buildTree(rows: LocationRow[]): Country[] {
  const children = new Map<string | null, LocationRow[]>();
  for (const row of rows) {
    if (!row.published) continue; // hiding a place also hides everything under it
    const list = children.get(row.parent_id);
    if (list) list.push(row);
    else children.set(row.parent_id, [row]);
  }
  const under = (id: string | null) => children.get(id) ?? [];

  return under(null).map((c) => ({
    name: c.name,
    slug: c.slug,
    inSentence: c.in_sentence || c.name,
    adjective: c.adjective || c.name,
    regionLabel: c.region_label || "State",
    regionLabelPlural: c.region_label_plural || "States",
    placeLabel: c.place_label || "City",
    codes: c.codes || "Local building codes and standards",
    featuredCount: c.featured_count ?? 20,
    note: c.note ?? undefined,
    summary: c.summary ?? undefined,
    image: c.image ?? undefined,
    content: c.content ?? undefined,
    states: under(c.id).map((s) => ({
      name: s.name,
      slug: s.slug,
      abbr: s.abbr || s.name,
      note: s.note ?? undefined,
      image: s.image ?? undefined,
      content: s.content ?? undefined,
      cities: under(s.id).map((x) => ({ name: x.name, slug: x.slug, intro: x.note ?? undefined, image: x.image ?? undefined, content: x.content ?? undefined })),
    })),
  }));
}

export async function getCountry(country: string) {
  return (await getCountries()).find((c) => c.slug === country);
}

export async function getState(country: string, state: string) {
  const c = await getCountry(country);
  const s = c?.states.find((x) => x.slug === state);
  return c && s ? { country: c, state: s } : null;
}

export async function getCity(country: string, state: string, city: string) {
  const found = await getState(country, state);
  const match = found?.state.cities.find((x) => x.slug === city);
  return found && match ? { ...found, city: match } : null;
}

/** Every location URL for app/sitemap.ts, without the pages hidden from Google. */
export async function locationSitemap() {
  const saved = await savedContent();
  const shown = (kind: PageKind, own?: Content) => (own?.["seo.robots"] ?? saved[kind]?.["seo.robots"]) !== "noindex";

  const paths: string[] = shown("index") ? ["/locations"] : [];
  for (const c of await getCountries()) {
    const country = `/locations/${c.slug}`;
    if (shown("country", c.content)) paths.push(country);
    for (const s of c.states) {
      if (shown("state", s.content)) paths.push(`${country}/${s.slug}`);
      for (const x of s.cities) if (shown("city", x.content)) paths.push(`${country}/${s.slug}/${x.slug}`);
    }
  }
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}