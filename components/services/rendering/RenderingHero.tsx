import type { RenderingService } from "@/lib/content/services/types";
import type { Crumb } from "@/components/ui/PageHero";
import ScrollHero from "./ScrollHero";

/** hero content me button nahi hai, isliye yahan (page ke neeche wale CTA jaisa hi) */
const BUTTON = { label: "Request a Quote", href: "/contact" };

/** 3D scroll hero + subtitle + breadcrumb. Title aur subtitle content file se aate hain. */
export default function RenderingHero({ hero, crumbs }: { hero: RenderingService["hero"]; crumbs: Crumb[] }) {
  return <ScrollHero title={hero.title} text={hero.subtitle} button={BUTTON} crumbs={crumbs} />;
}
