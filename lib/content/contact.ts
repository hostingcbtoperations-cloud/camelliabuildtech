/* Contact page content — text yahan badlo */

import { CONTACT } from "./site";

export const contactImages = {
  // dummy — asli banner image ka URL yahan daalo
  hero: "https://picsum.photos/seed/camellia-contact-hero/1920/750",
};

export const contactCrumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
];

export const contactIntro = {
  tag: "Contact Info",
  title: "Feel free to reach out for collaborations or just to say hello!",
  text: "Reach out to our team for questions, support, or guidance. We'll get back to you with clear answers and next steps.",
};

export type ContactIconName = "phone" | "globe" | "mail";

export interface ContactItem {
  icon: ContactIconName;
  label: string;
  value: string;
  href?: string;
  sub?: { label: string; value: string; href: string };
}

export const contactItems: ContactItem[] = [
  {
    icon: "phone",
    label: "Call us",
    value: CONTACT.phone.label,
    href: CONTACT.phone.href,
    sub: { label: "Canada:", value: "+1 (613) 796 2708", href: "tel:+16137962708" },
  },
  { icon: "globe", label: "Head office", value: CONTACT.address },
  { icon: "mail", label: "Need support", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
];

export const countryCodes = [
  { iso: "us", code: "+1", name: "United States" },
  { iso: "ca", code: "+1", name: "Canada" },
  { iso: "gb", code: "+44", name: "United Kingdom" },
  { iso: "au", code: "+61", name: "Australia" },
  { iso: "in", code: "+91", name: "India" },
  { iso: "ae", code: "+971", name: "United Arab Emirates" },
] as const;

export const serviceInterests = [
  "Architectural BIM & Revit Modeling",
  "MEPF BIM Modeling & Coordination",
  "BIM Coordination, Clash Detection & Resolution",
  "Scan-to-BIM & As-Built Modeling",
  "MEPF Shop Drawings & Fabrication Drawings",
  "CAD Drafting Services",
  "Construction Documentation Services",
  "Structural BIM & Revit Modeling",
  "3D Rendering, Visualization & Walkthroughs",
  "Revit Family Creation & BIM Content",
  "Dedicated BIM & VDC Team",
  "4D/5D BIM & Quantity Takeoffs",
  "Other BIM / AEC Services",
] as const;

/** Google Maps embed (head office) */
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`${CONTACT.address}, USA`)}&z=15&output=embed`;
