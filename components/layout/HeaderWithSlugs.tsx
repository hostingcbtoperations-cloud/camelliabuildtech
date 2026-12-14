import Header from "./Header";
import { getServiceSlugMap } from "@/lib/content/service-redirects";

/* Server wrapper: DB se purana→naya slug map laata hai aur Header ko deta hai */
export default async function HeaderWithSlugs() {
  const slugMap = await getServiceSlugMap();
  return <Header slugMap={slugMap} />;
}