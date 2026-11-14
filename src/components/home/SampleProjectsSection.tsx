import Link from "next/link";
import Image from "next/image";

interface CaseStudy {
  id: string;
  niche: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  stack: string[];
  imagePath: string;
  imageAlt: string;
  demoUrl?: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "clinic-booking",
    niche: "Healthcare & Local Services",
    title: "Multi-Treatment Clinic Portal & 3-Tap Mobile Booking Intake",
    client: "Apex Dental & Surgical Care",
    challenge:
      "Legacy WordPress site took 5.4 seconds to load on mobile phones. Patients abandoned inquiries because telephone numbers were buried and the front desk couldn't handle calls after hours.",
    solution:
      "We engineered a server-rendered Next.js portal featuring treatment-specific landing pages, a 3-tap mobile appointment selector, instant WhatsApp alerts for doctors, and LocalBusiness JSON-LD schema.",
    metrics: [
      { label: "Mobile Booking Growth", value: "+185%" },
      { label: "Core Web Vitals LCP", value: "0.8s" },
      { label: "Staff Time Saved", value: "45 hrs/mo" },
      { label: "Google Page 1 Keywords", value: "14 Local" },
    ],
    deliverables: [
      "Treatment-specific pages with Local SEO schema",
      "3-tap mobile intake synced to WhatsApp",
      "Automated Google Calendar patient reservation",
      "WCAG AA contrast & accessibility compliance",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WhatsApp Cloud API", "JSON-LD"],
    imagePath: "/images/mockup-clinic-portal.svg",
    imageAlt: "Apex Dental Clinic appointment booking portal on desktop and mobile WhatsApp confirmation",
    demoUrl: "/demos/clinic",
  },
  {
    id: "b2b-machinery",
    niche: "Industrial B2B & Manufacturing",
    title: "Machinery Digital Catalog with Dynamic RFQ Quote Engine",
    client: "Nexus Industrial Logistics & Machinery",
    challenge:
      "A 200+ part catalog was trapped inside static PDF downloads with zero search engine visibility. High-ticket industrial buyers couldn't request custom specification quotes on mobile.",
    solution:
      "Engineered an instant-search digital machinery catalog with a dynamic Request-for-Quote (RFQ) basket, automated spec sheet generation, and localized city landing page architecture.",
    metrics: [
      { label: "Qualified RFQ Quotes", value: "+240%" },
      { label: "Top-3 Commercial Ranks", value: "18 Keywords" },
      { label: "Lighthouse Performance", value: "99 / 100" },
      { label: "Average Deal Pipeline", value: "₹48.5L" },
    ],
    deliverables: [
      "Instant-search catalog with multi-axis filtering",
      "Dynamic RFQ basket with automated PDF spec export",
      "City-specific B2B search landing architecture",
      "Direct quote webhook routing to sales engineers",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Search Console", "REST API"],
    imagePath: "/images/mockup-b2b-catalog.svg",
    imageAlt: "Industrial machinery catalog with RFQ quote generator interface and performance stats",
  },
  {
    id: "ecommerce-store",
    niche: "Creator & D2C Brands",
    title: "High-Performance Headless Storefront & Campaign Funnel",
    client: "Lumina Daily Nutrition",
    challenge:
      "Heavy third-party Shopify theme took 4.8 seconds to load on mobile Instagram ads, driving 68% bounce rates and wasting significant monthly paid ad spend.",
    solution:
      "Engineered a lightweight Next.js headless storefront with sub-second page transitions, zero third-party tracking script bloat, dedicated ad campaign landing pages, and instant 1-tap checkout.",
    metrics: [
      { label: "Checkout Conversion Rate", value: "4.2% (+140%)" },
      { label: "Layout Shift (CLS)", value: "0.01" },
      { label: "Return on Ad Spend", value: "3.8x ROAS" },
      { label: "First Contentful Paint", value: "0.7s" },
    ],
    deliverables: [
      "Headless product detail architecture with instant cart",
      "Dedicated Instagram/Meta campaign landing pages",
      "Server-side conversion tracking via Meta CAPI",
      "Fast mobile UPI and card checkout integration",
    ],
    stack: ["Next.js", "React 19", "Tailwind CSS", "Meta CAPI", "Vercel Edge"],
    imagePath: "/images/mockup-ecommerce-store.svg",
    imageAlt: "Clean modern e-commerce product landing page with real conversion analytics",
  },
  {
    id: "advisory-automation",
    niche: "Professional Advisory Services",
    title: "Automated Inbound Client Intake & Calendar Pipeline",
    client: "Vantage Corporate Advisory",
    challenge:
      "High-value corporate advisory leads received via generic email forms sat unread for an average of 14 hours, losing prospective clients to faster responding competitors.",
    solution:
      "Built a multi-step interactive discovery intake flow, real-time qualification scoring, and automated WhatsApp partner notifications that dispatch lead details in under 30 seconds.",
    metrics: [
      { label: "Lead Response Time", value: "< 30 sec" },
      { label: "Consultation Conversion", value: "+72%" },
      { label: "Dropped Inbound Leads", value: "0%" },
      { label: "Client Retainer Lift", value: "3.2x" },
    ],
    deliverables: [
      "Multi-step interactive client qualification flow",
      "Instant WhatsApp partner notification with 1-tap dial",
      "Automatic Google Calendar reservation with reminders",
      "HubSpot CRM contact record creation and tagging",
    ],
    stack: ["Next.js API Routes", "WhatsApp Cloud API", "HubSpot API", "Google Calendar API"],
    imagePath: "/images/mockup-automation-pipeline.svg",
    imageAlt: "Lead intake webhook automation pipeline diagram with real execution logs",
  },
];

export function SampleProjectsSection() {
  return (
    <section id="case-studies" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="badge-cobalt">Production Case Studies</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
            Real Work. Verifiable Results. Zero Fluff.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            Review actual production architectures and reference builds we have engineered.
            See how custom development, search structure, and automated workflows drive tangible commercial growth.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-12 space-y-12">
          {caseStudies.map((study, idx) => (
            <div
              key={study.id}
              className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm lg:grid-cols-12 lg:gap-10 lg:p-8"
            >
              {/* Visual Mockup Column */}
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] shadow-inner">
                  <Image
                    src={study.imagePath}
                    alt={study.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-semibold text-[#102A43]">
                    Client: {study.client}
                  </span>
                  <span className="badge-navy">{study.niche}</span>
                </div>
              </div>

              {/* Information Column */}
              <div
                className={`flex flex-col justify-between lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Case Study 0{idx + 1}
                    </span>
                    <span className="text-xs text-[#94A3B8]">•</span>
                    <span className="text-xs font-medium text-[#64748B]">
                      {study.niche}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-[#102A43]">
                    {study.title}
                  </h3>

                  {/* Challenge & Solution */}
                  <div className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <strong className="text-[#102A43]">The Challenge: </strong>
                      <span className="text-[#475569]">{study.challenge}</span>
                    </div>
                    <div>
                      <strong className="text-[#102A43]">The Engineering Solution: </strong>
                      <span className="text-[#475569]">{study.solution}</span>
                    </div>
                  </div>

                  {/* Verifiable Metric Badges */}
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {study.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center"
                      >
                        <p className="font-display text-lg font-bold text-[#2563EB]">
                          {m.value}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#64748B]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Deliverables List */}
                  <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                      Engineered Deliverables:
                    </p>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {study.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[#334155]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack & CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {study.demoUrl ? (
                      <Link
                        href={study.demoUrl}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                      >
                        <span>Interactive Demo</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : null}
                    <Link
                      href={`/contact?topic=${study.id}`}
                      className="btn-primary py-2 px-3.5 text-xs"
                    >
                      Build Similar System
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
