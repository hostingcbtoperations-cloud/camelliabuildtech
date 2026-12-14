/* About Us page content — text / images yahan badlo */

// Dummy images (picsum) — asli images ke URL yahan daal dena
const dummy = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const aboutImages = {
  hero: dummy("camellia-about-hero", 1920, 750),
  overview: dummy("camellia-glass-install", 704, 1240),
  valuesBg: dummy("camellia-values-bg", 1920, 1600),
  testimonialBg: dummy("camellia-steel-frame", 1920, 820),
};

export const breadcrumb = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];

export const overview = {
  tag: "Company Overview",
  title: "Building dreams with transparency, innovation, and trust",
  badgeText: "WE BUILD THE FUTURE • WE BUILD THE FUTURE • ",
  paragraphs: [
    "We are a 100% employee-owned engineering and virtual design firm providing integrated BIM modeling, CAD drafting, and reality capture through a full range of delivery methods.",
    "We excel at projects of all sizes – from single office fit-ups to complex infrastructure programs valued at over $300 million.",
  ],
  blocks: [
    {
      title: "Vision",
      text: "To be a world-class builder of virtual engineering models, empowering AEC visionaries, people, and enduring relationships.",
    },
    {
      title: "Mission",
      text: "To build lasting relationships, create meaningful digital experiences, and help our clients achieve groundbreaking constructability results.",
    },
  ],
  cta: { label: "Meet Our Team", href: "#" },
};

export type ValueIcon = "rocket" | "shield" | "award" | "hardhat";

export interface CoreValue {
  title: string;
  text: string;
  icon: ValueIcon;
}

export const coreValues = {
  tag: "Why Choose Us",
  title: "Our mission is to turn your vision into reality, one project at a time",
  heading: "Core values",
  /** shuru me kaunsa card blue (active) ho — 0 se count */
  defaultActive: 2,
  items: [
    {
      title: "Innovation",
      text: "Consistency ensures success. We see projects through and proactively develop solutions to exceed expectations.",
      icon: "rocket",
    },
    {
      title: "Trust",
      text: "Trust is the cornerstone of successful building projects, and it permeates every aspect of our work.",
      icon: "shield",
    },
    {
      title: "Quality",
      text: "Quality is the cornerstone of our building philosophy, and it is ingrained in every aspect of our construction practices.",
      icon: "award",
    },
    {
      title: "Safety",
      text: "We will never compromise the safety of our people. Our goal is zero incidents and our lost time frequency rate is industry leading.",
      icon: "hardhat",
    },
  ] satisfies CoreValue[],
};

export interface AboutTestimonial {
  /** quote ka text — `mark` wala hissa underline hota hai */
  pre: string;
  mark: string;
  post: string;
  name: string;
  role: string;
}

export const rating = { score: "4.8", stars: 5, count: "12k+" };

export const aboutTestimonials = {
  defaultActive: 1,
  items: [
    {
      pre: "Camellia Buildtech delivered coordinated models on every milestone. Their team caught issues early and kept our ",
      mark: "schedule on track.",
      post: "",
      name: "Ralph Adams",
      role: "Construction Admin",
    },
    {
      pre: "Camellia Buildtech has been more than an engineering partner. All rolled up their sleeves and sought solutions instead of sidestepping ",
      mark: "substantial complications.",
      post: "",
      name: "Charles Clark",
      role: "Assistant Project Manager",
    },
    {
      pre: "Their QA process is thorough and consistent. Every drawing set we received was ",
      mark: "accurate and construction-ready.",
      post: "",
      name: "Chris Brown",
      role: "Quality Specialist",
    },
  ] satisfies AboutTestimonial[],
};
