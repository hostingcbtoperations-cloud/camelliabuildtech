import type { ArchRenderingService } from "./arch-rendering.types";

const IMG = "/images/services/birds-eye-view-services";

export const birdsEyeViewServices: ArchRenderingService = {
  template: "arch-rendering",

  slug: "birds-eye-view-services",

  /* ================= SEO ================= */
  seo: {
    title: "Birds Eye View Services",
    description: "3D bird's eye view rendering for masterplans, townships, campuses and developments: aerial visuals showing layout, access, landscaping and context.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Birds Eye View Services",
    image: "/1791221399002_tjrt4.webp",
    highlight: "See Your Project from a New Perspective",
    text: "Make a difference in the perception of your project by choosing our professional bird's-eye view rendering services. If you are an architect who needs to present the master plan of the project, a developer who wants to launch the pre-sales marketing of the project, or a real estate marketer trying to capture the attention of buyers, then our aerial 3D visualization services will give you the edge you need.",
    button: { label: "Get Estimate", href: "/contact" },
  },

  /* ================= WHY WORK WITH US ================= */
  // screenshot subtitle (types me field ho to add karo): Unmatched site context. High-impact aerial perspectives that close deals.
  why: {
    title: "Why Choose Our Bird's-Eye View Rendering?",
    items: [
      {
        title: "Unmatched Context & Impact",
        text: "Aerial views provide immediate understanding of site context—proximity to transport links, green spaces, neighboring developments, and water features. This big-picture perspective is invaluable for planning approvals and investor presentations.",
      },
      {
        title: "Photorealistic Quality",
        text: "Photorealistic imagery from us comes from the use of industry-standard rendering engines such as V-Ray and Corona, giving you images that seem lifelike for your residential compound or commercial masterplan.",
      },
      {
        title: "Flexible Approaches",
        text: "We offer two distinct methods: Drone-Integrated Rendering for hyper-realism and fast turnaround, or Fully Custom 3D Environments built from the ground up with complete creative control.",
      },
      {
        title: "Predictable Process",
        text: "Our service is based on your CAD drawings, Revit model, PDF site plans, or hand drawings. In our milestone-driven approach, we present the render draft prior to the actual rendering phase to make sure everything is agreed upon ahead of time.",
      },
    ],
  },

  /* ================= PORTFOLIO ================= */
  // span = width out of 12; each row adds up to 12
  portfolio: {
    title: "Bird's-Eye View & Aerial | Portfolio",
    text: "Sweeping high-altitude masterplans, drone composites, and comprehensive site visualizations.",
    label: "Camellia Aerial CGI",
    // TODO: portfolio images public/ me daal kar paths badlein
      items: [
      {
        title: "Aerial masterplan bird's-eye rendering of modern architectural complex with terraced gardens",
        image: "/1791221412778_td43om.webp",
        span: 4,
      },
      {
        title: "Semi-aerial high-rise commercial tower rendering with urban waterfront context",
        image: "/1791221422173_vjfueg.webp",
        span: 4,
      },
      {
        title: "Bird's-eye perspective of coastal resort development with private lagoons and marina",
        image: "/1791221428959_kd0un8.webp",
        span: 4,
      },
      {
        title: "High-angle evening twilight aerial view of hillside residential villas",
        image: "/1791221436240_1ncgcn.webp",
        span: 3,
      },
      {
        title: "Expansive bird's-eye architectural visualization of multi-building community",
        image: "/1791221446922_c13no.webp",
        span: 5,
      },
      {
        title: "High-angle architectural aerial rendering of minimalist lakefront pavilion",
        image: "/1791221452730_5qcqe4.webp",
        span: 4,
      },
      {
        title: "Alpine residential community bird's-eye rendering nestled in natural mountain landscape",
        image: "/1791221460283_lsvzqi.webp",
        span: 4,
      },
      {
        title: "Aerial bird's-eye view of contemporary curved residential buildings with landscaped courtyards",
        image: "/1791221466356_sfrgv.webp",
        span: 4,
      },
      {
        title: "Luxury private estate high-angle view with pool terrace and surrounding estate grounds",
        image: "/1791221473156_5lt4de.webp",
        span: 4,
      },
      {
        title: "Photorealistic aerial perspective of luxury multi-unit residential neighborhood",
        image: "/1791221479512_ry2rin.webp",
        span: 5,
      },
      {
        title: "Plaza level and elevated urban corridor view connecting towers",
        image: "/1791221486174_7l3gad.webp",
        span: 2,
      },
      {
        title: "Comprehensive masterplan zoning and infrastructure aerial view",
        image: "/1791221491484_7vq7qa.webp",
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
    title: "Our Bird's-Eye View Production Pipeline",
    button: { label: "Schedule A Call", href: "/contact" },
    steps: [
      {
        label: "Discovery Stage",
        heading: "Site Data Collection",
        text: "We collect masterplans, CAD files, building massing, landscape plans and aerial or drone references.",
        image: "/1-ds-1.jpg",
      },
      {
        label: "General Feeling",
        heading: "Viewpoint & Mood",
        text: "Camera height, angle, time of day and atmosphere are agreed using reference images.",
        image: "/2-gf-1.jpg",
      },
      {
        label: "AI Reference",
        heading: "Site Modeling & Composition",
        text: "Terrain, buildings, roads and camera views are shared as clay renders for approval.",
        image: "/3-ai-1.jpg",
      },
      {
        label: "Preview 2K",
        heading: "Landscape & Lighting Review",
        text: "2K previews with materials, planting, context and lighting are shared for your comments.",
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
  // screenshot subtitle (types me field ho to add karo): Accuracy from any file format. Client-centric support. Scalable excellence.
  about: {
    title: "What Makes Us a Top Bird's-Eye View Rendering Company?",
    columns: [
      [
        "Accuracy from Any File Format",
        "We work directly from AutoCAD, Revit, SketchUp, Rhino, PDFs, and GIS data. This reduces your team's workload and accelerates production.",
        "Expertise Across Industries",
        "We work with a broad spectrum of clients ranging from architects who have won projects, developers who are starting pre-sales, marketing professionals making an impact with their campaign, and urban planners who require public-oriented visualizations.",
      ],
      [
        "Client-Centric Support",
        "Our project management team operates in the United States time zone. We know about the U.S. real estate market and the particular documentation that goes with approvals.",
        "High-Quality Output, Every Scale",
        "Whether it's a six-unit townhouse or a 200-acre masterplan, every project receives the same rigorous quality review process.",
      ],
    ],
  },

  /* ================= TESTIMONIALS ================= */
  // screenshot subtitle (types me field ho to add karo): Trusted by masterplan developers, architects, and municipal teams.
  // Same 4 clients as the live site. TODO: add their quotes (optional).
  testimonials: {
    title: "what people think about us",
    people: [
      { name: "Marcus Vance", role: "Masterplan Developer, Florida" },
      { name: "Gregory Cole", role: "Commercial Land Brokerage" },
      { name: "Elena Rostova", role: "Senior Partner, Urban Architecture Studio" },
      { name: "Anita Desai", role: "Hospitality Development Director" },
    ],
  },

  /* ================= WHY IT MATTERS ================= */
  matters: {
    title: "Why High-Quality Bird's-Eye Views Increase Sales & Conversions",
    text: "In today's market, buyers and investors act fast. Aerial renderings immediately convey the complete scale, context, and lifestyle value of large developments.",
    challenge: {
      title: "The challenge",
      text: "Ground-level photos and 2D master plans fail to convey the true scale, surrounding amenities, transit access, and natural landscape of expansive multi-acre projects, leaving investors and buyers uncertain.",
    },
    answer: {
      title: "The answer",
      text: "High-resolution bird's-eye and drone-integrated 3D renderings showcase the entire master plan in one breathtaking view. They illustrate community layout, zoning, and neighborhood connectivity, driving rapid pre-sales and institutional investment.",
    },
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Everything you need to know about our aerial 3D rendering process, drone integration, and turnaround times.",
    items: [
      {
        q: "What's the difference between drone-based and fully 3D bird's-eye views?",
        a: "Drone-based renders combine your 3D model with a real photograph of the site, offering realism and speed at a lower cost. A fully 3D scene models everything from the ground up, offering complete creative control over weather, season, and surrounding context, but at a higher price.",
      },
      {
        q: "Which file formats do you accept?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We accept AutoCAD (.dwg), Revit (.rvt), SketchUp (.skp), Rhino (.3dm), PDF, and GIS files. Preliminary site plans and hand-drawn concept sketches are also welcome.",
      },
      {
        q: "How long does a typical project take?",
        // TODO: verify exact wording on live site (collapsed)
        a: "A single bird's-eye view usually takes about 5 to 7 business days, depending on complexity. Urgent projects can be accommodated with expedited turnaround.",
      },
      {
        q: "Do you work with out-of-state or international clients?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We work fully remotely with clients worldwide, and our project management covers U.S., European, and international time zones.",
      },
    ],
  },

  /* ================= LATEST BLOGS ================= */
  latest: {
    title: "Latest in Aerial & Bird's-Eye Visualization",
    text: "Industry insights, masterplanning strategies, and technical deep-dives for aerial architectural visualization.",
    button: { label: "Explore all blogs", href: "/insights" },
    items: [
      {
        tag: "Masterplanning",
        date: "March 22, 2026",
        title: "How Aerial Masterplan Visualizations Accelerate Zoning Approvals & Capital Raising",
        text: "Discover why institutional investors and municipal planning committees prioritize high-altitude bird's-eye perspectives when evaluating phased development proposals.",
        image: "/service-1.jpg",
        href: "/insights",
      },
      {
        tag: "Aerial CGI",
        date: "March 11, 2026",
        title: "Drone Photography Integration vs. Full 3D Digital Environments: A Technical Comparison",
        text: "Examine the trade-offs between compositing 3D architecture into real drone plates versus generating 100% synthetic terrain, foliage, and urban surroundings.",
        image: "/service-3.jpg",
        href: "/insights",
      },
      {
        tag: "Real Estate Marketing",
        date: "February 27, 2026",
        title: "Selling the Lifestyle Beyond the Lot: The Power of Context in Real Estate Pre-Sales",
        text: "How showing transit connections, waterfront adjacency, and green park corridors turns individual building renders into compelling lifestyle destinations.",
        image: "/service-5.jpg",
        href: "/insights",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Elevate\nYour Project?",
    text: "Contact us today to discuss your Birds Eye View rendering needs. Let's bring your vision to life.",
    button: { label: "Request Aerial Quote", href: "/contact" },
  },

  /* ================= RELATED ARTICLES ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Birds Eye View Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Birds Eye View Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};