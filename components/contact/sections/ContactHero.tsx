import { contactCrumbs, contactImages } from "@/lib/content/contact";
import PageHero from "@/components/ui/PageHero";

export default function ContactHero() {
  return <PageHero title="Contact US" image={"contact-us.webp"} crumbs={contactCrumbs} />;
}
