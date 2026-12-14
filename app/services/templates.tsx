import type {
  CategoryService,
  DetailService,
  RenderingService,
  ServicePage,
} from "@/lib/content/services/types";
import PageHero, { type Crumb } from "@/components/ui/PageHero";
import CategoryIntro from "./category/CategoryIntro";
import Capabilities from "./category/Capabilities";
import Deliverables from "./category/Deliverables";
import Projects from "@/components/services/category/Projects";
import LodLevels from "@/components/services/category/LodLevels";
import FaqWithForm from "./category/FaqWithForm";
import ServiceInsights from "@/components/services/shared/ServiceInsights";
import ServiceCta from "@/components/services/shared/ServiceCta";
import DetailIntro from "@/components/services/detail/DetailIntro";
import Approach from "@/components/services/detail/Approach";
import WhatSets from "@/components/services/detail/WhatSets";
import Scope from "@/components/services/detail/Scope";
import Benefits from "@/components/services/detail/Benefits";
import DetailFaq from "@/components/services/detail/DetailFaq";
import RenderingHero from "@/components/services/rendering/RenderingHero";
import StatsRow from "@/components/services/rendering/StatsRow";
import Showcase from "@/components/services/rendering/Showcase";
import WhyWork from "@/components/services/rendering/WhyWork";
import RenderTestimonials from "@/components/services/rendering/RenderTestimonials";
import CenteredFaq from "@/components/services/rendering/CenteredFaq";
import WhyMatters from "@/components/services/rendering/WhyMatters";
import BeforeAfterSection from "@/components/services/detail/BeforeAfterSection";
import ImageTextSection from "@/components/services/detail/ImageTextSection";
import DataFormatsTable from "@/components/services/detail/DataFormatsTable";
import IndustriesGrid from "@/components/services/detail/IndustriesGrid";

const href = (slug: string) => `/services/${slug}`;

/** Parent page: BIM Services, Scan to BIM, CAD Services */
function CategoryTemplate({
  page,
  crumbs,
}: {
  page: CategoryService;
  crumbs: Crumb[];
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
      <ServiceInsights {...page.insights} />
      <ServiceCta {...page.cta} />
    </>
  );
}

/** Child / grandchild page: Architectural BIM, PDF to BIM ... */
/** Child / grandchild page: Architectural BIM, PDF to BIM, Revit-Based ... */
function DetailTemplate({
  page,
  crumbs,
}: {
  page: DetailService;
  crumbs: Crumb[];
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
      {page.conversion && <BeforeAfterSection data={page.conversion} />}
      {page.modeling && <ImageTextSection data={page.modeling} />}
      {page.approach && (
        <Approach data={page.approach} current={href(page.slug)}>
          {page.whatSets && <WhatSets data={page.whatSets} />}
        </Approach>
      )}
      {page.scope && <Scope data={page.scope} />}
      <Benefits data={page.benefits} />
      {page.dataFormats && <DataFormatsTable data={page.dataFormats} />}
      {page.industries && <IndustriesGrid data={page.industries} />}
      <DetailFaq faq={page.faq} />
      <ServiceCta {...page.cta} />
      <ServiceInsights {...page.insights} />
    </>
  );
}
/** 3D Rendering Services (alag design) */
function RenderingTemplate({
  page,
  crumbs,
}: {
  page: RenderingService;
  crumbs: Crumb[];
}) {
  return (
    <>
      <RenderingHero hero={page.hero} crumbs={crumbs} />
      <StatsRow stats={page.stats} />
      <Showcase data={page.showcase} />
      <WhyWork data={page.why} />
      <RenderTestimonials data={page.testimonials} />
      {page.matters && <WhyMatters data={page.matters} />}
      <CenteredFaq faq={page.faq} />
      <ServiceInsights {...page.insights} />
      <ServiceCta {...page.cta} />
    </>
  );
}

/** slug ke hisaab se sahi template */
export function ServiceTemplate({
  page,
  crumbs,
}: {
  page: ServicePage;
  crumbs: Crumb[];
}) {
  switch (page.template) {
    case "category":
      return <CategoryTemplate page={page} crumbs={crumbs} />;
    case "detail":
      return <DetailTemplate page={page} crumbs={crumbs} />;
    case "rendering":
      return <RenderingTemplate page={page} crumbs={crumbs} />;
  }
}
