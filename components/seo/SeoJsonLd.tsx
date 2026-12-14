import { getPageSchema } from "@/lib/seo";

/**
 * Renders the JSON-LD schema saved in the admin for this page.
 * Put it once in your page template:  <SeoJsonLd path={`/services/${slug}`} />
 * `fallback` = schema to use when the admin field is empty (optional).
 */
export default async function SeoJsonLd({ path, fallback }: { path: string; fallback?: unknown }) {
  const schema = (await getPageSchema(path)) ?? fallback;
  if (!schema) return null;

  const blocks = Array.isArray(schema) ? schema : [schema];
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          // escape "<" so the JSON can never close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
