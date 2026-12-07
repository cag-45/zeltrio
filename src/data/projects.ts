import type { SampleProject } from "@/types";

export const realClientProjects: SampleProject[] = [
  {
    id: "vr-fresh-creamery",
    slug: "vr-fresh-creamery",
    label: "Live Client Delivery",
    category: "web-crm",
    categoryLabel: "Web Dev & CRM Automation",
    client: "VR Fresh Creamery",
    niche: "Artisanal Food & Event Catering",
    title: "Direct-to-Consumer Storefront & WhatsApp CRM Catering Automation",
    summary:
      "Production website and automated CRM lead-routing pipeline for an artisanal 0%-added-sugar fresh cream gelato parlour in Hyderabad—combining flavour discovery, a live bulk party-tub estimator, and instant WhatsApp CRM dispatch.",
    challenge:
      "Local food & catering inquiries arrived piecemeal across phone calls and manual messages. Event planners had no instant way to calculate 5-litre tub quantities or send structured party orders without back-and-forth calls.",
    solution:
      "Engineered a responsive storefront featuring interactive flavour showcases (Mulberry Delight, Tender Coconut Malai, Pink Guava, Fresh Sitaphal), a live 15–300+ guest catering estimator, and automated WhatsApp & CRM inquiry routing that logs customer flavour selections and headcount directly to the operations desk.",
    deliverables: [
      "Custom storefront with signature flavour & 5L tub showcase",
      "Interactive guest-count catering estimator (15 to 300+ guests)",
      "Real-time WhatsApp & CRM inquiry workflow automation",
      "Local SEO metadata, Google Maps integration & mobile speed tuning",
    ],
    measuredSpecs: [
      { metric: "Scope", value: "Web + CRM Flow" },
      { metric: "Order Routing", value: "Instant WhatsApp" },
      { metric: "Catering Tool", value: "15–300+ Guests" },
      { metric: "Platform", value: "Live Production" },
    ],
    stack: ["Next.js", "TypeScript", "WhatsApp CRM Flow", "n8n Automation", "Local SEO"],
    imagePath: "/images/project-vrfresh.png",
    imageAlt:
      "VR Fresh Creamery live production website showing fresh cream gelato flavours and WhatsApp CRM order integration",
    liveUrl: "https://www.vrfreshcreamery.co.in",
    browserHost: "www.vrfreshcreamery.co.in",
  },
  {
    id: "silver-speciality-coffee",
    slug: "silver-speciality-coffee",
    label: "Live Client Design",
    category: "design",
    categoryLabel: "Website Design",
    client: "SILVER Specialty Coffee",
    niche: "Hospitality & Specialty Cafe",
    title: "Minimalist Editorial Cafe Website & Categorized Seasonal Menu",
    summary:
      "Editorial website design crafted for a signature specialty coffee house in Jubilee Hills, Hyderabad—translating calm architectural concrete interiors into a serene digital experience with a 6-category menu and instant visitor actions.",
    challenge:
      "Hospitality brands often suffer from cluttered PDF menus and bloated booking templates that fail to convey their physical space and slow down mobile guests searching for directions or menu pricing.",
    solution:
      "Designed a restrained, editorial off-white and deep olive visual system highlighting Silver's ambience photography, quick-action bar (Directions, Call, Menu, Reviews, Share), 6-category beverage & kitchen menu, and multi-platform review credibility (Swiggy, Zomato, Justdial, Google).",
    deliverables: [
      "Bespoke editorial typography & color system matching cafe ambience",
      "6-category structured digital menu (Espresso, Cold Brew, Pour Overs, Teas)",
      "One-tap mobile action bar (Directions, Call, Menu, Reviews)",
      "Curated ambience gallery & multi-platform rating integration",
    ],
    measuredSpecs: [
      { metric: "Focus", value: "Editorial UI/UX" },
      { metric: "Menu Structure", value: "6 Categories" },
      { metric: "Mobile Actions", value: "1-Tap Call / Map" },
      { metric: "Status", value: "Live Production" },
    ],
    stack: ["Editorial UI Design", "Responsive Layout", "Menu Architecture", "Local Discovery"],
    imagePath: "/images/project-silvercoffee.png",
    imageAlt:
      "SILVER Specialty Coffee Jubilee Hills editorial website design showcasing minimal typography and cafe actions",
    liveUrl: "https://silverspecialitycoffee.lovable.app/",
    browserHost: "silverspecialitycoffee.lovable.app",
  },
  {
    id: "flexrank-platform",
    slug: "flexrank-platform",
    label: "Zeltrio Proprietary Build",
    category: "platform",
    categoryLabel: "Custom-Built Platform",
    client: "FlexRank",
    niche: "Creator Economy & Real-Time Web App",
    title: "Real-Time Competitive YouTube Creator Leaderboard & Bidding Platform",
    summary:
      "Custom full-stack web platform engineered in-house by Zeltrio—featuring live WebSocket leaderboard telemetry (<120ms broadcast sync), YouTube Data API v3 channel indexing, Google OAuth creator claiming with 50% revenue share, and dual USD/INR Flex Credits pricing.",
    challenge:
      "Building a transparent, real-time creator ranking arena required sub-second state synchronization across 15 category verticals, cryptographic verification badges, automated YouTube channel ingestion, and multi-currency pricing clarity.",
    solution:
      "Architected an end-to-end Next.js & TypeScript platform integrating real-time WebSocket telemetry, YouTube Data API v3 search & indexing, Google OAuth verification for creators, interactive 3D holographic collector badges with SVG embeds, and a dynamic USD/INR credit economy.",
    deliverables: [
      "Full-stack custom platform with <120ms real-time WebSocket sync",
      "YouTube Data API v3 channel search & instant vertical indexing",
      "Google OAuth creator verification & 50% revenue-share dashboard",
      "15 category arenas & interactive flippable 3D collector badge system",
    ],
    measuredSpecs: [
      { metric: "Broadcast Sync", value: "< 120ms Telemetry" },
      { metric: "Category Arenas", value: "15 Verticals" },
      { metric: "Creator Split", value: "50% Rev Share" },
      { metric: "Architecture", value: "Custom Full-Stack" },
    ],
    stack: ["Next.js", "TypeScript", "WebSockets", "YouTube API v3", "Google OAuth"],
    imagePath: "/images/project-flexrank.png",
    imageAlt:
      "FlexRank custom-built real-time YouTube creator leaderboard platform built by Zeltrio Digital Services",
    liveUrl: "https://flexrank-two.vercel.app/",
    browserHost: "flexrank-two.vercel.app",
  },
];

// Keep alias export if any external route references sampleProjectsData
export const sampleProjectsData = realClientProjects;
