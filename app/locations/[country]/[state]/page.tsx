import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationPage from "../../_components/LocationPage";
import { getCountries, getState, pageContent, seoMetadata, tokensFor } from "../../_data";
import { offices } from "../../_data/content";
import { short } from "../../_data/helpers";

type Props = { params: Promise<{ country: string; state: string }> };

export const generateStaticParams = async () =>
  (await getCountries()).flatMap((c) => c.states.map((s) => ({ country: c.slug, state: s.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const found = await getState(p.country, p.state);
  if (!found) return {};
  const { country, state } = found;
  const c = await pageContent("state", tokensFor(country, state), state.content);
  return seoMetadata(c, `/locations/${country.slug}/${state.slug}`, state.image);
}

export default async function StatePage({ params }: Props) {
  const p = await params;
  const found = await getState(p.country, p.state);
  if (!found) notFound();
  const { country, state } = found;
  const base = `/locations/${country.slug}/${state.slug}`;

  return (
    <LocationPage
      content={await pageContent("state", tokensFor(country, state), state.content)}
      seed={`${country.slug}-${state.slug}`}
      crumbs={[
        { name: "Locations", href: "/locations" },
        { name: short(country.inSentence), href: `/locations/${country.slug}` },
        { name: state.name, href: base },
      ]}
      note={state.note}
      office={offices.find((o) => o.country === country.slug && o.state === state.slug)}
      image={state.image}
      places={state.cities.map((x) => ({ name: x.name, href: `${base}/${x.slug}`, image: x.image }))}
    />
  );
}

export const dynamicParams = false;
