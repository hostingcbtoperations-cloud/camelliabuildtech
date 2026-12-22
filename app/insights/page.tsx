import type { Metadata } from "next";

import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import InsightsExplorer from "@/components/insights/InsightsExplorer";

import { getBlogs, type Blog } from "@/lib/api/blogs";
import { buildMetadata } from "@/lib/seo"; // ★ SEO
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // ★ SEO

/* ================= CACHE ================= */

export const revalidate = false;

/* ================= SEO ================= */

const PATH = "/insights"; // ★ SEO

// ★ SEO — admin se edit hoga; admin me khaali ho to ye default use hoga
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(PATH, {
    title: "Insights | CAD Drafting Services (CDS)",
    description:
      "Stay updated with our latest projects, BIM & CAD workflows, engineering innovations and insights from CAD Drafting Services (CDS).",
    label: "Insights",
  });
}

/* ================= INSIGHTS PAGE ================= */

export default async function InsightsPage() {
  let blogs: Blog[] = [];
  let error = "";

  try {
    // Server-side cached fetching from blogs_v2
    blogs = await getBlogs();

    console.log("[INSIGHTS] Total blogs:", blogs.length);
  } catch (err) {
    console.error("[INSIGHTS] Blog fetch failed:", err);

    error = "Unable to load articles. Please try again.";
  }

  return (
    <SiteShell>
      <SeoJsonLd path={PATH} /> {/* ★ SEO — admin ka Schema (khaali ho to kuch nahi) */}

      <PageHero
        title="Insights"
        image="/Insights.webp"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
        ]}
        mutedCurrent
      />

      <InsightsExplorer blogs={blogs} error={error} />
    </SiteShell>
  );
}