import News from "@/components/home/News";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getVaaContent, readVaaContentFresh } from "@/lib/page-content";
import VirtualArchitectAssistantsClient from "./VirtualArchitectAssistantsClient";

/* Render on every request and read the saved content fresh from Supabase,
   so an admin Save shows on the very next refresh (no stale cache).
   If the fresh read fails, fall back to the cached copy / defaults. */
export const dynamic = "force-dynamic";

async function loadContent() {
  try {
    return (await readVaaContentFresh()).content;
  } catch (e) {
    console.error("[vaa page] fresh read failed, using cache", e instanceof Error ? e.message : e);
    return getVaaContent();
  }
}

export default async function Page() {
  const content = await loadContent();
  return (
    <VirtualArchitectAssistantsClient
      content={content}
      header={<Header />}
      news={<News />}
      footer={<Footer />}
    />
  );
}