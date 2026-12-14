import type { ArchRenderingService } from "./arch-rendering.types";

const IMG = "/images/services/3d-interior-rendering-services";

export const interiorRenderingServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "3d-interior-rendering-services",

  /* ================= SEO ================= */
  seo: {
    title: "3D Interior Rendering Services",
    description: "Photorealistic 3D interior rendering for designers, architects and developers: living spaces, kitchens, bedrooms, offices and hospitality interiors.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "3D Interior Rendering Services",
    image: `/1791220562466_bjr6w8.webp`,
    highlight: "Transform Your Interior Design Vision into Photorealistic Reality",
    text: "The turnaround depends on the complexity involved, but most projects can be finished within a couple of days. More complicated projects will need more time. In the current visually-based world, the factor that makes a difference between a successful project and an unsuccessful project is its presentation. 3D interior rendering has made communication in architectural design much easier by transforming flat floor plans and material samples into visually impressive images.\n\nInterior renderings can help you find a customer when you are an interior designer and need to sell your designs, whether you are developing apartments, selling residential houses, or promoting a new collection of furniture.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  why: {
    title: "Why Work With Us For 3D Interior Rendering",
    items: [
      {
        title: "Uncompromising Quality",
        text: "We capture every detail about your design, including how natural light interacts with the textures on a wall to how light reflects from the polished floor. Working with art directors and interior designers on our team allows us to approach projects with design in mind as well as the mood it creates.",
      },
      {
        title: "Dedicated Project Management",
        text: "A single point of contact from brief to delivery. We keep your project on track with clear communication, milestone check-ins, and a streamlined workflow that respects your timeline.",
      },
      {
        title: "Predictable Turnaround",
        text: "Interior rendering projects follow a structured schedule with built-in review stages. You know exactly when to expect draft frames and final assets, allowing you to plan your marketing and client presentations with confidence.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "Interior | Rendering Portfolio",
    text: "Photorealistic interior stills and lifestyle visualizations created for leading architects, designers, and global property agencies.",
    label: "Camellia Architectural CGI",
    // TODO: interior portfolio images abhi nahi hain — public me daal kar paths badlein
      items: [
      {
        title: "Photorealistic 3D interior rendering of a luxury modern living room with floor-to-ceiling windows",
        image: "/1791220630434_vxy61f.webp",
        span: 4,
      },
      {
        title: "Contemporary open-concept kitchen and dining interior visualization",
        image: "/1791220637054_qo970r.webp",
        span: 4,
      },
      {
        title: "Bespoke hotel lobby and reception interior with architectural illumination",
        image: "/1791220643079_srribd.webp",
        span: 4,
      },
      {
        title: "Minimalist modern bedroom suite with natural lighting and curated textures",
        image: "/1791220651786_wz8wu7.webp",
        span: 3,
      },
      {
        title: "High-end penthouse interior with marble finishes and custom furniture styling",
        image: "/1791220661657_3yggbh.webp",
        span: 5,
      },
      {
        title: "Atmospheric dining space with warm ambient evening lighting",
        image: "/1791220667539_abene7.webp",
        span: 4,
      },
      {
        title: "Curated hospitality lounge interior with custom joinery and plush seating",
        image: "/1791220676073_lffu8p.webp",
        span: 4,
      },
      {
        title: "Modern duplex living room featuring clean lines and minimalist design",
        image: "/1791220681609_j0gxe.webp",
        span: 4,
      },
      {
        title: "Luxury master bathroom suite with natural stone detailing and soft lighting",
        image: "/1791220689466_o8283.webp",
        span: 4,
      },
      {
        title: "Photorealistic condominium interior rendering overlooking coastal views",
        image: "/1791220696074_s6mcm.webp",
        span: 5,
      },
      {
        title: "Contemporary executive office and collaborative workspace CGI",
        image: "/1791220702641_n56vzt.webp",
        span: 2,
      },
      {
        title: "Warm Scandinavian-inspired residential interior with wood and linen finishes",
        image: "/1791220708563_bfosag.webp",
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
    title: "Your Interior Rendering Project Pipeline",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Briefing & Asset Collection",
        text: "We begin by understanding your project inside out. Share your architectural plans, mood boards, material samples, reference images, and any specific visual goals. The more we know about your vision, the better we can bring it to life.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Mood & Reference",
        text: "Style, color palette, lighting mood and camera angles are agreed using reference images.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Modeling & Composition",
        text: "Room geometry, furniture placement and camera views are shared as clay renders for approval.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Materials & Lighting Review",
        text: "2K previews with finishes, décor and lighting are shared for your comments.",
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
    title: "Outstanding 3D Interior Renderings",
    columns: [
      [
        "3D interior rendering is the art and science of creating photorealistic visualisations of interior spaces that do not yet exist physically—or that require a polished, marketing-ready presentation. Our service serves architects, interior designers, property developers, real estate agents, hospitality brands, and furniture manufacturers who need compelling visuals to communicate design concepts, secure client approval, drive pre-construction sales, and elevate their brand presence.",
      ],
      [
        "Every rendering is an opportunity to tell the story of a space—how it will feel to live, work, or gather there—transforming abstract plans into a vision that clients can see, feel, and believe in.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // Same 7 clients as the live site. TODO: add their quotes (optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Kenrick Hotel", role: "Hospitality Renovation" },
      { name: "Arden at Royal Bay", role: "Mixed-Use Residential, Victoria" },
      { name: "Ashley Wilde Group", role: "Interior & Textiles" },
      { name: "E30TH Development", role: "Vancouver Duplex Development" },
      { name: "The Footstool Workshop", role: "Furniture Brand" },
      { name: "Orla Kiely", role: "Design Brand" },
      { name: "Alexander & James", role: "Furniture & Decor" },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality 3D Interior Rendering Matters Today",
    text: "In today's design and real estate market, client decision-making hinges on visual experience. High-fidelity visuals build trust and accelerate sales.",
    challenge: {
      title: "The challenge",
      text: "Clients and off-plan buyers struggle to imagine unbuilt interiors from flat CAD floor plans alone. Ambiguous or low-quality visuals create doubt, trigger design disputes, delay approvals, and cost you valuable sales momentum.",
    },
    answer: {
      title: "The answer",
      text: "Photorealistic 3D interior rendering removes all guesswork. It showcases exact finishes, custom cabinetry, realistic lighting, and curated furnishings so clients fall in love with the space before construction even begins.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Questions concerning our 3D interior rendering process, deliverables, and turnaround times.",
    items: [
      {
        q: "What types of interior rendering services do you offer?",
        a: "We offer photorealistic still renderings, 360° panoramas, virtual tours, animated walkthroughs, and interactive 3D experiences—across residential, commercial, and hospitality interiors.",
      },
      {
        q: "What is your pricing structure?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We provide project-specific quotes on request, based on the complexity of the space, the number of viewpoints, and the deliverables required.",
      },
      {
        q: "How long does a typical project take?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Standard projects take 2–4 weeks, depending on complexity and volume. Expedited timelines are available for urgent work.",
      },
      {
        q: "Do you offer revisions?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. A draft review stage covers your feedback on composition, lighting, and materials. We recommend finalizing design decisions at this stage to avoid re-rendering costs.",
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
        tag: "Interior CGI",
        date: "March 24, 2026",
        title: "How Photorealistic Interior CGI Accelerates Design Approvals & Client Sign-Off",
        text: "Explore how material fidelity, custom lighting schemes, and photorealistic room styling eliminate client hesitation and rework.",
        image: "/service-1.jpg",
        href: "/insights",
      },
      {
        tag: "Development ROI",
        date: "March 12, 2026",
        title: "The Commercial ROI of Photorealistic Interior Renders in Off-Plan Property Sales",
        text: "Why leading developers and interior studios invest in emotive lifestyle interior visuals to convert buyers before construction begins.",
        image: "/service-3.jpg",
        href: "/insights",
      },
      {
        tag: "ArchViz Techniques",
        date: "February 28, 2026",
        title: "Mastering Natural Daylight & Mood Lighting in 3D Interior Architectural Visualization",
        text: "How morning sunlight, indirect cove lighting, and balanced material shaders make interior visualisations feel authentically livable.",
        image: "/service-5.jpg",
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to visualise\nyour Interior Design?",
    text: "Contact Camellia Buildtech today to discuss your next project.",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related 3D Interior Rendering Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for 3D Interior Rendering Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};