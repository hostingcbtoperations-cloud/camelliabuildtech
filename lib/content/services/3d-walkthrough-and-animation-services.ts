import type { ArchRenderingService } from "./arch-rendering.types";

const IMG = "/images/services/3d-walkthrough-and-animation-services";

export const walkthroughAnimationServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "3d-walkthrough-and-animation-services",

  /* ================= SEO ================= */
  seo: {
    title: "3D Walkthrough & Animation Services",
    description:
      "3D architectural walkthrough and animation services: cinematic flythroughs, interior walkthroughs and 360° tours for developers, architects and marketers.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "3D Walkthrough & Animation Services",
    // TODO: live hero = ManifestBirdView-min.webp — public/ me daal kar path badlein
    image: `/1791221260414_pgfb7.webp`,
    highlight: "Bring Your Project to Life with Cinematic 3D Animation.",
    text: "Convert your architectural design concept to an immersive, filmic experience for clients, investors, and stakeholders. With our 3D walkthrough and animation services, we create a powerful story of your design idea in action without even laying down the first stone.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  // screenshot subtitle (types me field ho to add karo): Cinematic immersion. Unmatched precision. Compelling spatial narratives.
  why: {
    title: "Why Choose Camellia Buildtech for 3D Walkthrough Animation",
    items: [
      {
        title: "Expertise",
        text: "Team led by executives with expertise in architecture and real estate. End-to-end development within the company with no outsourcing to other parties. More than 1,500 projects completed in different development types.",
      },
      {
        title: "Quality",
        text: "4K photorealistic renders with cinematic direction. 16k resolution with realistic textures and lighting. Environmental rendering based on context with urban, natural, and master plan environments.",
      },
      {
        title: "Efficiency",
        text: "Streamlined 5 to 15 business day turnaround. Milestone previews with two review rounds included. One dedicated point of contact from brief to delivery.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "3D Walkthrough & Animation | Portfolio",
    text: "Cinematic 4K architectural walkthroughs, exterior drone flythroughs, and immersive spatial animations.",
    label: "Camellia Cinematic CGI",
    // Same images as the 3D Exterior page (public/render/)
    items: [
      {
        title:
          "Aerial flythrough of modern architectural complex with terraced gardens",
        image: "/1791221272670_q4bq5x.webp",
        span: 4,
      },
      {
        title:
          "Sunset architectural walkthrough showing luxury residential waterfront estate",
        image: "/1791221279639_2kegd8.webp",
        span: 4,
      },
      {
        title:
          "Commercial mixed-use high-rise flyover and urban context visualization",
        image: "/1791221285777_brjaop.webp",
        span: 4,
      },
      {
        title:
          "Smooth camera motion tracking through open luxury penthouse suite",
        image: "/1791221291553_o2bfq.webp",
        span: 3,
      },
      {
        title:
          "Resort style hospitality waterfront animation and swimming pool complex",
        image: "/1791221298014_kiy4q.webp",
        span: 5,
      },
      {
        title:
          "Atmospheric evening twilight walkthrough with illuminated outdoor terrace",
        image: "/1791221304618_e8q0kp.webp",
        span: 4,
      },
      {
        title:
          "Modern glass pavilion architectural animation reflecting on tranquil pool",
        image: "/1791221310814_afcddb.webp",
        span: 4,
      },
      {
        title:
          "Alpine contemporary mountain retreat walkthrough with natural timber finishes",
        image: "/1791221315905_u1b59.webp",
        span: 4,
      },
      {
        title:
          "Villa exterior-to-interior seamless walkthrough tour with pool patio",
        image: "/1791221322084_j8y2zq.webp",
        span: 4,
      },
      {
        title:
          "Photorealistic condominium interior flythrough overlooking urban skyline",
        image: "/1791221328909_smrnfd.webp",
        span: 5,
      },
      {
        title:
          "Plaza level pedestrian movement animation and corporate entrance",
        image: "/1791221334986_xbl6y8.webp",
        span: 2,
      },
      {
        title:
          "Curved contemporary residential facade with morning sunlight motion simulation",
        image: "/1791221340651_33orps.webp",
        span: 5,
      },
    ],
  },

  /* ================= TRUSTED BY ================= */
  trusted: {
    title: "Trusted by",
    logos: [
      { name: "SOM", image: "/logos/Vector.svg" },
      { name: "Harvard University", image: "/logos/XMLID_1_.svg" },
      { name: "Crate & Barrel", image: "/logos/Group.svg" },
      {
        name: "Eigelberger Architecture & Design",
        image: "/logos/Group-2.svg",
      },
      { name: "Sea Breeze", image: "/logos/Vector (1).svg" },
      { name: "OBMI", image: "/logos/Group (1).svg" },
      { name: "Studio.BNA", image: "/logos/Group-1321318659.svg" },
      { name: "UNii", image: "/logos/Group-3.svg" },
      { name: "KZAZ", image: "/logos/Group-1.svg" },
      { name: "Penn", image: "/logos/Group-1321319076.svg" },
      {
        name: "Aretian Urban Analytics and Design",
        image: "/logos/Group-2 (1).svg",
      },
      { name: "Vantage", image: "/logos/Group-4.svg" },
      { name: "Pandiscio Green", image: "/logos/x30_Uf7II.tif.svg" },
      { name: "Landscape Forms", image: "/logos/landscape-forms-logo.svg" },
      { name: "Cityscapes", image: "/logos/Layer-1.svg" },
      { name: "Loftwall", image: "/logos/logo-2.svg" },
      { name: "OneHouse", image: "/logos/p62CAy.tif.svg" },
      { name: "Goddard Littlefair", image: "/logos/Pages.svg" },
    ],
  },

  /* ================= PROJECT PIPELINE ================= */
  pipeline: {
    title: "Our 3D Walkthrough & Animation Process",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Briefing & Asset Collection",
        text: "We collect CAD or BIM files, material palettes and goals, then confirm duration, format and timelines.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Storyboard & Reference",
        text: "Scenes, camera paths, mood and pacing are agreed using a storyboard and references.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Modeling & Camera Draft",
        text: "A clay animation is shared so geometry, movement and timing can be approved.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Materials & Motion Review",
        text: "Preview stills and drafts with materials and lighting are shared for your corrections.",
        image: "/4-preview-1.jpg",
      },
      {
        label: "Final Result",
        heading: "Rendering & Editing",
        text: "Approved scenes are rendered, edited, color graded and delivered with agreed titles and audio.",
        image: "/5-final-1.jpg",
      },
    ],
  },

  /* ================= ABOUT ================= */
  about: {
    title: "Outstanding 3D Walkthrough & Animation Services",
    columns: [
      [
        "What it is",
        "A 3D walkthrough is a tour of a virtual space made with the help of camera movement. As opposed to static imagery that presents an isolated instance of time, animation communicates the tale using the movement within the corridor, scale and flow of the space, and spatial relations, as if one is walking within the space themselves.",
      ],
      [
        "Target audience",
        "Architects, developers, property marketers, interior designers, hotels, and urban planners.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // Same 4 clients as the live site. TODO: add their quotes (optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Michael R.", role: "Real Estate Developer" },
      { name: "David K.", role: "Residential Developer" },
      { name: "Sarah L.", role: "Architecture Firm Principal" },
      { name: "Priya M.", role: "Urban Planner" },
    ],
  },

  /* ================= RELATED SERVICES ================= */
  // Ye section is page ke original par hai — rehne dein. TODO: service-1..4 images public/ me daal kar paths badlein
   related: {
    title: "3D Rendering Services That May Interest You",
    text: "Camellia Buildtech provides a complete ecosystem of architectural visualization services designed to support every phase of design, marketing, and construction.",
    items: [
      {
        title: "3D Exterior Rendering",
        text: "Photorealistic images of the building facade, materials, and site context used for marketing and approval purposes.",
        image: "/Rectangle-7283-1.jpg",
        href: "/services/3d-exterior-rendering-services",
      },
      {
        title: "3D Interior Visualization",
        text: "Interior visualizations that provide a sense of space, materials, and lifestyle, suitable for residential, hospitality, and workplace projects.",
        image: "/3-ai-1.jpg",
        href: "/services/3d-interior-rendering-services",
      },
      {
        title: "3D Floor Plans & Site Plans",
        text: "Easy-to-understand 2D and 3D floor plans that aid customers and other stakeholders in comprehending the design better.",
        image: "/ManifestBirdView-min.webp",
        href: "/services/3d-floor-plan-rendering-services",
      },
      {
        title: "Interactive Virtual Tours",
        text: "Panoramic and web-based virtual tours, walkthroughs, viewers, and an immersive experience to explore at their own pace.",
        image: "/4-preview-1.jpg",
        href: "/services/3d-rendering-services",
      },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality 3D Walkthroughs Matter Today",
    text: "Plots, sections, and walkthrough renders do not truly represent how one experiences being inside a space, yet that very experience is what the buyer or the investor must be able to experience to understand a project.",
    challenge: {
      title: "The challenge",
      text: "Off-plan and remote buyers cannot physically visit the property. Investor presentations require more than just static visuals to raise funds. Contextual knowledge is essential for planning submissions. Property visits are limited or impossible.",
    },
    answer: {
      title: "The answer",
      text: "A professional 3D walk-through creates the walk-through experience of the space. They create a comprehensive mental image unlike static visuals do, and this is the reason behind the success of animated videos over still images when it comes to selling the idea of the project.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Everything you need to know about our 3D walkthrough production process, timeline, and deliverables.",
    items: [
      {
        q: "What is the typical turnaround time for a 3D walkthrough?",
        a: "The turnaround time is between 5 and 15 working days based on the complexity of the project. We provide milestone previews at each critical stage to ensure complete alignment before final rendering.",
      },
      {
        q: "What files do I need to provide to get started?",
        // TODO: verify exact wording on live site (collapsed)
        a: "DWG CAD drawings, BIM models (Revit, ArchiCAD, SketchUp), PDF floor plans, elevations, material specifications, and reference images.",
      },
      {
        q: "What types of projects do you do walkthroughs for?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Housing estates, commercial buildings, hospitality projects, masterplans, interior designs, and product animations.",
      },
      {
        q: "Can I request revisions during production?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We share previews at key steps, with two rounds of revisions for camera movement, lighting, and materials before final rendering.",
      },
      {
        q: "Do I own the final animation file?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. You receive the video files in your chosen formats plus all source materials, with full ownership and no vendor lock-in.",
      },
      {
        q: "Do you offer interactive walkthroughs or VR?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We offer VR-enabled interactive walkthroughs for browsers, mobile devices, and VR headsets.",
      },
      {
        q: "Can you integrate voiceover or music?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Our post-production includes voiceover, sound design, branded titles, and music composition.",
      },
      {
        q: "What distinguishes a high-quality walkthrough from a basic one?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Film-style cinematography, realism, 4K rendering, seamless environment blending, ambient lighting, and pacing that tells a story — not just a technical fly-through.",
      },
    ],
  },

  /* ================= LATEST BLOGS ================= */
  latest: {
    title: "Latest in 3D Walkthrough & Animation",
    text: "Cinematography best practices, pre-sales marketing strategies, and CGI production insights.",
    button: { label: "Explore all blogs", href: "/insights" },
    items: [
      {
        tag: "Real Estate Animation",
        date: "March 20, 2026",
        title:
          "How 3D Walkthrough Animations Drive Off-Plan Conversions & Buyer Confidence",
        text: "Discover how cinematic camera movements, emotional storytelling, and 4K photorealism help developers sell out projects before breaking ground.",
        image: "/service-1.jpg",
        href: "/insights",
      },
      {
        tag: "CGI Production",
        date: "March 10, 2026",
        title:
          "Cinematography in Architectural Animation: Pacing, Camera Paths & Storytelling",
        text: "The technical nuances of choreographing eye-level human walkthroughs versus high-altitude drone flyovers for mixed-use developments.",
        image: "/service-3.jpg",
        href: "/insights",
      },
      {
        tag: "Virtual Reality",
        date: "February 26, 2026",
        title:
          "Interactive VR Tours vs. Cinematic 4K Walkthrough Videos: Choosing the Right Medium",
        text: "Comparing experiential immersion, hardware accessibility, and conversion rates across sales galleries, websites, and investor roadshows.",
        image: "/service-5.jpg",
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Bring Your\nProject to Life?",
    text: "Contact us today to discuss your 3D walkthrough requirements and receive a tailored proposal.",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title:
      "Related 3D Walkthrough & Animation Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for 3D Walkthrough & Animation Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};
