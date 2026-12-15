/* -------------------------------------------------------------------------- */
/*  app/services/[slug]/page.tsx — reads services from the ADMIN (database),   */
/*  falls back to your lib/content/services/*.ts files until you import them.  */
/*  Admin me URL badla ho to purana URL → naye URL par 308 permanent redirect. */
/* -------------------------------------------------------------------------- */
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import { pageContainer } from "@/components/ui/container";
import { SectionTag } from "@/components/ui/SectionTag";
import { ServiceTemplate } from "@/components/services/templates";
import { allServiceSlugs, resolveService } from "@/lib/services";
import { buildMetadata, getSiteUrl, withImageAlts } from "@/lib/seo";
import { firstImage } from "@/lib/seo-shared";
import { buildServiceSchema } from "@/lib/seo-schema";
import SeoJsonLd from "@/components/seo/SeoJsonLd";
import { getServiceSlugMap } from "@/lib/content/service-redirects";
import { findClosestSlug } from "@/lib/Slug-match";
 

// placeholder banner — jin services ka content abhi nahi bana
const HERO = "https://picsum.photos/seed/camellia-services-hero/1920/750";

type Props = { params: Promise<{ slug: string }> };
type PageLike = {
  seo?: { title?: string; description?: string };
  hero?: unknown;
  faq?: { items?: { q: string; a: string }[] };
};

/** Purana (renamed) slug ho to naye URL par bhej do — code file fallback se PEHLE */
async function redirectIfMoved(slug: string) {
  const map = await getServiceSlugMap();
  const to = map[slug];
  if (to && to !== slug) permanentRedirect(`/services/${to}`);
}

/** Page nahi mila → milta-julta slug ho to wahan bhej do, warna 404 */
async function redirectToClosestOr404(slug: string): Promise<never> {
  const [slugs, moved] = await Promise.all([allServiceSlugs(), getServiceSlugMap()]);
  const live = slugs.filter((s) => !moved[s]);
  const close = findClosestSlug(slug, live);
  if (close) permanentRedirect(`/services/${close}`);
  notFound();
}

/** Menu services + services added in the admin are pre-built (purane slugs nahi) */
export async function generateStaticParams() {
  const [slugs, moved] = await Promise.all([allServiceSlugs(), getServiceSlugMap()]);
  return slugs.filter((slug) => !moved[slug]).map((slug) => ({ slug }));
}

// new services added in the admin work immediately (no rebuild needed)
export const dynamicParams = true;

/** SEO: Pages SEO admin → else the page's own seo.title / seo.description */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await redirectIfMoved(slug);
  const svc = await resolveService(slug);
  if (!svc) return redirectToClosestOr404(slug);
  const page = svc.page as PageLike | null;

  return buildMetadata(`/services/${slug}`, {
    title: page?.seo?.title ?? svc.label,
    description: page?.seo?.description ?? "",
    image: page ? firstImage(page.hero) : null,
    label: svc.label,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  await redirectIfMoved(slug);
  const svc = await resolveService(slug);
  if (!svc) return redirectToClosestOr404(slug);

  const path = `/services/${slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: svc.label, href: path },
  ];

  /* page content + admin image alt texts */
  const page = svc.page ? await withImageAlts(svc.page, path) : null;
  const meta = svc.page as PageLike | null;

  /* automatic schema: Service + Breadcrumb + FAQ (when the SEO Schema tab is empty) */
  const siteUrl = await getSiteUrl();
  const autoSchema = buildServiceSchema({
    siteUrl,
    path,
    name: meta?.seo?.title ?? svc.label,
    description: meta?.seo?.description ?? "",
    image: meta ? firstImage(meta.hero) : null,
    faq: meta?.faq?.items,
    breadcrumbs: crumbs,
  });

  return (
    <SiteShell>
      <SeoJsonLd path={path} fallback={autoSchema} />

      {page ? (
        <ServiceTemplate page={page} crumbs={crumbs} />
      ) : (
        /* content abhi nahi bana — simple placeholder */
        <>
          <PageHero title={svc.label} image={HERO} crumbs={crumbs} mutedCurrent />
          <section className="relative z-2 bg-[#FAF9F6] py-28">
            <div className={pageContainer}>
              <SectionTag>Our Services</SectionTag>
              <h2 className="mt-6 max-w-[900px] text-5xl leading-[1.1] font-black tracking-[-0.05em] text-slate-900">
                {svc.label}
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