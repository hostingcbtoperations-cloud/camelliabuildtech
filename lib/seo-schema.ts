/* -------------------------------------------------------------------------- */
/*  Automatic JSON-LD for service pages (used when the admin Schema field is   */
/*  empty). Builds Service + BreadcrumbList + FAQPage from your .ts content.   */
/* -------------------------------------------------------------------------- */

type Faq = { q: string; a: string };

export function buildServiceSchema(opts: {
  siteUrl: string;
  path: string;
  name: string;
  description: string;
  image?: string | null;
  faq?: Faq[];
  breadcrumbs?: { label: string; href: string }[];
}) {
  const url = `${opts.siteUrl}${opts.path}`;
  const org = { "@type": "Organization", name: "Camellia Buildtech", url: opts.siteUrl };
  const abs = (u: string) => (/^https?:\/\//i.test(u) ? u : `${opts.siteUrl}${u.startsWith("/") ? u : `/${u}`}`);

  const blocks: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: opts.name,
      description: opts.description,
      url,
      provider: org,
      areaServed: "Worldwide",
      ...(opts.image ? { image: abs(opts.image) } : {}),
    },
  ];

  if (opts.breadcrumbs?.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: opts.breadcrumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: abs(c.href),
      })),
    });
  }

  if (opts.faq?.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: opts.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return blocks;
}

/** Ready-made templates for the admin "Insert template" buttons */
export const SCHEMA_TEMPLATES = {
  Service: (p: { name: string; description: string; url: string }) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.name,
    description: p.description,
    url: p.url,
    provider: { "@type": "Organization", name: "Camellia Buildtech" },
    areaServed: "Worldwide",
  }),
  FAQPage: () => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [{ "@type": "Question", name: "Question?", acceptedAnswer: { "@type": "Answer", text: "Answer." } }],
  }),
  BreadcrumbList: (p: { name: string; url: string; siteUrl: string }) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: p.siteUrl },
      { "@type": "ListItem", position: 2, name: p.name, item: p.url },
    ],
  }),
  Organization: (p: { siteUrl: string }) => ({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Camellia Buildtech",
    url: p.siteUrl,
    logo: `${p.siteUrl}/camellia-logo.webp`,
  }),
} as const;
