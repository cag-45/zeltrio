import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { realClientProjects } from "@/data/projects";
import { buildAbsoluteUrl } from "@/lib/seo";
import type { ServiceDefinition, ServiceFaqItem } from "@/types";

export const homeAgencyFaqs: ServiceFaqItem[] = [
  {
    question: "What separates Zeltrio from other top web development and digital agencies?",
    answer:
      "Most traditional agencies deliver slow WordPress templates, charge recurring maintenance fees, and hand off projects to junior staff. Zeltrio pairs direct senior engineering with custom Next.js & TypeScript codebases, technical JSON-LD SEO architecture, CRM/WhatsApp workflow automation, and 100% client GitHub repository ownership.",
  },
  {
    question: "How do top agencies combine website development, SEO, and CRM automation?",
    answer:
      "A fast website alone does not guarantee revenue if inquiries sit unread or fail to rank on Google. Zeltrio engineers all three layers together: server-rendered Next.js pages (<1.2s LCP) for Core Web Vitals, technical and local SEO schema to rank for high-intent buyers, and n8n/WhatsApp CRM pipelines so every inbound lead receives a response in under 30 seconds.",
  },
  {
    question: "What real platforms and client websites has Zeltrio engineered?",
    answer:
      "Our production portfolio spans direct-to-consumer e-commerce with CRM catering automation (VR Fresh Creamery at vrfreshcreamery.co.in), editorial hospitality design (SILVER Specialty Coffee), and custom full-stack real-time web applications (FlexRank real-time YouTube creator leaderboard platform).",
  },
  {
    question: "Do clients receive 100% ownership of the website code and automation workflows?",
    answer:
      "Yes. Upon launch, full GitHub source code ownership, domain controls, analytics property access, and automation documentation are transferred cleanly to your organization with zero agency lock-in.",
  },
];

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.legalName,
    alternateName: [
      "Zeltrio",
      "Zeltrio Digital",
      "Zeltrio Agency",
      "Zeltrio Digital Services",
    ],
    slogan: siteConfig.taglineText,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteConfig.url}/#logo`,
      url: buildAbsoluteUrl("/images/zeltrio-logo.jpg"),
      caption: siteConfig.legalName,
    },
    image: [
      buildAbsoluteUrl("/images/zeltrio-logo.jpg"),
      buildAbsoluteUrl("/images/it-hd/it-coding-laptop.jpg"),
      buildAbsoluteUrl("/images/it-hd/it-team-meeting.jpg"),
    ],
    email: siteConfig.contactEmail,
    sameAs: siteConfig.socialLinks.map((social) => social.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service and project inquiries",
        email: siteConfig.contactEmail,
        availableLanguage: ["English", "Hindi", "Telugu"],
        areaServed: "Worldwide",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.businessCity,
      addressRegion: siteConfig.businessRegion,
      addressCountry: siteConfig.businessCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.3850",
      longitude: "78.4867",
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "AdministrativeArea",
        name: "Worldwide",
      },
    ],
    knowsAbout: [
      "Top Web Development Agencies",
      "Enterprise Website Engineering",
      "Next.js & React 19 Development",
      "Full-Stack Custom Platform Engineering",
      "Technical Search Engine Optimization (SEO)",
      "Local SEO & Google Business Profile",
      "Digital Marketing & Performance Funnels",
      "CRM Automation & n8n Workflows",
      "WhatsApp Business API Lead Routing",
      ...servicesData.map((service) => service.title),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Zeltrio Enterprise Services & Solutions",
      itemListElement: servicesData.map((service, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortSummary,
          url: buildAbsoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.legalName,
    alternateName: "Zeltrio Digital",
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    inLanguage: "en-US",
  };
}

export function buildCaseStudiesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Zeltrio Digital Services Production Client Portfolio",
    itemListElement: realClientProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: `${project.client} — ${project.title}`,
        description: project.summary,
        url: project.liveUrl,
        image: buildAbsoluteUrl(project.imagePath),
        creator: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    })),
  };
}

export function buildServiceSchema(service: ServiceDefinition) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${buildAbsoluteUrl(`/services/${service.slug}`)}/#service`,
    name: service.title,
    description: service.overview,
    serviceType: service.title,
    url: buildAbsoluteUrl(`/services/${service.slug}`),
    image: buildAbsoluteUrl(service.imagePath),
    provider: {
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} Deliverables`,
      itemListElement: service.deliverables.map((item, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
        position: index + 1,
      })),
    },
  };
}

export function buildFaqSchema(faqs: ServiceFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}
