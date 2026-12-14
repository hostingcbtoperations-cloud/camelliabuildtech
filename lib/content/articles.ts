/* Articles — ek hi source: Home "Latest News" aur Insights page dono yahi use karte hain */

import type { Article, FeaturedArticle } from "@/types/content";
import { blogImg } from "./assets";

// NOTE: abhi sirf 3 cover images thi, isliye repeat ho rahi hain — har article ka asli cover `img` me daalo.
const COVER_CAD = blogImg("1794903470442-1nufva.webp");
const COVER_POINT_CLOUD = blogImg("1792749145929-mg75a.webp");
const COVER_MEP = blogImg("1792664247183-c5ygsd.webp");

export const categories = [
  "All",
  "BIM Services",
  "Scan to BIM Services",
  "CAD Services",
  "3D Rendering Services",
  "Engineering & Tech",
  "Architectural Design",
  "Architectural CAD Drafting Services",
  "Point Cloud to BIM Modeling",
  "MEP BIM Modeling",
  "Architectural BIM Services",
  "MEP Shop Drawing Services",
  "MEP Coordination Services",
  "MEP BIM Services",
  "Structural BIM Services",
  "CD Set Drafting Services",
  "Spool Drawing Services",
  "Revit Modeling",
  "Sustainable Development",
  "Company & Industry News",
  "Architectural Drawing Documentation",
  "MEP Clash Detection Services",
  "CAD to BIM Conversion Services",
] as const;

export type Category = (typeof categories)[number];

export const featuredArticle: FeaturedArticle = {
  cat: "Architectural CAD Drafting Services",
  readTime: "8 min read",
  title: "How to Evaluate an Architectural CAD Drafting Service Provider: 10 Vetting Criteria Before You Sign",
  excerpt:
    "Evaluate architectural CAD drafting providers based on technical expertise, quality controls, communication, security, pricing, and delivery reliability.",
  author: "Camellia Editorial Team",
  img: COVER_CAD,
  href: "#",
};

type ArticleInput = Omit<Article, "href" | "slug"> & { slug?: string; href?: string };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const raw: ArticleInput[] = [
  {
    slug: "how-to-evaluate-an-architectural-cad-drafting-service-provider",
    cat: "Architectural CAD Drafting Services",
    date: "2026-11-18",
    readTime: "6 min read",
    title: "How to Evaluate an Architectural CAD Drafting Service Provider: 10 Vetting Criteria Before You Sign",
    excerpt:
      "Evaluate architectural CAD drafting providers based on technical expertise, quality controls, communication, security, pricing, and delivery reliability.",
    img: COVER_CAD,
  },
  {
    slug: "custom-retail-display-casework",
    cat: "BIM Services",
    date: "2026-10-13",
    readTime: "8 min read",
    title: "Custom Retail Display Casework: Drafting High-Traffic Joinery with Integrated Power",
    excerpt: "Design durable retail casework with coordinated shop drawings, BIM integration, and MEP planning to prevent costly rework.",
    img: COVER_CAD,
  },
  {
    slug: "detailing-custom-reception-desks",
    cat: "Architectural BIM Services",
    date: "2026-10-09",
    readTime: "10 min read",
    title: "Detailing Custom Reception Desks: Structural Steel Framing to Finish Callouts",
    excerpt:
      "Detail reception desks with precision using structural BIM, ADA compliance, electrical coordination, finish schedules, and fabrication-ready documentation.",
    img: COVER_MEP,
  },
  {
    slug: "architectural-cad-drafting-services-pricing",
    cat: "Architectural CAD Drafting Services",
    date: "2026-11-17",
    readTime: "10 min read",
    title: "Architectural CAD Drafting Services Pricing: A 2026 Market Benchmark (US/UK/Offshore Comparison)",
    excerpt: "Compare 2026 CAD drafting and BIM modeling costs across US, UK, and offshore providers to budget effectively.",
    img: COVER_CAD,
  },
  {
    slug: "what-should-architectural-cad-drafting-services-deliver",
    cat: "Architectural CAD Drafting Services",
    date: "2026-11-16",
    readTime: "7 min read",
    title: "What Should Architectural CAD Drafting Services Deliver? A Complete Checklist from Floor Plans to Permit Sets",
    excerpt:
      "A practical checklist for evaluating architectural CAD drafting deliverables, BIM models, construction documentation, and permit-ready drawing sets.",
    img: COVER_CAD,
  },
  {
    slug: "keep-your-cad-system-fast",
    cat: "Point Cloud to BIM Modeling",
    date: "2026-10-23",
    readTime: "5 min read",
    title: "Keep Your CAD System Fast: A Guide to Handling Huge Point Cloud Files",
    excerpt: "Optimize point clouds for faster Scan to BIM workflows, responsive Revit models, accurate modeling, and efficient delivery.",
    img: COVER_POINT_CLOUD,
  },
  {
    slug: "understanding-mep-drafting-standards",
    cat: "MEP BIM Modeling",
    date: "2026-10-22",
    readTime: "7 min read",
    title: "Understanding Mechanical, Electrical & Plumbing Drafting Standards",
    excerpt:
      "MEP drafting standards improve drawing consistency, BIM coordination, clash detection, constructability, and code-ready documentation.",
    img: COVER_MEP,
  },
  {
    slug: "from-raw-scan-data-to-structured-revit-models",
    cat: "Scan to BIM Services",
    date: "2026-10-21",
    readTime: "5 min read",
    title: "From Raw Scan Data to Structured Revit Models: A Practical Walkthrough",
    excerpt: "Scan to BIM transforms point cloud data into accurate Revit models for renovation, coordination, and asset management.",
    img: COVER_POINT_CLOUD,
  },
  {
    slug: "organizing-finish-schedules",
    cat: "Architectural BIM Services",
    date: "2026-10-20",
    readTime: "6 min read",
    title: "Organizing Finish Schedules for 100,000+ Sq. Ft. Commercial Fit-Out Projects",
    excerpt:
      "Manage large commercial fit-out finish schedules with BIM coordination, accurate documentation, strict version control, and reliable QA/QC.",
    img: COVER_CAD,
  },
  {
    slug: "preprocessing-point-clouds",
    cat: "Point Cloud to BIM Modeling",
    date: "2026-10-19",
    readTime: "6 min read",
    title: "Preprocessing Point Clouds: Cleaning Noise and Redundant Data Effectively",
    excerpt: "Clean point clouds improve Scan to BIM accuracy, reduce modelling time, optimise files, and support reliable BIM deliverables.",
    img: COVER_POINT_CLOUD,
  },
  {
    cat: "MEP Shop Drawing Services",
    date: "2026-10-18",
    title: "Types of MEP Shop Drawings Used in Construction",
    excerpt: "An overview of ductwork, piping, electrical, and plumbing shop drawings and how each one supports fabrication and installation.",
    img: COVER_MEP,
  },
  {
    cat: "Scan to BIM Services",
    date: "2026-10-15",
    title: "Managing Multi-Sensor Data Fusion: Combining Drone, Mobile, and TLS Scans",
    excerpt: "Merge aerial, mobile, and terrestrial laser scans into one accurate, registered dataset ready for BIM modeling.",
    img: COVER_POINT_CLOUD,
  },
  {
    cat: "MEP Coordination Services",
    date: "2026-10-12",
    title: "MEP BIM Coordination Checklist for Commercial Projects",
    excerpt: "A step-by-step coordination checklist to resolve clashes early and keep MEP trades aligned through construction.",
    img: COVER_MEP,
  },
  {
    cat: "Structural BIM Services",
    date: "2026-10-08",
    title: "Structural BIM Modeling: From Design Intent to Fabrication-Ready Models",
    excerpt: "How LOD-driven structural models connect engineering design, steel detailing, and on-site construction.",
    img: COVER_CAD,
  },
  {
    cat: "CAD to BIM Conversion Services",
    date: "2026-05-31",
    title: "How CAD to BIM Conversion Helps Architectural Studios Deliver Faster Construction Documentation",
    excerpt:
      "Architectural BIM services help studios accelerate construction documentation, improve coordination, reduce errors, and scale production efficiently.",
    img: COVER_CAD,
  },
];

export const articles: Article[] = raw.map((a) => ({ ...a, slug: a.slug ?? slugify(a.title), href: a.href ?? "#" }));

/** Home page "Read the Latest News" me dikhne wale articles */
export const homeNewsSlugs = [
  "what-should-architectural-cad-drafting-services-deliver",
  "keep-your-cad-system-fast",
  "understanding-mep-drafting-standards",
];

export const getArticlesBySlug = (slugs: string[]): Article[] =>
  slugs.map((s) => articles.find((a) => a.slug === s)).filter((a): a is Article => Boolean(a));
