import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ScrollTop from "./ScrollTop";
import { getServiceSlugMap } from "@/lib/content/service-redirects";

/** Har page ka common frame: Header + main + Footer */
export default async function SiteShell({ children }: { children: ReactNode }) {
  // admin me badle hue service URLs: { "purana-slug": "naya-slug" }
  const slugMap = await getServiceSlugMap();

  return (
    <>
      <Header slugMap={slugMap} />
      <main>{children}</main>
      <Footer />
      <ScrollTop />
    </>
  );
}