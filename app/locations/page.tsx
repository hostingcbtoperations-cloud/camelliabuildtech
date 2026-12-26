import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import { getCountries, pageContent, seoMetadata } from "./_data";
import InView from "./_components/InView";
import { Backdrop, CallToAction, ExtraSchema, Features, Hero, Inquiry, PlacesMarquee, SectionHead, Services } from "./_components/LocationPage";
import { WorldSkyline } from "./_components/landmarks";
import { SECTION, WRAP } from "./_components/ui";
import LocationShowcase from "./_components/LocationShowcase";

export async function generateMetadata(): Promise<Metadata> {
  const c = await pageContent("index");
  return seoMetadata(c, "/locations", c["hero.image"]);
}

export default async function LocationsIndex() {
  const [countries, c] = await Promise.all([getCountries(), pageContent("index")]);

  return (
    <main>
      <ExtraSchema json={c["seo.schema"]} />
      <Hero
        top={<SectionLabel className="mb-0 w-fit">{c["hero.label"]}</SectionLabel>}
        title={c["hero.title"]}
        text={c["hero.text"]}
        actions={
          <>
            <Button href="#choose" variant="brand">{c["hero.button1"] ?? ""}</Button>
            <Button href="#inquiry" variant="outline">{c["hero.button2"] ?? ""}</Button>
          </>
        }
        veil="42.2%" // ends between two landmarks
        photo={c["hero.image"]}
        alt={c["seo.alt"]}
        art={<WorldSkyline className="cb-draw h-full w-full md:h-auto" />}
      />

      <Inquiry content={c} />

      <section id="choose" className={`relative scroll-mt-20 overflow-hidden bg-[var(--cb-bg-alt)] ${SECTION}`}>
        <Backdrop src={c["places.bg"]} color="var(--cb-bg-alt)" />
        <SectionHead label={c["places.label"]} title={c["places.title"]} text={c["places.text"]} />
        <InView className={WRAP}>
          <LocationShowcase items={countries.map((x) => ({ name: x.name, href: `/locations/${x.slug}` }))} />
        </InView>
      </section>

      <section aria-label="How we work with you" className="relative overflow-hidden bg-[var(--cb-bg)] py-[clamp(56px,7vw,130px)]">
        <Backdrop src={c["features.bg"]} color="var(--cb-bg)" />
        <Features content={c} />
      </section>

      <Services tint content={c} />

      <PlacesMarquee names={countries.map((x) => x.name)} />

      <CallToAction content={c} seed="locations" />
    </main>
  );
}