
/* Shared content: header + footer (dono pages) */

import type {
  FooterColumn,
  Link,
  MegaCategory,
  SocialName,
} from "@/types/content";
import { siteImg } from "./assets";

export const CONTACT = {
  phone: { label: "+1 (689) 999 0047", href: "tel:+16899990047" },
  email: "support@camelliabuildtech.com",
  address: "539 W. Commerce St #2580, Dallas, TX 75208",
} as const;

const l = (label: string, href = "#"): Link => ({ label, href });

/* ==========================================================
   Services Mega Menu
   URL: /services/<slug>
   ========================================================== */

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const svc = (slug: string) => `/services/${slug}`;

const item = (label: string, slug = slugify(label)): Link => ({
  label,
  href: svc(slug),
});

const group = (title: string, slug: string, links: Link[]) => ({
  title,
  href: svc(slug),
  links,
});

export const megaMenu: MegaCategory[] = [
  // ==========================================================
  // BIM SERVICES
  // ==========================================================
  {
    title: "BIM Services",
    href: svc("bim-services"),
    groups: [
      group("Architectural BIM Services", "architectural-bim-services", [
        item("PDF to BIM Conversion Services", "pdf-to-bim-conversion-services"),
        item("CAD to BIM Conversion Services", "cad-to-bim-conversion-services"),
        item("Architectural Drawing Documentation", "architectural-drawing-documentation-services"),
        item("Construction Drawings Services", "construction-drawings-services"),
        item("Revit Modeling Services", "revit-modeling-services"),
        item("Revit Family Creation Services", "revit-family-creation-services"),
        item("Architectural Shop Drawings & Details", "architectural-shop-drawings-services"),
      ]),

      group("Structural BIM Services", "structural-bim-services", [
        item("3D Structural BIM Modeling"),
        item("Structural Shop Drawings & Details"),
      ]),

      group("MEP BIM Services", "mep-bim-services", [
        item("MEP BIM Modeling"),
        item("MEP Clash Detection Services"),
        item("MEP Coordination Services"),
        item("MEP Shop Drawing Services"),

        // Updated menu name — existing URL unchanged
        item("MEP Spool Drawing Services", "mep-spool-drawing-services"),

        item("MEP Revit Family Creation Services", "mep-revit-family-creation-services"),
        item("MEP Pre-Bid Estimation Services", "pre-bid-estimation-services"),
      ]),

      group("Façade BIM Services", "facade-bim-services", [
        item("Curtain Wall BIM Modeling Services"),
        item("Structural Glazing BIM Services"),
        item("Cladding & Panel BIM Services"),
        item("Skylight & Canopy BIM Modeling Services"),
        item("Facade Documentation & Coordination Services"),
        item("Facade Shop & Fabrication Drawing Services"),
        item("Facade BOQ & Material Takeoff Services"),
      ]),
    ],
  },

  // ==========================================================
  // SCAN TO BIM SERVICES
  // ==========================================================
  {
    title: "Scan to BIM Services",
    href: svc("scan-to-bim-services"),
    groups: [
      group("Laser Scan & Point Cloud to BIM", "laser-scan-point-cloud-to-bim", [
        item("Point Cloud to BIM Modeling"),
        item("As-Built BIM Modeling"),
        item("BIM for Renovation & Retrofit"),
        item("Heritage & Historic Building BIM"),
        item("BIM Coordination & Clash Detection"),
      ]),

      group("Laser Scan & Point Cloud to CAD", "laser-scan-point-cloud-to-cad", [
        item("Scan to CAD Drafting"),
        item("As-Built CAD Drawing Services"),
      ]),
    ],
  },

  // ==========================================================
  // CAD SERVICES
  // ==========================================================
  {
    title: "CAD Services",
    href: svc("cad-services"),
    groups: [
      group("CAD Drafting Services", "cad-drafting-services", [
        item("Architectural CAD Drafting Services"),
        item("Structural CAD Drafting Services"),
        item("MEP CAD Drafting Services"),
        item("Civil & Site CAD Drafting Services"),
        item("CD Set Drafting Services"),
      ]),

      group("CAD Conversion Services", "cad-conversion-services", [
        item("PDF to CAD Conversion Services"),
        item("Sketch to CAD Conversion Services"),
        item("2D to 3D CAD Conversion Services"),
      ]),
    ],
  },

  // ==========================================================
  // 3D RENDERING SERVICES
  // ==========================================================
  {
    title: "3D Rendering Services",
    href: svc("3d-rendering-services"),
    groups: [
      group("Architectural Rendering Services", "architectural-rendering-services", [
        item("3D Exterior Rendering Services"),
        item("3D Interior Rendering Services"),
        item("3D Floor Plan Rendering Services"),
      ]),

      group("Architectural Walkthrough", "architectural-walkthrough-services", [
        item("3D Walkthrough & Animation Services"),
        item("Birds Eye View Services"),
      ]),
    ],
  },
];

// ==========================================================
// ALL SERVICE LINKS
// Sitemap / Service Pages
// ==========================================================

export const allServiceLinks: Link[] = megaMenu.flatMap((cat) => [
  { label: cat.title, href: cat.href },
  ...cat.groups.flatMap((g) => [
    { label: g.title, href: g.href },
    ...g.links,
  ]),
]);

// ==========================================================
// HEADER NAVIGATION
// ==========================================================

export const navLinks: Link[] = [
  l("Insights", "/insights"),
  l("About Us", "/about"),
  l("Contact", "/contact"),
];

// ==========================================================
// FOOTER COLUMNS
// ==========================================================

export const footerColumns: FooterColumn[] = [
  {
    title: "Our Services",
    links: [
      item("BIM Services", "bim-services"),
      item("Scan to BIM Services", "scan-to-bim-services"),
      item("CAD Services", "cad-services"),
      item("3D Rendering Services", "3d-rendering-services"),
      l("Virtual Architect Assistants"),
      l("All Capabilities", "/services"),
    ],
  },
  {
    title: "Key Solutions",
    links: [
      item("Architectural BIM", "architectural-bim-services"),
      item("Structural BIM", "structural-bim-services"),
      item("MEP BIM Services", "mep-bim-services"),
      item("Façade BIM Services", "facade-bim-services"),
      item("Revit-Based Services", "revit-modeling-services"),
      item("CAD-Based Services", "cad-services"),
    ],
  },
  {
    title: "Company",
    links: [
      l("About Us", "/about"),
      l("How We Work"),
      l("Our Portfolio"),
      l("News & Insights", "/insights"),
      l("Contact Us", "/contact"),
      l("HTML Sitemap"),
    ],
  },
];

// ==========================================================
// SOCIAL MEDIA LINKS
// ==========================================================

export const socials: {
  name: SocialName;
  label: string;
  href: string;
}[] = [
  { name: "facebook", label: "Facebook", href: "#" },
  { name: "instagram", label: "Instagram", href: "#" },
  { name: "x", label: "X", href: "#" },
  { name: "linkedin", label: "LinkedIn", href: "#" },
];

// ==========================================================
// LEGAL LINKS
// ==========================================================

export const legalLinks: Link[] = [
  "Privacy Policy",
  "Terms of Service",
  "Cookie Preferences",
].map((x) => l(x));

// ==========================================================
// FOOTER BACKGROUND IMAGE
// ==========================================================

export const footerStrips = siteImg(
  "global_footer_strips/1791290730886_xmxqjm.png"
);
