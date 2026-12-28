import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationPage from "../../../_components/LocationPage";
import { getCity, getCountries, pageContent, seoMetadata, tokensFor } from "../../../_data";
import { offices } from "../../../_data/content";
import { short } from "../../../_data/helpers";

type Props = { params: Promise<{ country: string; state: string; city: string }> };

export const generateStaticParams = async () =>
  (await getCountries()).flatMap((c) =>
    c.states.flatMap((s) => s.cities.map((x) => ({ country: c.slug, state: s.slug, city: x.slug }))),
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const found = await getCity(p.country, p.state, p.city);
  if (!found) return {};
  const { country, state, city } = found;
  const c = await pageContent("city", tokensFor(country, state, city), city.content);
  return seoMetadata(c, `/locations/${country.slug}/${state.slug}/${city.slug}`, city.image);
}

export default async function CityPage({ params }: Props) {
  const p = await params;
  const found = await getCity(p.country, p.state, p.city);
  if (!found) notFound();
  const { country, state, city } = found;
  const stateUrl = `/locations/${country.slug}/${state.slug}`;

  return (
    <LocationPage
      content={await pageContent("city", tokensFor(country, state, city), city.content)}
      seed={`${country.slug}-${state.slug}-${city.slug}`}
      crumbs={[
        { name: "Locations", href: "/locations" },
        { name: short(country.inSentence), href: `/locations/${country.slug}` },
        { name: state.name, href: stateUrl },
        { name: city.name, href: `${stateUrl}/${city.slug}` },
      ]}
      note={city.intro ?? state.note}
      office={offices.find((o) => o.country === country.slug && o.state === state.slug && o.city === city.slug)}
      image={city.image}
      places={state.cities
        .filter((x) => x.slug !== city.slug)
        .map((x) => ({ name: x.name, href: `${stateUrl}/${x.slug}`, image: x.image }))}
    />
  );
}

export const dynamicParams = false;
