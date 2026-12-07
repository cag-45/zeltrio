"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";

interface ServiceTab {
  id: string;
  index: string;
  title: string;
  badge: string;
  timeline: string;
  deliverables: string[];
  techStack: string[];
  imagePath: string;
  imageAlt: string;
  caption: string;
  summary: string;
  roiStatement: string;
}

const serviceTabs: ServiceTab[] = [
  {
    id: "web-dev",
    index: "01",
    title: "Web Application & Platform Development",
    badge: "Core Flagship",
    timeline: "2 to 5 Weeks",
    summary:
      "Bespoke business websites, D2C storefronts, and custom full-stack web platforms engineered on Next.js & TypeScript—replacing slow drag-and-drop templates.",
    deliverables: [
      "Custom UI/UX design system built in Figma around your brand",
      "Production Next.js & React 19 responsive TypeScript codebase",
      "Pre-launch Core Web Vitals optimization (LCP < 1.2s, 95+ targets)",
      "Clean API integrations, authentication & interactive estimators",
      "Full GitHub repository handover with 100% code ownership",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Vercel Edge"],
    imagePath: "/images/service-website-development.jpg",
    imageAlt: "Clean modern website interface running on a laptop in a minimalist IT studio",
    caption: "Custom codebases engineered from scratch—zero generic builder templates.",
    roiStatement:
      "Eliminates mobile bounce rates, establishes immediate buyer trust, and scales from marketing sites to custom real-time web apps.",
  },
  {
    id: "seo",
    index: "02",
    title: "SEO Architecture & Search Visibility",
    badge: "Organic Pipeline",
    timeline: "2–4 Week Foundation + Growth",
    summary:
      "Full-funnel technical and local search architecture engineered to help high-intent buyers find your business ahead of competing agencies.",
    deliverables: [
      "Technical site audit, clean crawl directives & dynamic XML sitemaps",
      "JSON-LD structured schema markup (Organization, Service, FAQ, Local)",
      "High-intent commercial keyword clustering & metadata optimization",
      "Google Business Profile setup & local map pack positioning",
      "Google Search Console & GA4 telemetry reporting",
    ],
    techStack: ["Search Console", "JSON-LD Schema", "Core Web Vitals", "GA4", "Local SEO"],
    imagePath: "/images/service-seo-services.jpg",
    imageAlt: "SEO specialist analyzing organic search growth metrics on laptop alongside strategy notes",
    caption: "Technical crawl hygiene paired with commercial buyer-intent search architecture.",
    roiStatement:
      "Builds compounding organic search visibility across local and national buyer queries without paying for every single click.",
  },
  {
    id: "marketing",
    index: "03",
    title: "Digital Marketing & Creator Launch",
    badge: "Demand & Brand",
    timeline: "10-Day Launch Cadence",
    summary:
      "Performance ad funnels, editorial social creatives, and coordinated influencer/creator launch journeys unified around measurable conversion goals.",
    deliverables: [
      "Dedicated high-converting campaign landing pages aligned to ad hooks",
      "Instagram management, editorial carousels & visual brand consistency",
      "Complete influencer & creator launch hub setup in one coordinated sprint",
      "Conversion tracking across GA4, UTM attribution & Meta CAPI",
      "Clear cost-per-lead & inquiry quality performance reporting",
    ],
    techStack: ["Meta Ads", "Instagram Systems", "GA4 Attribution", "Landing Pages", "UTM Ops"],
    imagePath: "/images/service-digital-marketing.jpg",
    imageAlt: "Creative digital marketing studio desk showing campaign layouts, color swatches, and tablet mockups",
    caption: "Cohesive visual campaigns designed to look editorial—never generic AI templates.",
    roiStatement:
      "Connects attention directly to qualified consultation bookings and measurable commercial demand.",
  },
  {
    id: "automation",
    index: "04",
    title: "CRM & Business Process Automation",
    badge: "Efficiency Engine",
    timeline: "1 to 3 Weeks",
    summary:
      "Automated operational workflows built with n8n, webhooks, and WhatsApp Cloud API that route inquiries to your team and CRM in seconds.",
    deliverables: [
      "Instant WhatsApp Business lead alerts & automated prospect confirmations",
      "n8n workflow orchestration syncing leads to HubSpot, Zoho, or Sheets",
      "Automated calendar appointment scheduling & pre-call reminders",
      "Custom API webhooks with structured error handling & data validation",
      "Complete workflow documentation & 30-day post-launch support",
    ],
    techStack: ["n8n Workflows", "WhatsApp API", "HubSpot / Zoho", "Webhooks", "Calendar API"],
    imagePath: "/images/service-business-automation.jpg",
    imageAlt: "Mobile consultation booking and WhatsApp CRM automation running beside a studio display",
    caption: "Every website inquiry captured, structured in your CRM, and routed in <30 seconds.",
    roiStatement:
      "Eliminates dropped inbound leads after business hours and recovers hours of manual staff data entry every week.",
  },
];

export function ServicesGridSection() {
  const [activeTabId, setActiveTabId] = useState<string>("web-dev");
  const activeService = serviceTabs.find((tab) => tab.id === activeTabId) || serviceTabs[0];

  return (
    <section id="services" className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
      {/* Subtle Animated HD Studio Background */}
      <BackgroundPhoto
        src="/images/it-hd/it-executive-review.jpg"
        alt="Technical team reviewing performance metrics"
        animate
        tone="light"
        className="opacity-[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="max-w-3xl">
          <span className="badge-cobalt">Clear Service Architecture</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
            Understand Exactly What You Are Paying For
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            No vague retainer invoices. Every Zeltrio engagement comes with defined technical deliverables, realistic turnaround timelines, verified tech stacks, and 100% ownership.
          </p>
        </RevealOnScroll>

        {/* Tab Navigation Selector */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-4">
          {serviceTabs.map((service) => {
            const isActive = service.id === activeTabId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveTabId(service.id)}
                className={`flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#102A43] text-white shadow-sm"
                    : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#102A43]"
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    isActive ? "text-[#93C5FD]" : "text-[#2563EB]"
                  }`}
                >
                  {service.index}
                </span>
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Service Detailed Architecture Card */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC]/95 p-6 shadow-sm backdrop-blur-xs lg:grid-cols-12 lg:gap-10 lg:p-8">
          {/* Left Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-cobalt">{activeService.badge}</span>
                <span className="text-xs font-semibold text-[#64748B]">
                  Turnaround: <strong className="text-[#102A43]">{activeService.timeline}</strong>
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#102A43]">
                {activeService.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {activeService.summary}
              </p>

              {/* Exact Deliverables List */}
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                  What You Receive (Tangible Deliverables):
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Business ROI Statement */}
              <div className="mt-6 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
                  Direct Business Impact:
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E3A8A]">
                  {activeService.roiStatement}
                </p>
              </div>
            </div>

            {/* Bottom Actions & Tech Badges */}
            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-[#64748B]">Tech Stack:</span>
                {activeService.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-xs font-medium text-[#102A43]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?topic=${activeService.id}`}
                  className="btn-primary text-sm"
                >
                  Request Scope &amp; Quote
                </Link>
                <Link
                  href="/process"
                  className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  View 4-Step Process →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Visual Representation (Real HD Studio Photography) */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md">
              <Image
                key={activeService.id}
                src={activeService.imagePath}
                alt={activeService.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A43]/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-white/15 bg-[#102A43]/90 px-4 py-3 text-white backdrop-blur-md">
                <span className="text-xs font-semibold">{activeService.caption}</span>
                <span className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  0{activeService.index.replace(/^0/, "")}
                </span>
              </div>
            </div>
            <p className="mt-2.5 text-center text-xs text-[#64748B]">
              Production systems delivered with documentation and full repository access.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
