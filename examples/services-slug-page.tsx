/* -------------------------------------------------------------------------- */
/*  app/services/[slug]/page.tsx — YOUR page, connected to the SEO admin.      */
/*  Changes vs your version are marked  // ★ SEO                               */
/* -------------------------------------------------------------------------- */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import { pageContainer } from "@/components/ui/container";
import { SectionTag } from "@/components/ui/SectionTag";
import { ServiceTemplate } from "@/components/services/templates";
import { allServiceLinks } from "@/lib/content/site";
import { getServicePage } from "@/lib/content/services";
import { buildMetadata, getSiteUrl, withImageAlts } from "@/lib/seo"; // ★ SEO
import { firstImage } from "@/lib/seo-shared"; // ★ SEO
import { buildServiceSchema } from "@/lib/seo-schema"; // ★ SEO
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // ★ SEO

// placeholder banner — jin services ka content abhi nahi bana
const HERO = "https://picsum.photos/seed/camellia-services-hero/1920/750";

type Props = { params: Promise<{ slug: string }> };

const findLink = (slug: string) => allServiceLinks.find((s) => s.href === `/services/${slug}`);

/** Menu ke saare service URLs build time pe ban jaate hain */
export function generateStaticParams() {
  return [...new Set(allServiceLinks.map((s) => s.href.replace("/services/", "")))].map((slug) => ({ slug }));
}

export const dynamicParams = false; // menu me jo nahi hai uska 404

// ★ SEO — title, description, canonical, robots, OG from the admin (falls back to your .ts file)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  const link = findLink(slug);
  return buildMetadata(`/services/${slug}`, {
    title: page?.seo.title ?? link?.label ?? "Services",
    description: page?.seo.description ?? "",
    image: page ? firstImage(page.hero) : null,
    label: link?.label,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const link = findLink(slug);
  if (!link) notFound();

  const path = `/services/${slug}`; // ★ SEO
  const crumbs = [
    { label: "Home", href: "/" },
    { label: link.label, href: link.href },
  ];

  const raw = getServicePage(slug);
  const page = raw ? await withImageAlts(raw, path) : null; // ★ SEO — alt texts from the admin

  // ★ SEO — automatic schema (used when the admin "Schema" field is empty)
  const siteUrl = await getSiteUrl();
  const autoSchema = buildServiceSchema({
    siteUrl,
    path,
    name: raw?.seo.title ?? link.label,
    description: raw?.seo.description ?? "",
    image: raw ? firstImage(raw.hero) : null,
    faq: (raw as { faq?: { items?: { q: string; a: string }[] } } | undefined)?.faq?.items,
    breadcrumbs: crumbs,
  });

  return (
    <SiteShell>
      <SeoJsonLd path={path} fallback={autoSchema} /> {/* ★ SEO */}
      {page ? (
        <ServiceTemplate page={page} crumbs={crumbs} />
      ) : (
        /* content abhi nahi bana — simple placeholder */
        <>
          <PageHero title={link.label} image={HERO} crumbs={crumbs} mutedCurrent />
          <section className="relative z-2 bg-[#FAF9F6] py-28">
            <div className={pageContainer}>
              <SectionTag>Our Services</SectionTag>
              <h2 className="mt-6 max-w-[900px] text-5xl leading-[1.1] font-black tracking-[-0.05em] text-slate-900">
                {link.label}
              </h2>
              <p className="mt-6 max-w-[640px] text-lg leading-[1.625] text-slate-600">
                Detailed information about this service is coming soon. Contact us to discuss your project requirements.
              </p>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
