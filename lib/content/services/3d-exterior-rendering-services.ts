import type { ArchRenderingService } from "./arch-rendering.types";

export const exteriorRenderingServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "3d-exterior-rendering-services",

  /* ================= SEO ================= */
  seo: {
    title: "3D Exterior Rendering Services",
    description: "Photorealistic 3D exterior rendering for architects, builders and developers: day, dusk and night views with accurate materials, landscaping and context.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "3D Exterior Rendering Services",
    image: `/1791287813482_qupa5.webp`,
    highlight: "Bring Your Architectural Vision to Life with Photorealistic Exterior Renderings",
    text: "Your project deserves more than flat drawings and blueprints. It deserves a powerful visual story that captures every detail—from the texture of the façade to the play of natural light across the building's surface. At Camellia Buildtech, we transform architectural concepts into stunning, lifelike exterior renderings that help you sell, secure approvals, and communicate your vision with clarity and impact.\n\nIf you're an architect making a presentation before a planning board, a developer looking to market pre-construction units, or a real estate firm planning a marketing campaign, we can help with 3D exterior renderings that look realistic and make decisions.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  why: {
    title: "Why Work With Us For 3D Exterior Rendering",
    items: [
      {
        title: "Uncompromising Quality",
        text: "Our exteriors renderings attain photorealistic accuracy by taking care of details relating to materiality, lighting, and surroundings. In our exterior renderings, we do not just rely on general images; we produce images that depict how the completed building will look in its true surroundings.",
      },
      {
        title: "Dedicated Project Management",
        text: "Each one of your projects is given an individual Project Manager that acts as your main source of contact during the entire process of work. He or she controls all our art team, sets deadlines, and communicates with you properly, so you do not have to guess what we will offer you next.",
      },
      {
        title: "Reliable Turnaround Times",
        text: "Our efficient service is geared towards timely delivery without compromising on quality. It is well known that development and marketing processes require speed, and we ensure that our process reflects that. Projects are normally done within a matter of business days.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "Exterior | Rendering Portfolio",
    text: "Photorealistic exterior stills and masterplan visualizations created for leading architects, developers, and global property agencies.",
    label: "Camellia Architectural CGI",
    items: [
      {
        title: "Stunning 3D exterior rendering of a futuristic city skyline at sunset",
        image: "/render/1791220509020_i0nps.webp",
        span: 4,
      },
      {
        title: "Modern home 3D exterior rendering nestled in a wooded area",
        image: "/render/1791220515364_mdfqx.webp",
        span: 4,
      },
      {
        title: "Modern high-rise residential building with balconies and greenery",
        image: "/render/1791220522844_sj2r84.webp",
        span: 4,
      },
      {
        title: "Aerial view of a modern campus at sunset",
        // TODO: 1791220411520_fqelmo.webp public/render me nahi hai — download karke daal dein
        image: "/render/1791220411520_fqelmo.webp",
        span: 3,
      },
      {
        title: "Architectural composition with refined materials and modern landscaping",
        image: "/render/1791220417963_3okceh.webp",
        span: 5,
      },
      {
        title: "Modern hillside home at sunset showcasing high-quality 3D exterior rendering",
        image: "/render/1791220424288_hhj51m.webp",
        span: 4,
      },
      {
        title: "Modern glass house over water, minimalist architectural CGI",
        image: "/render/1791220430876_c2jlbr.webp",
        span: 4,
      },
      {
        title: "Modern mountain home with stone and wood exterior",
        image: "/render/1791220437404_is8rzs.webp",
        span: 4,
      },
      {
        title: "Luxury residence with pool and wooden pergola, Lausanne design",
        image: "/render/1791220444214_vc0i3.webp",
        span: 4,
      },
      {
        title: "Luxury Palm Beach condominiums rendered with 3D exterior rendering",
        image: "/render/1791220450225_0vje1.webp",
        span: 5,
      },
      {
        title: "Modern high-rise residential tower from human eye perspective",
        image: "/render/1791220457392_9pzfojq.webp",
        span: 2,
      },
      {
        title: "Modern curved facade apartment buildings against clear blue sky",
        image: "/render/1791220462820_1rh2ic.webp",
        span: 5,
      },
    ],
  },

  /* ================= TRUSTED BY ================= */
  trusted: {
    title: "Trusted by",
    logos: [
      // Row 1
      { name: "SOM", image: "/logos/Vector.svg" },
      { name: "Harvard University", image: "/logos/XMLID_1_.svg" },
      { name: "Crate & Barrel", image: "/logos/Group.svg" },
      { name: "Eigelberger Architecture & Design", image: "/logos/Group-2.svg" },
      // Row 2
      { name: "Sea Breeze", image: "/logos/Vector (1).svg" },
      { name: "OBMI", image: "/logos/Group (1).svg" },
      { name: "Studio.BNA", image: "/logos/Group-1321318659.svg" },
      { name: "UNii", image: "/logos/Group-3.svg" },
      { name: "KZAZ", image: "/logos/Group-1.svg" },
      // Row 3
      { name: "Penn", image: "/logos/Group-1321319076.svg" },
      { name: "Aretian Urban Analytics and Design", image: "/logos/Group-2 (1).svg" },
      { name: "Vantage", image: "/logos/Group-4.svg" },
      { name: "Pandiscio Green", image: "/logos/x30_Uf7II.tif.svg" },
      { name: "Landscape Forms", image: "/logos/landscape-forms-logo.svg" },
      // Row 4
      { name: "Cityscapes", image: "/logos/Layer-1.svg" },
      { name: "Loftwall", image: "/logos/logo-2.svg" },
      { name: "OneHouse", image: "/logos/p62CAy.tif.svg" },
      { name: "Goddard Littlefair", image: "/logos/Pages.svg" },
    ],
  },

  /* ================= PROJECT PIPELINE ================= */
  pipeline: {
    title: "Your 3D Rendering Project Pipeline",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Briefing & Asset Collection",
        text: "We review your project materials, define goals, align on expectations, and assign your dedicated team. A clear timeline is established from day one.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Mood & Reference",
        text: "Time of day, weather, landscaping style and camera angles are agreed using reference images.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Modeling & Composition",
        text: "The building, site and camera views are shared as clay renders for geometry and composition approval.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Materials & Lighting Review",
        text: "2K previews with materials, planting and lighting are shared for your comments.",
        image: "/4-preview-1.jpg",
      },
      {
        label: "Final Result",
        heading: "Final Delivery",
        text: "Approved views are rendered at full resolution, color graded and delivered in your required formats.",
        image: "/5-final-1.jpg",
      },
    ],
  },

  /* ================= ABOUT ================= */
  about: {
    title: "Outstanding 3D Exterior Renderings",
    columns: [
      [
        "The 3D exterior renderings refer to the creation of realistic and computer generated pictures of the building's exterior even before any actual construction takes place. It is not just limited to mere elevation but includes the complete environment of the structure.",
        "Our exterior rendering services are designed for:",
        "Architects – Describe design concepts, assist in designing review applications, and convey design ideas to clients clearly.",
        "Property Developers – Market pre-sale units, secure investor commitments, and create compelling offering memorandums.",
      ],
      [
        "Real Estate Teams – Create sales displays, make leasing pamphlets, and market through the use of hero imagery.",
        "Hospitality Brands – Showcase arrival experiences, pool decks, and resort features to stakeholders prior to groundbreaking.",
        "We create images that help stakeholders understand the project quickly and consistently, reducing costly misunderstandings and accelerating the path from concept to approval.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // Same 4 clients as the live site. TODO: paste their full quotes from the live page (quote is optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Architecture Firm Client", role: "Client" },
      { name: "Vantage Client", role: "Client" },
      { name: "Residential Developer", role: "Client" },
      { name: "Laura Mitchell", role: "Architect" },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality 3D Exterior Rendering Matters Today",
    text: "In today's competitive real estate and development market, exterior renderings are essential to communicate architectural vision and secure stakeholder buy-in.",
    challenge: {
      title: "The challenge",
      text: "Developments depending solely on 2D blueprints and elevation drawings face constant friction. Clients struggle to visualize the finished building, investors demand clear vision before funding, and municipal planning boards require precise depictions of massing, setbacks, and streetscape impact.",
    },
    answer: {
      title: "The answer",
      text: "Studio-grade 3D exterior rendering brings architectural designs to life with accurate materials, physically-based lighting, and rich contextual landscaping. It bridges the gap between blueprints and reality, helping you win approvals, pre-sell units, and secure financing faster.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Questions concerning our 3D exterior rendering process, deliverables, and turnaround times.",
    items: [
      {
        q: "What exterior rendering service types do you offer?",
        a: "We render residential, multifamily, commercial, hospitality, mixed-used, and luxury buildings, as well as bird's eye views and exterior animations.",
      },
      {
        q: "How much do exterior rendering services cost?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Pricing depends on the size, complexity, and number of views. Projects start at $2,200+, and we provide a custom quote for every project.",
      },
      {
        q: "How long does a typical exterior rendering project take?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Most projects are completed within a few business days. More complex projects may take longer.",
      },
      {
        q: "What files do I need to provide?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Blueprints, CAD drawings, PDFs, sketches, or basic floor plans. For exteriors, please also share location details, façade materials, and mood references.",
      },
    ],
  },

  /* ================= LATEST BLOGS ================= */
  latest: {
    title: "Latest in Architectural Visualization",
    text: "Industry insights, technical deep-dives, and commercial guidance for architectural practices and developers.",
    button: { label: "Explore all news", href: "/insights" },
    items: [
      {
        tag: "Planning & Zoning",
        date: "March 24, 2026",
        title: "How Photorealistic Exterior CGI Accelerates Planning & Municipal Clearances",
        text: "Explore how physically accurate daylight simulation and material fidelity eliminate zoning objections and fast-track commercial approvals.",
        image: `/service-1.jpg`,
        href: "/insights",
      },
      {
        tag: "Development ROI",
        date: "March 12, 2026",
        title: "The Commercial ROI of 8K Exterior CGI in High-End Real Estate Pre-Sales",
        text: "Why leading developers invest in emotive twilight and golden-hour architectural renderings to sell out phases prior to groundbreaking.",
        image: `/service-3.jpg`,
        href: "/insights",
      },
      {
        tag: "ArchViz Techniques",
        date: "February 28, 2026",
        title: "Mastering Sun Angles & Atmospheric Weather in 3D Architectural Visualization",
        text: "How volumetric coastal fog, low-angle Scandinavian sun, and glass caustics transform standard CAD models into competition-winning visuals.",
        image: `/service-5.jpg`,
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to See Your\nProject Come to Life?",
    text: "Contact Camellia Buildtech today for a free consultation and custom quote.",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related 3D Exterior Rendering Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for 3D Exterior Rendering Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};