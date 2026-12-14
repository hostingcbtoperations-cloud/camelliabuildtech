import type { Metadata } from "next";
import dynamic from "next/dynamic";
import SiteShell from "@/components/layout/SiteShell";
// Pehli screen (above the fold): seedha import — turant chahiye (LCP)
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import { heroSlides } from "@/lib/content/home"; // ★ SEO — share image
import { buildMetadata, getSiteUrl } from "@/lib/seo"; // ★ SEO
import { getSeoKeywords } from "@/lib/seo/keywords"; // ★ SEO — admin keywords
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // ★ SEO

/* -------------------------------------------------------------------------- */
/*  Neeche ke sections: dynamic import (lazy loading)                         */
/*  - Har section ka JavaScript ALAG chunk me banta hai -> pehla JS bundle    */
/*    chhota, hydration jaldi, TBT kam                                         */
/*  - SSR ON rehta hai (default) -> poora text HTML me aata hai, Google sab   */
/*    padh leta hai (SEO safe). ssr:false yahan NAHI lagaya jaan-boojh kar.   */
/* -------------------------------------------------------------------------- */
const Services = dynamic(() => import("@/components/home/Services"));
const HowWeWork = dynamic(() => import("@/components/home/HowWeWork"));
const WhyChooseUs = dynamic(() => import("@/components/home/WhyChooseUs"));
const Marquee = dynamic(() => import("@/components/home/Marquee"));
const Testimonials = dynamic(() => import("@/components/home/Testimonials"));
const News = dynamic(() => import("@/components/home/News"));
const HomeFaq = dynamic(() => import("@/components/home/HomeFaq"));
const ProjectInquiry = dynamic(() => import("@/components/home/ProjectInquiry"));
const Cta = dynamic(() => import("@/components/home/Cta"));
// const Faq = dynamic(() => import("@/components/home/Faq"));

const PATH = "/"; // ★ SEO

// ★ SEO — admin se edit hoga; admin me khaali ho to ye default use hoga
export async function generateMetadata(): Promise<Metadata> {
  const [meta, keywords] = await Promise.all([
    buildMetadata(PATH, {
      title: "Camellia Buildtech | BIM, CAD & 3D Rendering Services",
      description:
        "Camellia Buildtech delivers BIM modeling, CAD drafting, scan to BIM and 3D rendering services for architects, engineers and contractors worldwide.",
      image: heroSlides[0]?.bg ?? null,
      label: "Home",
    }),
    getSeoKeywords("page", PATH), // ★ SEO — primary keyword pehle aata hai
  ]);

  // admin me keywords nahi hain to meta waise hi rahega
  return keywords.length ? { ...meta, keywords } : meta;
}

export default async function HomePage() {
  // ★ SEO — automatic Organization + WebSite schema (admin Schema tab khaali ho to ye lagega)
  const siteUrl = await getSiteUrl();
  const autoSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Camellia Buildtech",
      url: siteUrl,
      logo: `${siteUrl}/camellia-logo.webp`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Camellia Buildtech",
      url: siteUrl,
    },
  ];

  return (
    <SiteShell>
      <SeoJsonLd path={PATH} fallback={autoSchema} /> {/* ★ SEO */}
      <Hero />
      <Stats />
      <Services />
      <HowWeWork />
      <WhyChooseUs />
      <Marquee />
      <Testimonials />
      <News />
      <HomeFaq />
      <ProjectInquiry />
      <Cta />
    </SiteShell>
  );
}