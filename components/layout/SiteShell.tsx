import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ScrollTop from "./ScrollTop";
import ChristmasGift from "./promo/ChristmasGift";
import Snowfall from "./promo/Snowfall";
import SantaSleigh from "./promo/SantaFlight"; // naya file naam (purani SantaSleigh.tsx delete karo)
import ChristmasLoader from "./promo/ChristmasLoader";
import { getServiceSlugMap } from "@/lib/content/service-redirects";
import { PROMO, isPromoLive } from "@/lib/content/promo";

/** Har page ka common frame: Header (Christmas bar iske andar) + main + Footer */
export default async function SiteShell({ children }: { children: ReactNode }) {
  // admin me badle hue service URLs: { "purana-slug": "naya-slug" }
  const slugMap = await getServiceSlugMap();
  // Christmas offer chalu hai? (dates lib/content/promo.ts me)
  const promo = isPromoLive();

  return (
    <>
      {/* Christmas loading intro (site khulte hi / reload pe) */}
      {promo && <ChristmasLoader />}
      <Header slugMap={slugMap} />
      <main>{children}</main>
      <Footer />
      <ScrollTop />
      {promo && <ChristmasGift />}
      {promo && PROMO.snow && <Snowfall />}
      {/* Santa sleigh screen pe udta hai (click -> offer) */}
      {promo && <SantaSleigh />}
    </>
  );
}
