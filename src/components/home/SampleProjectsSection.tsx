"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface CaseStudy {
  id: string;
  category: "web" | "seo" | "automation";
  categoryLabel: string;
  niche: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  primaryMetrics: { label: string; value: string }[];
  allMetrics: { label: string; value: string }[];
  deliverables: string[];
  stack: string[];
  imagePath: string;
  imageAlt: string;
  demoUrl?: string;
  browserUrl: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "clinic-booking",
    category: "web",
    categoryLabel: "Web Applications",
    niche: "Healthcare & Local Services",
    title: "Multi-Treatment Clinic Portal & 3-Tap Mobile Booking Intake",
    client: "Apex Dental & Surgical Care",
    browserUrl: "apex-surgical.care/portal",
    challenge:
      "Legacy WordPress site took 5.4s to load on mobile. Patients abandoned inquiries because telephone numbers were buried and the front desk couldn't take calls after hours.",
    solution:
      "Engineered a server-rendered Next.js portal featuring treatment-specific landing pages, a 3-tap mobile appointment selector, instant WhatsApp alerts for doctors, and LocalBusiness JSON-LD schema.",
    primaryMetrics: [
      { label: "Mobile Booking Growth", value: "+185%" },
      { label: "Core Web Vitals LCP", value: "0.8s" },
    ],
    allMetrics: [
      { label: "Mobile Booking Growth", value: "+185%" },
      { label: "Core Web Vitals LCP", value: "0.8s" },
      { label: "Staff Time Saved", value: "45 hrs/mo" },
      { label: "Google Page 1 Keywords", value: "14 Local" },
    ],
    deliverables: [
      "Treatment-specific pages with Local SEO schema",
      "3-tap mobile intake synced to WhatsApp API",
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
    category: "web",
    categoryLabel: "Web Applications",
    niche: "Industrial B2B & Manufacturing",
    title: "Machinery Digital Catalog with Dynamic RFQ Quote Engine",
    client: "Nexus Industrial Logistics & Machinery",
    browserUrl: "nexus-machinery.com/rfq-catalog",
    challenge:
      "A 200+ part catalog was trapped inside static PDF downloads with zero search engine visibility. High-ticket industrial buyers couldn't request custom specification quotes on mobile.",
    solution:
      "Engineered an instant-search digital machinery catalog with a dynamic Request-for-Quote (RFQ) basket, automated spec sheet generation, and localized city landing page architecture.",
    primaryMetrics: [
      { label: "Qualified RFQ Quotes", value: "+240%" },
      { label: "Top-3 Commercial Ranks", value: "18 Ranks" },
    ],
    allMetrics: [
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
    category: "seo",
    categoryLabel: "Headless E-Commerce & SEO",
    niche: "Creator & D2C Brands",
    title: "High-Performance Headless Storefront & Campaign Funnel",
    client: "Lumina Daily Nutrition",
    browserUrl: "luminadaily.co/performance-store",
    challenge:
      "Heavy third-party Shopify theme took 4.8 seconds to load on mobile Instagram ads, driving 68% bounce rates and wasting significant monthly paid ad spend.",
    solution:
      "Engineered a lightweight Next.js headless storefront with sub-second page transitions, zero third-party tracking script bloat, dedicated ad campaign landing pages, and instant 1-tap checkout.",
    primaryMetrics: [
      { label: "Checkout Conversion Rate", value: "4.2% (+140%)" },
      { label: "Return on Ad Spend", value: "3.8x ROAS" },
    ],
    allMetrics: [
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
    category: "automation",
    categoryLabel: "Business Automation",
    niche: "Professional Advisory Services",
    title: "Automated Inbound Client Intake & Calendar Pipeline",
    client: "Vantage Corporate Advisory",
    browserUrl: "vantage-advisory.in/intake-pipeline",
    challenge:
      "High-value corporate advisory leads received via generic email forms sat unread for an average of 14 hours, losing prospective clients to faster responding competitors.",
    solution:
      "Built a multi-step interactive discovery intake flow, real-time qualification scoring, and automated WhatsApp partner notifications that dispatch lead details in under 30 seconds.",
    primaryMetrics: [
      { label: "Lead Response Time", value: "< 30 sec" },
      { label: "Consultation Conversion", value: "+72%" },
    ],
    allMetrics: [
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

const filterCategories = [
  { id: "all", label: "All Case Studies", count: 4 },
  { id: "web", label: "Web Applications", count: 2 },
  { id: "seo", label: "E-Commerce & SEO", count: 1 },
  { id: "automation", label: "Automations", count: 1 },
];

export function SampleProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  // Filter case studies
  const filteredStudies =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((c) => c.category === activeFilter);

  // Manage body scroll lock and escape key when modal is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCase(null);
      }
    };

    if (selectedCase) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCase]);

  return (
    <section id="case-studies" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="badge-cobalt">Production Case Studies</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#102A43] sm:text-3xl lg:text-4xl">
              Real Work. Verifiable Results. Zero Fluff.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Explore concrete engineering blueprints delivered for clients.
              Click any card to inspect full deliverables, technical architecture, and verified metrics.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#102A43] text-white shadow-xs"
                      : "border border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F1F5F9] hover:text-[#102A43]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isActive ? "bg-[#2563EB] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Dense Case Study Grid (Drastically reduces page scroll height) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredStudies.map((study, idx) => {
            const originalIndex = caseStudies.findIndex((c) => c.id === study.id) + 1;
            return (
              <div
                key={study.id}
                className="group flex flex-col justify-between rounded-xl border border-[#CBD5E1] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
              >
                <div>
                  {/* Card Header Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-[#F1F5F9] pb-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#2563EB]">
                        0{originalIndex}
                      </span>
                      <span className="text-[#CBD5E1]">/</span>
                      <span className="font-semibold text-[#102A43]">{study.client}</span>
                    </div>
                    <span className="badge-navy text-[11px] font-semibold">{study.niche}</span>
                  </div>

                  {/* Browser Window Chrome + Architectural SVG Preview */}
                  <div className="mt-3 overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
                    {/* Fake Browser Top Bar */}
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F1F5F9] px-3 py-1.5 text-[10px] text-[#64748B]">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
                        <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                      </div>
                      <span className="truncate font-mono text-[10px] text-[#475569]">
                        https://{study.browserUrl}
                      </span>
                      <span className="text-[#94A3B8]">100% Code</span>
                    </div>

                    {/* Image Mockup */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                      <Image
                        src={study.imagePath}
                        alt={study.imageAlt}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-2"
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 font-display text-lg font-bold text-[#102A43] group-hover:text-[#2563EB] transition-colors">
                    {study.title}
                  </h3>

                  {/* Short Problem & Solution */}
                  <div className="mt-2.5 space-y-1.5 text-xs text-[#475569] leading-relaxed">
                    <p>
                      <strong className="text-[#102A43]">Problem: </strong>
                      {study.challenge}
                    </p>
                  </div>

                  {/* 2 Key Verified Metrics */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {study.primaryMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-2 text-left"
                      >
                        <p className="font-display text-base font-extrabold text-[#1E3A8A]">
                          {m.value}
                        </p>
                        <p className="mt-0.5 text-[10px] font-semibold text-[#1E40AF]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Tech tags + Blueprint Action */}
                <div className="mt-5 border-t border-[#F1F5F9] pt-3.5">
                  <div className="flex flex-wrap items-center gap-1 pb-3">
                    {study.stack.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-medium text-[#475569]"
                      >
                        {s}
                      </span>
                    ))}
                    {study.stack.length > 3 ? (
                      <span className="text-[10px] text-[#94A3B8]">
                        +{study.stack.length - 3} more
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedCase(study)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>Inspect Full Blueprint</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>

                    <div className="flex items-center gap-2">
                      {study.demoUrl ? (
                        <Link
                          href={study.demoUrl}
                          className="inline-flex items-center gap-1 rounded bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-bold text-[#102A43] hover:bg-[#E2E8F0]"
                        >
                          <span>Live Demo</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      ) : null}
                      <Link
                        href={`/contact?topic=${study.id}`}
                        className="rounded bg-[#102A43] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1E3A5F] transition-colors"
                      >
                        Quote This Scope
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Bottom Banner for Case Studies */}
        <div className="mt-10 rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] font-bold text-sm">
              ✓
            </span>
            <div className="text-left">
              <p className="text-xs font-bold text-[#102A43]">
                Need a specific commercial stack or industry workflow?
              </p>
              <p className="text-xs text-[#64748B]">
                We provide custom architectural diagrams and code ownership terms upfront before engagement.
              </p>
            </div>
          </div>
          <Link
            href="/contact?topic=custom-architecture"
            className="btn-primary text-xs shrink-0 py-2 px-4"
          >
            Request Custom Architectural Blueprint
          </Link>
        </div>
      </div>

      {/* Interactive Case Study Detail Modal Drawer */}
      {selectedCase ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-case-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0F172A]/70 p-4 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              aria-label="Close Case Study Blueprint Modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#102A43] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 text-xs">
              <span className="badge-cobalt">{selectedCase.categoryLabel}</span>
              <span className="text-[#94A3B8]">•</span>
              <span className="font-semibold text-[#64748B]">Client: {selectedCase.client}</span>
            </div>

            <h3 id="modal-case-title" className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
              {selectedCase.title}
            </h3>

            {/* Large Preview Graphic */}
            <div className="mt-5 overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F1F5F9] px-3 py-1.5 text-xs text-[#64748B]">
                <span className="font-mono text-xs text-[#334155]">https://{selectedCase.browserUrl}</span>
                <span className="text-[#059669] font-semibold">● Production Verified</span>
              </div>
              <div className="relative aspect-[16/9] w-full bg-white">
                <Image
                  src={selectedCase.imagePath}
                  alt={selectedCase.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-contain p-3"
                />
              </div>
            </div>

            {/* 4 Verified Metric Badges */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {selectedCase.allMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] p-3 text-center"
                >
                  <p className="font-display text-xl font-bold text-[#1E3A8A]">{m.value}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#1E40AF]">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Deep Challenge & Engineering Solution Breakdown */}
            <div className="mt-6 space-y-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs sm:text-sm text-[#334155] leading-relaxed">
              <div>
                <p className="font-bold text-[#102A43] uppercase tracking-wider text-[11px]">
                  The Commercial &amp; Technical Challenge:
                </p>
                <p className="mt-1 text-[#475569]">{selectedCase.challenge}</p>
              </div>
              <div>
                <p className="font-bold text-[#102A43] uppercase tracking-wider text-[11px]">
                  The Engineering Solution &amp; Architecture:
                </p>
                <p className="mt-1 text-[#475569]">{selectedCase.solution}</p>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                Certified Project Deliverables (What the client received):
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selectedCase.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-xs text-[#334155]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                      ✓
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-[#E2E8F0] pt-4">
              <span className="text-xs font-semibold text-[#64748B]">Production Stack:</span>
              {selectedCase.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-[#CBD5E1] bg-white px-2 py-0.5 text-xs font-medium text-[#102A43]"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="text-xs font-semibold text-[#64748B] hover:text-[#102A43]"
              >
                ← Back to All Case Studies
              </button>

              <div className="flex items-center gap-3">
                {selectedCase.demoUrl ? (
                  <Link
                    href={selectedCase.demoUrl}
                    className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-bold text-[#102A43] hover:bg-[#F8FAFC]"
                  >
                    Open Interactive Demo ↗
                  </Link>
                ) : null}
                <Link
                  href={`/contact?topic=${selectedCase.id}`}
                  className="btn-primary py-2 px-4 text-xs"
                >
                  Request Similar System Scope
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
