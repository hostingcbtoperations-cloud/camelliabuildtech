import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import AboutHero from "@/components/about/sections/AboutHero";
import CompanyOverview from "@/components/about/sections/CompanyOverview";
import CoreValues from "@/components/about/sections/CoreValues";
import AboutTestimonial from "@/components/about/sections/AboutTestimonial";
import { buildMetadata } from "@/lib/seo"; // ★ SEO
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // ★ SEO


const PATH = "/about"; // ★ SEO

// ★ SEO — admin se edit hoga; admin me khaali ho to ye default use hoga
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(PATH, {
    title: "About Us | Camellia Buildtech",
    description:
      "Camellia Buildtech is a 100% employee-owned engineering and virtual design firm providing BIM, CAD and reality capture services.",
    label: "About",
  });
}

export default function AboutPage() {
  return (
    <SiteShell>
      <SeoJsonLd path={PATH} /> {/* ★ SEO — admin ka Schema (khaali ho to kuch nahi) */}
      <AboutHero />
      <CompanyOverview />
      <CoreValues />
      <AboutTestimonial />
    </SiteShell>
  );
}
