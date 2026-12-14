import { contactCrumbs, contactImages } from "@/lib/content/contact";
import PageHero from "@/components/ui/PageHero";

export default function ContactHero() {
  return <PageHero title="Contact" image={"809-1920x750.jpg"} crumbs={contactCrumbs} />;
}
