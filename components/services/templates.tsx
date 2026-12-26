import type {
  CategoryService,
  DetailService,
  ProcessService,
  RenderingService,
  ServicePage,
} from "@/lib/content/services/types";
import PageHero, { type Crumb } from "@/components/ui/PageHero";
import CategoryIntro from "./category/CategoryIntro";
import Capabilities from "./category/Capabilities";
import Projects from "./category/Projects";
import LodLevels from "./category/LodLevels";
import Deliverables from "./category/Deliverables";
import FaqWithForm from "./category/FaqWithForm";
import DetailIntro from "./detail/DetailIntro";
import Approach from "./detail/Approach";
import WhatSets from "./detail/WhatSets";
import Scope from "./detail/Scope";
import Benefits from "./detail/Benefits";
import DetailFaq from "./detail/DetailFaq";
import RenderingHero from "./rendering/RenderingHero";
import StatsRow from "./rendering/StatsRow";
import Showcase from "./rendering/Showcase";
import RenderCompare from "./rendering/RenderCompare";
import WhyWork from "./rendering/WhyWork";
import RenderTestimonials from "./rendering/RenderTestimonials";
import CenteredFaq from "./rendering/CenteredFaq";
import ServiceInsights from "./shared/ServiceInsights";
import ServiceCta from "./shared/ServiceCta";
import {
  ProcessIntro,
  ProcessWhy,
  ProcessBenefits,
} from "./process/ProcessSections";
import ProcessSteps from "./process/ProcessSteps.tsx";
import ArchRenderingTemplate from "./arch-rendering/ArchRenderingTemplate";
import BeforeAfterSection from "./detail/BeforeAfterSection";
import ImageTextSection from "./detail/ImageTextSection";
import DataFormatsTable from "./detail/DataFormatsTable";
import IndustriesGrid from "./detail/IndustriesGrid";

const href = (slug: string) => `/services/${slug}`;

/** Parent page: BIM Services, Scan to BIM, CAD Services */
function CategoryTemplate({
  page,
  crumbs,
  slug,
}: {
  page: CategoryService;
  crumbs: Crumb[];
  slug?: string;
}) {
  return (
    <>
      <PageHero
        title={page.hero.title}
        image={page.hero.image}
        crumbs={crumbs}
        mutedCurrent
      />
      <CategoryIntro intro={page.intro} />
      <Capabilities data={page.capabilities} />
      {page.deliverables && <Deliverables data={page.deliverables} />}
      <Projects data={page.projects} />
      {page.lod && <LodLevels data={page.lod} />}
      <FaqWithForm faq={page.faq} defaultService={page.formService} />
      <ServiceInsights {...page.insights} category={page.slug || slug} />
      <ServiceCta {...page.cta} />
    </>
  );
}

/** Child / grandchild page: Architectural BIM, PDF to BIM ... */
function DetailTemplate({
  page,
  crumbs,
  slug,
}: {
  page: DetailService;
  crumbs: Crumb[];
  slug?: string;
}) {
  return (
    <>
      <PageHero
        title={page.hero.title}
        image={page.hero.image}
        crumbs={crumbs}
        mutedCurrent
      />
      <DetailIntro intro={page.intro} />
      {/* sirf jis page ke content me ho (common default nahi) */}
      {page.conversion && <BeforeAfterSection data={page.conversion} />}
      {page.modeling && <ImageTextSection data={page.modeling} />}
      {/* optional: jis page ke data me nahi (jaise Scan to CAD) wahan nahi dikhte */}
      {page.approach && (
        <Approach data={page.approach} current={href(page.slug)}>
          {page.whatSets && <WhatSets data={page.whatSets} />}
        </Approach>
      )}
      {page.scope && <Scope data={page.scope} />}
      <Benefits data={page.benefits} />
      {/* sirf jis page ke apne content me ho — common default nahi */}
      {page.dataFormats && <DataFormatsTable data={page.dataFormats} />}
      {page.industries && <IndustriesGrid data={page.industries} />}
      <DetailFaq faq={page.faq} />
      <ServiceCta {...page.cta} />
      <ServiceInsights {...page.insights} category={page.slug || slug} />
    </>
  );
}

/** 3D Rendering Services (alag design) */
function RenderingTemplate({
  page,
  crumbs,
  slug,
}: {
  page: RenderingService;
  crumbs: Crumb[];
  slug?: string;
}) {
  return (
    <>
      <RenderingHero hero={page.hero} crumbs={crumbs} />
      <StatsRow stats={page.stats} />
      <Showcase data={page.showcase} />
      <WhyWork data={page.why} />
      <RenderCompare />
      <RenderTestimonials data={page.testimonials} />
      <CenteredFaq faq={page.faq} />
      <ServiceInsights {...page.insights} category={page.slug || slug} />
      <ServiceCta {...page.cta} />
    </>
  );
}

/** CAD Drafting / CAD Conversion (5-step process design + scroll animation)
 *  Extra sections sirf jis page ke content me hon */
function ProcessTemplate({
  page,
  crumbs,
  slug,
}: {
  page: ProcessService;
  crumbs: Crumb[];
  slug?: string;
}) {
  return (
    <>
      <PageHero
        title={page.hero.title}
        image={page.hero.image}
        crumbs={crumbs}
        mutedCurrent
      />
      <ProcessIntro intro={page.intro} banner={page.banner} />
      {/* sirf jis page ke content me ho (common default nahi) */}
      {page.conversion && <BeforeAfterSection data={page.conversion} />}
      {page.modeling && <ImageTextSection data={page.modeling} />}
      <ProcessSteps data={page.process} />
      <ProcessWhy data={page.why} />
      <ProcessBenefits data={page.benefits} />
      {page.dataFormats && <DataFormatsTable data={page.dataFormats} />}
      {page.industries && <IndustriesGrid data={page.industries} />}
      <DetailFaq faq={page.faq} />
      <ServiceCta title={page.cta.title} button={page.cta.button} />
      <ServiceInsights {...page.insights} category={page.slug || slug} />
    </>
  );
}

/** slug ke hisaab se sahi template */
export function ServiceTemplate({
  page,
  crumbs,
  slug,
}: {
  page: ServicePage;
  crumbs: Crumb[];
  /** URL slug from app/services/[slug]/page.tsx — used for blog category matching
      when the page content has no `slug` of its own */
  slug?: string;
}) {
  switch (page.template) {
    case "category":
      return <CategoryTemplate page={page} crumbs={crumbs} slug={slug} />;
    case "detail":
      return <DetailTemplate page={page} crumbs={crumbs} slug={slug} />;
    case "rendering":
      return <RenderingTemplate page={page} crumbs={crumbs} slug={slug} />;
    case "process":
      return <ProcessTemplate page={page} crumbs={crumbs} slug={slug} />;
    case "arch-rendering":
      return <ArchRenderingTemplate page={page} />;
  }
}
