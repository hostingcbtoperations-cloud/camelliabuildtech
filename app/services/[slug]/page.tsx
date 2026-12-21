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

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

const HERO = "https://picsum.photos/seed/camellia-services-hero/1920/750";

type Props = { params: Promise<{ slug: string }> };
type PageLike = {
  seo?: { title?: string; description?: string };
  hero?: unknown;
  faq?: { items?: { q: string; a: string }[] };
};

async function redirectIfMoved(slug: string) {
  const map = await getServiceSlugMap();
  const to = map[slug];
  if (to && to !== slug) permanentRedirect(`/services/${to}`);
}

async function redirectToClosestOr404(slug: string): Promise<never> {
  const [slugs, moved] = await Promise.all([allServiceSlugs(), getServiceSlugMap()]);
  const live = slugs.filter((s) => !moved[s]);
  const close = findClosestSlug(slug, live);
  if (close) permanentRedirect(`/services/${close}`);
  notFound();
}

export async function generateStaticParams() {
  const [slugs, moved] = await Promise.all([allServiceSlugs(), getServiceSlugMap()]);
  // Include explicitly renamed URLs so their registered redirects remain reachable.
  // Arbitrary unknown URLs return 404 with dynamicParams=false.
  return Array.from(new Set([...slugs, ...Object.keys(moved)]))
    .filter((slug) => Boolean(slug?.trim()))
    .map((slug) => ({ slug }));
}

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

  const page = svc.page ? await withImageAlts(svc.page, path) : null;
  const meta = svc.page as PageLike | null;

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
