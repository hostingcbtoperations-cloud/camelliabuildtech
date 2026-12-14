
import type { Metadata } from "next";

import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import InsightsExplorer from "@/components/insights/InsightsExplorer";

import { getBlogs, type Blog } from "@/lib/api/blogs";

/* ================= CACHE ================= */

export const revalidate = 3600;

/* ================= SEO ================= */

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Stay updated with our latest projects, BIM & CAD workflows, engineering innovations and insights.",
};

/* ================= INSIGHTS PAGE ================= */

export default async function InsightsPage() {
  let blogs: Blog[] = [];
  let error = "";

  try {
    // Server-side cached fetching from blogs_v2
    blogs = await getBlogs();

    console.log(
      "[INSIGHTS] Total blogs:",
      blogs.length
    );
  } catch (err) {
    console.error("[INSIGHTS] Blog fetch failed:", err);

    error = "Unable to load articles. Please try again.";
  }

  return (
    <SiteShell>
      <PageHero
        title="Insights"
        image="https://picsum.photos/seed/our-blog-hero/1920/750"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
        ]}
        mutedCurrent
      />

      <InsightsExplorer
        blogs={blogs}
        error={error}
      />
    </SiteShell>
  );
}
