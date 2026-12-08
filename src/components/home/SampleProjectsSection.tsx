"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { realClientProjects } from "@/data/projects";
import type { SampleProject } from "@/types";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";
import { CountUpMetric } from "@/components/ui/CountUpMetric";

const filterCategories = [
  { id: "all", label: "All Client Work", count: 3 },
  { id: "web-crm", label: "Web & CRM Automation", count: 1 },
  { id: "design", label: "Website Design", count: 1 },
  { id: "platform", label: "Custom Platforms", count: 1 },
];

export function SampleProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedCase, setSelectedCase] = useState<SampleProject | null>(null);

  const filteredStudies =
    activeFilter === "all"
      ? realClientProjects
      : realClientProjects.filter((c) => c.category === activeFilter);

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
    <section
      id="case-studies"
      className="relative overflow-hidden border-b border-[#1E3A5F] bg-[#0F172A] py-16 text-white lg:py-24"
    >
      {/* Subtle Enterprise IT Briefing Background */}
      <BackgroundPhoto
        src="/images/it-hd/it-office-briefing.jpg"
        alt="Technical team reviewing live client deployments"
        animate
        tone="dark"
        className="opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F172A]/95 via-[#102A43]/88 to-[#0A192F]/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Portfolio Dynamic Counters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealOnScroll className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/40 bg-[#1E3A5F]/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              Live Client Portfolio &amp; Platforms
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Production Websites &amp; Custom Platforms Built by Zeltrio
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Inspect live commercial work we designed, engineered, and integrated with CRM &amp; automation workflows. Click any card for the full architectural breakdown or open the live site directly.
            </p>
          </RevealOnScroll>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "border border-[#334155] bg-[#102A43]/85 text-[#CBD5E1] hover:border-[#60A5FA] hover:text-white"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? "bg-white/20 text-white" : "bg-[#1E3A5F] text-[#93C5FD]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Portfolio Telemetry Summary Row */}
        <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-[#1E3A5F] bg-[#0A192F]/80 p-4 sm:grid-cols-4 sm:p-5">
          <div>
            <p className="font-display text-2xl font-extrabold text-white">
              <CountUpMetric end={3} />
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
              Featured Production Builds
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-[#60A5FA]">
              <CountUpMetric end={15} />
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
              FlexRank Creator Arenas
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-[#34D399]">
              <CountUpMetric end={120} prefix="< " suffix="ms" />
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
              Realtime WebSocket Telemetry
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-white">
              <CountUpMetric end={100} suffix="%" />
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
              Live Custom Engineering
            </p>
          </div>
        </div>

        {/* 3 Real Client Case Study Cards (Clean Grounded MNC Elevation, Zero 3D Tilt) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredStudies.map((study, idx) => {
            const originalIndex =
              realClientProjects.findIndex((c) => c.id === study.id) + 1;
            return (
              <RevealOnScroll key={study.id} delayMs={idx * 70}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[#1E3A5F] bg-[#102A43]/95 p-5 shadow-lg transition-colors duration-200 hover:border-[#60A5FA]/70">
                  <div>
                    {/* Top Client Meta */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#1E3A5F] pb-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#60A5FA]">
                          0{originalIndex}
                        </span>
                        <span className="text-[#475569]">/</span>
                        <span className="font-bold text-white">{study.client}</span>
                      </div>
                      <span className="rounded border border-[#3B82F6]/30 bg-[#1E3A5F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#93C5FD]">
                        {study.categoryLabel}
                      </span>
                    </div>

                    {/* Clean Live Preview Frame (No macOS dots) */}
                    <div className="mt-4 overflow-hidden rounded-lg border border-[#334155] bg-[#0A192F]">
                      <div className="flex items-center justify-between border-b border-[#1E3A5F] bg-[#0F172A] px-3 py-1.5 text-[10px] text-[#94A3B8]">
                        <span className="truncate font-mono text-[10px] text-[#CBD5E1]">
                          {study.browserHost}
                        </span>
                        <span className="font-semibold text-[#34D399]">Live Production</span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                        <Image
                          src={study.imagePath}
                          alt={study.imageAlt}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>

                    {/* Niche & Title */}
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
                      {study.niche}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                      {study.title}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {study.summary}
                    </p>

                    {/* Key Specs Grid */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {study.measuredSpecs.slice(0, 2).map((m) => (
                        <div
                          key={m.metric}
                          className="rounded-lg border border-[#1E3A5F] bg-[#0A192F]/80 px-3 py-2 text-left"
                        >
                          <p className="font-display text-sm font-extrabold text-[#60A5FA]">
                            {m.value}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                            {m.metric}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 border-t border-[#1E3A5F] pt-3.5">
                    <div className="flex flex-wrap items-center gap-1.5 pb-3.5">
                      {study.stack.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="rounded border border-[#334155] bg-[#0A192F] px-2 py-0.5 text-[10px] font-medium text-[#CBD5E1]"
                        >
                          {s}
                        </span>
                      ))}
                      {study.stack.length > 3 ? (
                        <span className="text-[10px] text-[#94A3B8]">
                          +{study.stack.length - 3}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCase(study)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#60A5FA] transition-colors hover:text-white"
                      >
                        <span>Inspect Blueprint</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>

                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <span>Visit Live Site</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Bottom Architectural CTA Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#1E3A5F] bg-[#102A43]/90 p-5 sm:flex-row">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/20 text-sm font-bold text-[#60A5FA] ring-1 ring-[#3B82F6]/40">
              ✓
            </span>
            <div className="text-left">
              <p className="text-sm font-bold text-white">
                Want a custom storefront, editorial brand site, or full-stack web platform like these?
              </p>
              <p className="text-xs text-[#CBD5E1]">
                We scope your architecture, CRM integrations, and fixed milestone timeline upfront.
              </p>
            </div>
          </div>
          <Link
            href="/contact?topic=custom-architecture"
            className="btn-primary shrink-0 py-2.5 px-5 text-xs"
          >
            Request Architectural Scope
          </Link>
        </div>
      </div>

      {/* Interactive Blueprint Modal */}
      {selectedCase ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-case-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0A192F]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="relative my-8 w-full max-w-3xl rounded-2xl border border-[#CBD5E1] bg-white p-6 text-[#102A43] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              aria-label="Close Case Study Blueprint Modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748B] transition-colors hover:bg-[#E2E8F0] hover:text-[#102A43]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="badge-cobalt">{selectedCase.categoryLabel}</span>
              <span className="text-[#94A3B8]">•</span>
              <span className="font-semibold text-[#64748B]">
                Client: <strong className="text-[#102A43]">{selectedCase.client}</strong>
              </span>
            </div>

            <h3
              id="modal-case-title"
              className="mt-2 font-display text-2xl font-bold text-[#102A43] sm:text-3xl"
            >
              {selectedCase.title}
            </h3>

            {/* Live Preview Window */}
            <div className="mt-5 overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F1F5F9] px-3 py-1.5 text-xs text-[#64748B]">
                <span className="font-mono text-xs text-[#334155]">
                  {selectedCase.liveUrl}
                </span>
                <span className="font-semibold text-[#059669]">Live Production</span>
              </div>
              <div className="relative aspect-[16/9] w-full bg-white">
                <Image
                  src={selectedCase.imagePath}
                  alt={selectedCase.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* 4 Key Specs */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {selectedCase.measuredSpecs.map((m) => (
                <div
                  key={m.metric}
                  className="rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] p-3 text-center"
                >
                  <p className="font-display text-base font-bold text-[#1E3A8A]">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#1E40AF]">
                    {m.metric}
                  </p>
                </div>
              ))}
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 space-y-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#334155] sm:text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#102A43]">
                  Business &amp; Technical Challenge:
                </p>
                <p className="mt-1 text-[#475569]">{selectedCase.challenge}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#102A43]">
                  Engineered Solution:
                </p>
                <p className="mt-1 text-[#475569]">{selectedCase.solution}</p>
              </div>
            </div>

            {/* Deliverables */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                Delivered Components &amp; Integrations:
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

            {/* Tech Stack */}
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

            {/* Footer Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="text-xs font-semibold text-[#64748B] hover:text-[#102A43]"
              >
                ← Back to Client Work
              </button>

              <div className="flex items-center gap-3">
                <a
                  href={selectedCase.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-bold text-[#102A43] hover:bg-[#F8FAFC]"
                >
                  Visit Live Website ↗
                </a>
                <Link
                  href={`/contact?topic=${selectedCase.id}`}
                  className="btn-primary py-2 px-4 text-xs"
                >
                  Build Similar System
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
