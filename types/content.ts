/* Site content ke types — data files inhi shapes ko follow karti hain. */

export interface Link {
  label: string;
  href: string;
}

/* ----- Header ----- */
export interface MegaGroup {
  title: string;
  href: string;
  links: Link[];
}

export interface MegaCategory {
  title: string;
  href: string;
  groups: MegaGroup[];
}

/* ----- Footer ----- */
export interface FooterColumn {
  title: string;
  links: Link[];
}

export type SocialName = "facebook" | "instagram" | "x" | "linkedin";

/* ----- Home ----- */
export interface HeroSlide {
  tab: string;
  title: string[];
  bg: string;
  cta: Link;
}

export type Stat =
  | { kind: "count"; line1: string; line2: string; count: number; suffix: string; bg: string }
  | { kind: "text"; line1: string; line2: string; text: string; bg: string }
  | { kind: "gap" };

export type ServiceIconName = "bim" | "scan" | "cad" | "render";

export interface Service {
  icon: ServiceIconName;
  name: [string, string];
  text: string;
  bg: string;
  href: string;
}

export interface ProcessStep {
  title: string;
  step: string;
  text: string;
  highlight?: boolean;
}

export interface WhyPanel {
  title: string[];
  text: string;
  bg: string;
}

export interface Testimonial {
  /** quote ka text — `mark` wala hissa underline hota hai */
  pre: string;
  mark: string;
  post: string;
  name: string;
  role: string;
  img: string;
}

export interface Faq {
  q: string;
  a: string;
}

/* ----- Articles (home news + insights) ----- */
export interface Article {
  slug: string;
  cat: string;
  /** ISO date: YYYY-MM-DD */
  date: string;
  title: string;
  excerpt: string;
  img: string;
  href: string;
  /** "7 min read" */
  readTime?: string;
}

export interface FeaturedArticle extends Omit<Article, "date" | "slug"> {
  readTime: string;
  author: string;
}
