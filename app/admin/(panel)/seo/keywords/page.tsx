import KeywordManager from "../../../../../components/admin/seo/KeywordManager";

export const metadata = { title: "SEO Keywords" };
export const dynamic = "force-dynamic";

export default function SeoKeywordsPage() {
  return <KeywordManager />;
}
