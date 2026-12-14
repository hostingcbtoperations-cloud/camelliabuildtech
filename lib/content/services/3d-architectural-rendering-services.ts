import type { ArchRenderingService } from "./arch-rendering.types";

export const architecturalRenderingServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "architectural-rendering-services",

  /* ================= SEO ================= */
  seo: {
    title: "3D Architectural Rendering Services",
    description: "Photorealistic 3D architectural rendering for architects, builders and marketers: exterior, interior, floor plan, animation and virtual staging.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "3D Architectural Rendering Servicess",
    image: "/1791220100346_2lmr9d.webp",
    highlight: "Bring your designs to life in spectacular fashion - before the first brick is ever placed.",
    text: "Our photorealistic 3D architectural renderings enable architects, builders, and marketers alike to convey their designs and gain approvals while selling out their properties. Whether it's tower exteriors, sanctuaries for interiors, or interactive floor plans, our studio-quality CGI renders get the deal done.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  why: {
    title: "Why Work With Us For Architectural Rendering",
    items: [
      {
        title: "Quality Without Compromise",
        text: "Each render goes through an exhaustive process of multi-level quality assurance – from clay model approval all the way up to color grading. We provide print-quality images, which are gallery-worthy in terms of quality.",
      },
      {
        title: "Dedicated Project Management",
        text: "A single point of contact manages your project from brief to delivery. No chasing, no miscommunication, no dropped context. We keep your team informed at every milestone.",
      },
      {
        title: "Predictable Turnaround",
        text: "We turn creative madness into engineering elegance. With defined scopes, clear timelines, and systematic review checkpoints, you will always know precisely when your assets are arriving.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "Architectural Rendering Portfolio",
    text: "Photorealistic exterior, interior, and floor plan visualizations created for leading architects, developers, and global property agencies.",
    label: "Camellia Architectural CGI",
    // Same images as the 3D Exterior page (public/render/)
        items: [
      {
        title: "Stunning 3D architectural rendering of a futuristic city skyline at sunset",
        image: "/1791220121218_brykss (1).webp",
        span: 4,
      },
      {
        title: "Modern home 3D architectural rendering nestled in a wooded area",
        image: "/1791220197225_q362s.webp",
        span: 4,
      },
      {
        title: "Modern high-rise residential building with balconies and greenery",
        image: "/1791220190551_wjn8hj.webp",
        span: 4,
      },
      {
        title: "Aerial view of a modern campus at sunset",
        image: "/1791220183880_ueguth.webp",
        span: 3,
      },
      {
        title: "Architectural composition with refined materials and modern landscaping",
        image: "/1791220177075_fnztcn.webp",
        span: 5,
      },
      {
        title: "Modern hillside home at sunset showcasing high-quality 3D architectural rendering",
        image: "/1791220170780_v9i8a.webp",
        span: 4,
      },
      {
        title: "Modern glass house over water, minimalist architectural CGI",
        image: "/1791220163816_dg6k0n.webp",
        span: 4,
      },
      {
        title: "Modern mountain home with stone and wood exterior",
        image: "/1791220158199_smah1q.webp",
        span: 4,
      },
      {
        title: "Luxury residence with pool and wooden pergola, Lausanne design",
        image: "/1791220151041_mlioa.webp",
        span: 4,
      },
      {
        title: "Luxury Palm Beach condominiums rendered with 3D architectural rendering",
        image: "/1791220144080_hqtwfo.webp",
        span: 5,
      },
      {
        title: "Modern high-rise residential tower from human eye perspective",
        image: "/1791220138092_ms5fhi.webp",
        span: 2,
      },
      {
        title: "Modern curved facade apartment buildings against clear blue sky",
        image: "/1791220132104_gvv53a.webp",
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
      { name: "Eigelberger Architecture & Design", image: "/logos/Group-2.svg" },
      { name: "Sea Breeze", image: "/logos/Vector (1).svg" },
      { name: "OBMI", image: "/logos/Group (1).svg" },
      { name: "Studio.BNA", image: "/logos/Group-1321318659.svg" },
      { name: "UNii", image: "/logos/Group-3.svg" },
      { name: "KZAZ", image: "/logos/Group-1.svg" },
      { name: "Penn", image: "/logos/Group-1321319076.svg" },
      { name: "Aretian Urban Analytics and Design", image: "/logos/Group-2 (1).svg" },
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
    title: "Your 3D Rendering Project Pipeline",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Briefing & Asset Collection",
        text: "CAD files, reference photos, material palettes, and view lists are collected. Scope, benchmarks, and timelines are locked in.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Mood & Reference",
        text: "We agree on lighting, atmosphere and camera angles using reference images before detailed work begins.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Modeling & Composition",
        text: "The 3D model and camera views are shared as clay renders so geometry and composition can be approved.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Corrections & Review",
        text: "2K previews with materials and lighting are shared for your comments and corrections.",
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
    title: "Outstanding 3D Architectural Renderings",
    columns: [
      [
        "Architectural visualization is the process through which photorealistic images are created out of 3D models by translating technical drawings into visually appealing stories that can relate to non-technical individuals. It bridges the gap between design intent and human emotion, allowing stakeholders to experience a building long before construction begins.",
        "We offer architectural rendering solutions for the full gamut of applications – from planning permits to bidding competitions, pre-sale marketing for residential units, commercial space leasing efforts, and unifying construction teams using one common reference picture. We collaborate with architects looking to convey the intricate details of their designs to clients, developers needing marketing material for potential investors, and property marketers who require listing images.",
      ],
      [
        "Our approach to architectural visualization and 3D modeling of the building is characterized by an obsession with creating absolute reality. Materials of the models look real – wooden boards have the grain, windows reflect light correctly, concrete has the texture. The lighting is done properly – gradual lightening of the morning, bright sunlight of midday, and cozy interior light in the evening. No post-processing manipulations are applied to hide imperfections of the models.",
        "In addition, it should be noted that the process of rendering cannot be standardized. One approach will be chosen for the villa, and the other one will be applied to the commercial skyscraper. Single-family homes have a completely different function from the high-rise apartments.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // Same 7 clients as the live site. TODO: add their quotes (optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Michael Tremblay", role: "Principal Architect, Tremblay + Associates" },
      { name: "Sarah Jenkins", role: "VP of Development, Pinnacle Realty Group" },
      { name: "David Okonkwo", role: "Interior Designer, Studio D" },
      { name: "Elena Vasquez", role: "Marketing Director, Harbor Development" },
      { name: "James O'Brien", role: "Construction Manager, O'Brien Builders" },
      { name: "Priya Mehta", role: "Real Estate Agent, Luxury Estates Network" },
      { name: "Robert Chen", role: "Project Director, Chen & Partners" },
    ],
  },

  /* ================= RELATED SERVICES ================= */
  // Ye section is page ke original par hai — rehne dein. Images aapke public/ ki existing files se.
  related: {
    title: "3D Rendering Services That May Interest You",
    text: "Explore our full spectrum of specialized architectural visualization capabilities, engineered for builders, designers, and marketing leaders.",
    items: [
      {
        title: "3D Exterior Rendering Services",
        text: "Showcase your building in its full context with photorealistic day, dusk, and night views. Perfect for marketing campaigns, investor pitches, and planning approvals.",
        image: "/Rectangle-7283-1.jpg",
        href: "/services/3d-exterior-rendering-services",
      },
      {
        title: "3D Interior Rendering Services",
        text: "Create an environment where the customer will fall in love before entering. Proper lighting, proper materials, and proper arrangements of furniture that settle any design disputes and speed up sales.",
        image: "/1791220630434_vxy61f.webp",
        href: "/services/3d-interior-rendering-services",
      },
      {
        title: "3D Floor Plan Rendering Services",
        text: "Transform flat 2D layouts into vivid, three-dimensional overviews with furniture, finishes, and color schemes. Ideal for leasing, sales, and buyer engagement.",
        image: "/1791220825677_8ubpcf.webp",
        href: "/services/3d-floor-plan-rendering-services",
      },
      {
        title: "3D Animation & Walkthrough Services",
        text: "Take your storytelling further with cinematic flythroughs and 360° panoramic tours that immerse viewers in your design.",
        image: "/ManifestBirdView-min.webp",
        href: "/services/3d-walkthrough-and-animation-services",
      },
      {
        title: "Virtual Staging Services",
        text: "Furnish empty spaces digitally with style-matched furniture and décor — at a fraction of the cost and hassle of physical staging.",
        image: "/4-preview-1.jpg",
        href: "/services/virtual-staging-services",
      },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality 3D Architectural Rendering Matters Today",
    text: "In a competitive real estate and development market, the quality of your visuals is often the deciding factor between a deal won and a deal lost. Photorealistic rendering bridges the gap between a technical drawing and a human decision.",
    challenge: {
      title: "The challenge",
      text: "Buyers, investors, and planning committees cannot visualise unbuilt space from technical drawings alone. Poorly executed CGI looks unconvincing, erodes trust, delays decisions, and ultimately costs you revenue.",
    },
    answer: {
      title: "The answer",
      text: "Photorealistic 3D architectural rendering transforms blueprints into emotionally resonant images. Your audience — regardless of technical background — can feel the space, connect with the design, and commit with confidence.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Everything you need to know about our architectural rendering services, project turnaround, and licensing.",
    items: [
      {
        q: "What kinds of architectural renderings do you offer?",
        a: "We provide architectural renderings in three major groups: 3D Exterior Rendering – photorealistic exterior building views; 3D Interior Rendering – immersive interior views focused on lifestyle presentation; and 3D Floor Plan Rendering – furnished three-dimensional layout visuals. In addition, we provide animation, panoramas, and virtual staging.",
      },
      {
        q: "How much does architectural rendering cost?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Our pricing is flat-rate per project. A standard exterior or interior set starts at about $2,200, with the final cost depending on the number of views, complexity, resolution, and delivery time.",
      },
      {
        q: "What is the typical timeline for a rendering project?",
        // TODO: verify exact wording on live site (collapsed)
        a: "A standard set of 5–10 views takes 5–7 working days after all files are received. Larger projects or animations take 10–15 days, and accelerated delivery is available.",
      },
      {
        q: "Do you offer free revisions?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Every project includes two free checkpoints: one for camera and composition (clay renders), and one for lighting and texture refinement.",
      },
      {
        q: "Do you provide commercial usage rights?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Unrestricted commercial rights are granted upon final delivery and full payment, with no recurring licensing fees.",
      },
      {
        q: "Do you offer VR or 360° panoramic renders?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Interactive 360° panoramas and VR-ready assets are available on request.",
      },
    ],
  },

  /* ================= LATEST BLOGS ================= */
  latest: {
    title: "Latest in Architectural Visualization",
    text: "Industry insights, technical deep-dives, and commercial guidance for architectural practices and developers.",
    button: { label: "Explore all blogs", href: "/insights" },
    items: [
      {
        tag: "Planning & Zoning",
        date: "March 24, 2026",
        title: "How Photorealistic Exterior CGI Accelerates Planning & Municipal Clearances",
        text: "Explore how physically accurate daylight simulation and material fidelity eliminate zoning objections and fast-track commercial approvals.",
        image: "/service-1.jpg",
        href: "/insights",
      },
      {
        tag: "Development ROI",
        date: "March 12, 2026",
        title: "The Commercial ROI of 8K Exterior CGI in High-End Real Estate Pre-Sales",
        text: "Why leading developers invest in emotive twilight and golden-hour architectural renderings to sell out phases prior to groundbreaking.",
        image: "/service-3.jpg",
        href: "/insights",
      },
      {
        tag: "ArchViz Techniques",
        date: "February 28, 2026",
        title: "Mastering Sun Angles & Atmospheric Weather in 3D Architectural Visualization",
        text: "How volumetric coastal fog, low-angle Scandinavian sun, and glass caustics transform standard CAD models into competition-winning visuals.",
        image: "/service-5.jpg",
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Bring Your\nProject to Life?",
    text: "Contact us today for a free consultation and a quote within 24 hours.",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Architectural Rendering Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Architectural Rendering Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};