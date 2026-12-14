import type { ArchRenderingService } from "@/lib/content/services/arch-rendering.types";
import CenteredFaq from "../rendering/CenteredFaq";
import ServiceCta from "../shared/ServiceCta";
import ServiceInsights from "../shared/ServiceInsights";
import Pipeline from "./Pipeline";
import { About, Hero, Latest, Matters, Portfolio, RelatedServices, Testimonials, Trusted, Why } from "./Sections";

const KEYFRAMES = `
@keyframes arch-rise { from { opacity: 0; transform: translateY(24px); } }
@keyframes arch-zoom { from { transform: scale(1.12); } }
@keyframes arch-float { 50% { transform: translateY(-10px); } }
`;

/** 3D Architectural Rendering Services */
export default function ArchRenderingTemplate({ page }: { page: ArchRenderingService }) {
  return (
    <>
      <style>{KEYFRAMES}</style>
      <Hero hero={page.hero} />
      <Why data={page.why} />
      <Portfolio data={page.portfolio} />
      <Trusted data={page.trusted} />
      <Pipeline data={page.pipeline} />
      <About data={page.about} />
      {/* <Testimonials data={page.testimonials} /> */}
      {/* optional: jis page me `related` nahi hai, wahan section nahi dikhega */}
      {page.related && <RelatedServices data={page.related} />}
      {/* <Matters data={page.matters} /> */}
      <CenteredFaq faq={page.faq} />
      {/* <Latest data={page.latest} /> */}
      <ServiceCta {...page.cta} />
      <ServiceInsights {...page.insights} />
    </>
  );
}