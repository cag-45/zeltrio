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
  timeline: string;
  deliverables: string[];
  techStack: string[];
  imagePath: string;
  imageAlt: string;
  summary: string;
}

const serviceTabs: ServiceTab[] = [
  {
    id: "web-dev",
    index: "01",
    title: "Web & Platform Engineering",
    timeline: "2–5 Weeks",
    summary:
      "Bespoke Next.js websites, D2C storefronts, and full-stack platforms engineered for speed and 100% code ownership.",
    deliverables: [
      "Custom UI/UX design system built in Figma",
      "Next.js & React 19 TypeScript codebase",
      "Core Web Vitals tuning (< 1.2s LCP)",
      "Full GitHub repository & IP transfer",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    imagePath: "/images/service-website-development.jpg",
    imageAlt: "Clean modern corporate website displayed on laptop",
  },
  {
    id: "seo",
    index: "02",
    title: "SEO & Search Architecture",
    timeline: "2–4 Weeks + Growth",
    summary:
      "Technical crawl hygiene, structured JSON-LD schema, and local search architecture built for commercial buyer queries.",
    deliverables: [
      "Technical audit, XML sitemaps & schema markup",
      "Commercial keyword & metadata mapping",
      "Google Business Profile & Local 3-Pack setup",
      "Search Console & GA4 telemetry",
    ],
    techStack: ["Search Console", "JSON-LD", "GA4", "Local SEO"],
    imagePath: "/images/service-seo-services.jpg",
    imageAlt: "SEO analytics dashboard displayed on laptop",
  },
  {
    id: "marketing",
    index: "03",
    title: "Digital Marketing & Launch",
    timeline: "10-Day Sprint",
    summary:
      "High-converting landing pages, editorial brand visuals, and coordinated creator launch systems tied to clear ROI.",
    deliverables: [
      "Dedicated paid-campaign landing pages",
      "Editorial Instagram & brand creative templates",
      "One-go creator hub & sponsorship intake",
      "Server-side Meta CAPI & UTM attribution",
    ],
    techStack: ["Meta CAPI", "Instagram", "Landing Pages", "UTM Ops"],
    imagePath: "/images/service-digital-marketing.jpg",
    imageAlt: "Digital marketing creative production workspace",
  },
  {
    id: "automation",
    index: "04",
    title: "CRM & Business Automation",
    timeline: "1–3 Weeks",
    summary:
      "n8n workflow pipelines and WhatsApp Business API integrations that log leads into your CRM in under 30 seconds.",
    deliverables: [
      "Instant WhatsApp inquiry & catering alerts",
      "n8n sync to HubSpot, Zoho, or Google Sheets",
      "Automated calendar appointment scheduling",
      "Error-logged API webhooks & documentation",
    ],
    techStack: ["n8n", "WhatsApp API", "HubSpot / Zoho", "Webhooks"],
    imagePath: "/images/service-business-automation.jpg",
    imageAlt: "Mobile consultation booking and WhatsApp CRM automation",
  },
];

export function ServicesGridSection() {
  const [activeTabId, setActiveTabId] = useState<string>("web-dev");
  const activeService = serviceTabs.find((tab) => tab.id === activeTabId) || serviceTabs[0];

  return (
    <section id="services" className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-14 lg:py-20">
      <BackgroundPhoto
        src="/images/it-hd/it-executive-review.jpg"
        alt="Technical team reviewing growth telemetry"
        animate
        tone="light"
        className="opacity-[0.10]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/92 via-white/82 to-white/94"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="badge-cobalt">What We Do</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
              Clear Services. Fixed Deliverables.
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            All Service Specs →
          </Link>
        </RevealOnScroll>

        {/* Crisp Tab Selector */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-4">
          {serviceTabs.map((service) => {
            const isActive = service.id === activeTabId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveTabId(service.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#102A43] text-white"
                    : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#102A43]"
                }`}
              >
                <span className={`font-mono text-xs font-bold ${isActive ? "text-[#93C5FD]" : "text-[#2563EB]"}`}>
                  {service.index}
                </span>
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Crisp Tab Panel */}
        <div className="mt-7 grid grid-cols-1 items-center gap-8 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/95 p-6 shadow-xs lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold text-[#64748B]">
              <span className="badge-cobalt">Practice {activeService.index}</span>
              <span>Turnaround: <strong className="text-[#102A43]">{activeService.timeline}</strong></span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-[#102A43]">
              {activeService.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              {activeService.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {activeService.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#334155]">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[10px] font-bold text-[#059669]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              {activeService.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-xs font-medium text-[#102A43]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-5">
              <Link href={`/contact?topic=${activeService.id}`} className="btn-primary text-sm">
                Request Scope &amp; Quote
              </Link>
              <Link href="/process" className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]">
                View Process →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-sm">
              <Image
                key={activeService.id}
                src={activeService.imagePath}
                alt={activeService.imageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
