"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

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
  summary: string;
  roiStatement: string;
}

const serviceTabs: ServiceTab[] = [
  {
    id: "web-dev",
    index: "01",
    title: "Web Application & Website Development",
    badge: "Core Flagship",
    timeline: "2 to 4 Weeks",
    summary:
      "Bespoke business websites, client portals, and e-commerce platforms engineered on Next.js. We don't use clunky WordPress templates or slow drag-and-drop builders.",
    deliverables: [
      "Custom UI/UX system designed in Figma tailored to your brand",
      "Production-ready Next.js 15 & React 19 responsive codebase",
      "Pre-launch Core Web Vitals check (LCP < 1.2s, 95+ Lighthouse)",
      "Headless CMS integration or structured Markdown editing",
      "Full GitHub repository handover with 100% code ownership",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Vercel Edge"],
    imagePath: "/images/mockup-web-engineering.svg",
    imageAlt: "Next.js TypeScript code editor and live certified enterprise website preview",
    roiStatement:
      "Eliminates slow bounce rates, protects your brand reputation, and guarantees that mobile visitors can browse and submit inquiries without friction.",
  },
  {
    id: "seo",
    index: "02",
    title: "SEO Architecture & Search Visibility",
    badge: "Organic Pipeline",
    timeline: "4-Week Sprint + Ongoing",
    summary:
      "Full-funnel technical and local search architecture that puts your company in front of high-intent commercial buyers without paying per click forever.",
    deliverables: [
      "Technical site audit, crawl error fixes & XML sitemap generation",
      "JSON-LD structured schema markup (LocalBusiness, Service, Medical)",
      "High-intent commercial keyword cluster mapping & content structure",
      "Google Business Profile optimization & Local 3-Pack placement",
      "Google Search Console & GA4 tracking dashboard setup with monthly reports",
    ],
    techStack: ["Google Search Console", "JSON-LD Schema", "Screaming Frog", "GA4", "Local Citations"],
    imagePath: "/images/mockup-seo-dashboard.svg",
    imageAlt: "Google Search Console growth dashboard with keyword rankings and traffic curves",
    roiStatement:
      "Captures customers actively searching for your high-ticket services on Google, lowering your blended customer acquisition cost permanently.",
  },
  {
    id: "marketing",
    index: "03",
    title: "Targeted Performance Marketing",
    badge: "Demand Generation",
    timeline: "1-Week Launch + Optimization",
    summary:
      "Direct-response paid advertising campaigns across Google Search, Meta, and LinkedIn, paired with dedicated conversion-focused landing pages.",
    deliverables: [
      "Dedicated high-converting campaign landing page design",
      "Server-side conversion tracking via Meta Conversions API & GA4",
      "Ad copy messaging, value hooks, and visual creative asset design",
      "Granular keyword match-type structuring and negative keyword filtering",
      "Bi-weekly ROAS, CPA, and pipeline attribution reporting",
    ],
    techStack: ["Google Search Ads", "Meta Ads Manager", "Meta CAPI", "GA4", "UTM Tracking"],
    imagePath: "/images/mockup-marketing-funnel.svg",
    imageAlt: "Performance marketing funnel dashboard showing conversion attribution and ROAS",
    roiStatement:
      "Converts ad spend directly into verified sales calls and qualified consultations, eliminating budget waste on irrelevant clicks.",
  },
  {
    id: "automation",
    index: "04",
    title: "Business Process & Lead Automation",
    badge: "Efficiency Engine",
    timeline: "1 to 2 Weeks",
    summary:
      "Automated operational pipelines that instantly route incoming leads to WhatsApp, sync records to your CRM, and book meetings on your calendar.",
    deliverables: [
      "Instant WhatsApp / SMS notifications the moment a lead submits a form (<15s)",
      "Automated CRM sync (HubSpot, Zoho, Salesforce, or Google Sheets)",
      "Calendar booking synchronization with automatic appointment reminders",
      "Custom API webhooks with fallback error logging and data sanitization",
      "Comprehensive team operating documentation and 30-day workflow support",
    ],
    techStack: ["WhatsApp Cloud API", "HubSpot / Zoho", "Google Calendar API", "Zapier / Make", "Edge Webhooks"],
    imagePath: "/images/mockup-automation-pipeline.svg",
    imageAlt: "Lead intake webhook automation pipeline diagram with execution logs",
    roiStatement:
      "Responds to incoming prospects within seconds when purchase intent is highest, recovering 30+ hours per month of manual staff data entry.",
  },
];

export function ServicesGridSection() {
  const [activeTabId, setActiveTabId] = useState<string>("web-dev");
  const activeService = serviceTabs.find((tab) => tab.id === activeTabId) || serviceTabs[0];

  return (
    <section id="services" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="badge-cobalt">Clear Service Architecture</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
            Understand Exactly What You Are Paying For
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            No ambiguous &quot;digital strategy&quot; invoices. Every service we offer comes with
            a defined list of technical deliverables, fixed turnaround timelines, verified tech stacks,
            and 100% code ownership.
          </p>
        </div>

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
                    : "bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#102A43]"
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
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
          {/* Left Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-cobalt">{activeService.badge}</span>
                <span className="text-xs font-semibold text-[#64748B]">
                  Estimated Turnaround: <strong className="text-[#102A43]">{activeService.timeline}</strong>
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

              <div className="mt-6 flex items-center gap-4">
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

          {/* Right Visual Representation (Non-AI, Realistic Graphic) */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md">
              <Image
                key={activeService.id}
                src={activeService.imagePath}
                alt={activeService.imageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-2 transition-opacity duration-150"
              />
            </div>
            <p className="mt-2 text-center text-xs text-[#64748B]">
              Actual production artifact architecture provided upon project handover.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
