import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import ContactHero from "@/components/contact/sections/ContactHero";
import ContactSection from "@/components/contact/sections/ContactSection";
import ContactMap from "@/components/contact/sections/ContactMap";
import { buildMetadata } from "@/lib/seo"; // ★ SEO
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // ★ SEO

const PATH = "/contact"; // ★ SEO

// ★ SEO — admin se edit hoga; admin me khaali ho to ye default use hoga
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(PATH, {
    title: "Contact Us | Camellia Buildtech",
    description:
      "Reach out to Camellia Buildtech for BIM, CAD and 3D rendering projects. We'll get back to you with clear answers and next steps.",
    label: "Contact",
  });
}

export default function ContactPage() {
  return (
    <SiteShell>
      <SeoJsonLd path={PATH} /> {/* ★ SEO — admin ka Schema (khaali ho to kuch nahi) */}
      <ContactHero />
      <ContactSection />
      <ContactMap />
    </SiteShell>
  );
}