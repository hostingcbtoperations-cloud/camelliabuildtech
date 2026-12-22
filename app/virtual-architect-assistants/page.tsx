import News from "@/components/home/News";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getVaaContent } from "@/lib/page-content";
import VirtualArchitectAssistantsClient from "./VirtualArchitectAssistantsClient";

export const revalidate = false;

export default async function Page() {
  const content = await getVaaContent();

  return (
    <VirtualArchitectAssistantsClient
      content={content}
      header={<Header />}
      news={<News />}
      footer={<Footer />}
    />
  );
}