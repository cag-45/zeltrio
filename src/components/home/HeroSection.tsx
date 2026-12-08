"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { CountUpMetric } from "@/components/ui/CountUpMetric";
import {
  HERO_INFRA_SLIDES,
  HeroBackgroundSlideshow,
} from "@/components/home/HeroBackgroundSlideshow";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleSelectSlide = useCallback((idx: number) => {
    setActiveSlide(idx);
  }, []);

  return (
    <section className="relative flex min-h-[580px] items-center overflow-hidden border-b border-[#1E3A5F] bg-[#0A192F] py-16 text-white sm:min-h-[640px] lg:min-h-[700px] lg:py-24">
      {/* Continuous Full-Bleed 4K IT Infrastructure Video-Style Slideshow */}
      <HeroBackgroundSlideshow
        activeIndex={activeSlide}
        onSelectSlide={handleSelectSlide}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          {/* Official Brand Emblem + Clean Welcome Greeting */}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-[#0A192F]/80 py-1.5 pl-2 pr-4 backdrop-blur-md">
            <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#60A5FA] bg-white">
              <Image
                src="/images/zeltrio-logo.jpg"
                alt="Zeltrio Digital Services Official Emblem"
                width={28}
                height={28}
                unoptimized
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#93C5FD]">
              Welcome to {siteConfig.legalName}
            </span>
          </div>

          {/* Bold Condensed MNC Headline */}
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Enterprise Websites. <br />
            <span className="text-[#60A5FA]">SEO &amp; Business Automation.</span>
          </h1>

          {/* Short & Crisp Value Summary */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
            Custom Next.js platforms, search ranking architecture, and automated CRM workflows—engineered with 100% client code ownership.
          </p>

          {/* Dual Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact?topic=consultation"
              className="btn-primary px-6 py-3.5 text-sm font-bold shadow-lg sm:text-base"
            >
              <span>Discover More &amp; Consult</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/#case-studies"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/25 bg-[#0A192F]/65 px-6 py-3.5 font-display text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#60A5FA] hover:bg-[#102A43] sm:text-base"
            >
              View Live Client Work
            </Link>
          </div>

          {/* Dynamic Count-Up Metrics + Slideshow Progress Controls */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
            <div className="grid grid-cols-3 gap-6 sm:gap-10">
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <CountUpMetric end={100} suffix="%" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#CBD5E1]">
                  Code Ownership
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#60A5FA] sm:text-3xl">
                  <CountUpMetric end={1.2} decimals={1} prefix="< " suffix="s" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#CBD5E1]">
                  Load Speed SLA
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#34D399] sm:text-3xl">
                  <CountUpMetric end={30} prefix="< " suffix="s" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#CBD5E1]">
                  CRM Lead Routing
                </p>
              </div>
            </div>

            {/* Clean Slide Controls */}
            <div className="flex items-center gap-2" role="group" aria-label="Background Slideshow Controls">
              {HERO_INFRA_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    aria-label={`Show background slide ${idx + 1}: ${slide.label}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#60A5FA]"
                        : "w-3 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
