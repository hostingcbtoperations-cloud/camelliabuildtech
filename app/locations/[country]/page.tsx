import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationPage from "../_components/LocationPage";
import { getCountries, getCountry, pageContent, seoMetadata, tokensFor } from "../_data";
import { plural, short } from "../_data/helpers";

type Props = { params: Promise<{ country: string }> };

export const generateStaticParams = async () => (await getCountries()).map((c) => ({ country: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = await getCountry((await params).country);
  if (!country) return {};
  const c = await pageContent("country", tokensFor(country), country.content);
  return seoMetadata(c, `/locations/${country.slug}`, country.image);
}

export default async function CountryPage({ params }: Props) {
  const country = await getCountry((await params).country);
  if (!country) notFound();
  const base = `/locations/${country.slug}`;
  const label = (n: number) => (n === 1 ? country.placeLabel : plural(country.placeLabel)).toLowerCase();

  return (
    <LocationPage
      content={await pageContent("country", tokensFor(country), country.content)}
      seed={country.slug}
      crumbs={[
        { name: "Locations", href: "/locations" },
        { name: short(country.inSentence), href: base },
      ]}
      note={country.note}
      image={country.image}
      places={country.states.map((s) => ({
        name: s.name,
        href: `${base}/${s.slug}`,
        image: s.image,
        meta: s.cities.length ? `${s.cities.length} ${label(s.cities.length)}` : undefined,
      }))}
      featuredCount={country.featuredCount}
    />
  );
}

export const dynamicParams = false;
