"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const techCapabilities = [
  "Next.js Enterprise",
  "TypeScript 5",
  "React 19",
  "n8n CRM Automation",
  "WhatsApp Cloud API",
  "Technical & Local SEO",
  "HubSpot & Zoho Sync",
  "Cloud Edge Hosting",
];

const infraSlideshow = [
  {
    src: "/images/it-infra/infra-server-rack-closeup.jpg",
    alt: "4K enterprise data center corridor with server racks and mobile engineering console",
    tag: "4K INFRASTRUCTURE · NODE 01",
    title: "Dedicated Edge & Cloud Architecture",
    detail: "Sub-second global routing engineered for uptime and zero plugin vulnerabilities.",
  },
  {
    src: "/images/it-infra/infra-datacenter-blue.jpg",
    alt: "4K high-density enterprise storage blades illuminated in deep navy and blue",
    tag: "4K INFRASTRUCTURE · NODE 02",
    title: "High-Throughput API & CRM Pipelines",
    detail: "Real-time webhook execution routing inquiries to WhatsApp and CRMs under 30 seconds.",
  },
  {
    src: "/images/it-infra/infra-network-core.jpg",
    alt: "Ultra-sharp fiber optic patch cables connected to an enterprise switch rack",
    tag: "4K INFRASTRUCTURE · NODE 03",
    title: "Verified Security & Full Code Ownership",
    detail: "Strict HTTPS, HSTS, TypeScript contracts, and complete client GitHub ownership.",
  },
];

const studioGallery = [
  {
    src: "/images/it-infra/infra-server-aisle.jpg",
    alt: "Enterprise server corridor built for high-availability systems",
    index: "01",
    caption: "Cloud Infrastructure",
  },
  {
    src: "/images/it-hd/it-coding-laptop.jpg",
    alt: "Production software development monitors running live code",
    index: "02",
    caption: "Full-Stack Engineering",
  },
  {
    src: "/images/it-infra/infra-glass-hq.jpg",
    alt: "Modern glass enterprise technology headquarters",
    index: "03",
    caption: "Corporate Delivery",
  },
  {
    src: "/images/it-hd/it-team-meeting.jpg",
    alt: "Engineering strategy desk with analytics dashboards",
    index: "04",
    caption: "Search & Conversion",
  },
  {
    src: "/images/it-hd/it-executive-review.jpg",
    alt: "Senior consulting review of conversion growth metrics",
    index: "05",
    caption: "Performance Telemetry",
  },
];

export function EnterprisePhotoScroll() {
  const [infraIndex, setInfraIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setInfraIndex((prev) => (prev + 1) % infraSlideshow.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = infraSlideshow[infraIndex];

  return (
    <section
      aria-label="4K IT Infrastructure Showcase and Photo Scroll"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#0F172A] text-white"
    >
      {/* MNC Capabilities Ticker */}
      <div className="group/marquee border-b border-[#1E3A5F] bg-[#0A192F] py-3">
        <div className="animate-marquee-fast items-center gap-8">
          {[...techCapabilities, ...techCapabilities].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-8 text-[11px] font-bold tracking-[0.16em] uppercase"
            >
              <span className={idx % 2 === 0 ? "text-white" : "text-[#60A5FA]"}>
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#334155]" />
            </div>
          ))}
        </div>
      </div>

      {/* Widescreen 4K IT Infrastructure Slideshow Band (Placed Below Hero, Full Width) */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#0A192F] shadow-2xl sm:aspect-[21/9]">
          {infraSlideshow.map((item, idx) => (
            <div
              key={item.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === infraIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                sizes="(max-width: 1280px) 100vw, 1280px"
                className={`object-cover object-center brightness-[0.82] transition-transform duration-[5500ms] ease-out ${
                  idx === infraIndex ? "scale-[1.04]" : "scale-100"
                }`}
              />
            </div>
          ))}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/25 to-transparent"
          />

          <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between gap-3 sm:inset-x-8 sm:bottom-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-[#60A5FA]">
                {currentSlide.tag}
              </span>
              <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-2xl">
                {currentSlide.title}
              </h2>
              <p className="mt-1 text-xs text-[#CBD5E1] sm:text-sm">
                {currentSlide.detail}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {infraSlideshow.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setInfraIndex(idx)}
                  aria-label={`Select infrastructure slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === infraIndex ? "w-7 bg-[#60A5FA]" : "w-2.5 bg-white/35"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom HD Photography Horizontal Scroll */}
      <div className="pb-10">
        {/* Mobile & Tablet Swipe Scroll */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:hidden">
          {studioGallery.map((photo) => (
            <div
              key={photo.index}
              className="w-[75vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#102A43]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized
                  sizes="80vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-white">{photo.caption}</span>
                <span className="font-mono text-[11px] font-bold text-[#60A5FA]">
                  {photo.index}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Continuous Architectural Scroll */}
        <div className="group/marquee hidden overflow-hidden md:block">
          <div className="animate-marquee-slow gap-5 px-2.5">
            {[...studioGallery, ...studioGallery].map((photo, idx) => (
              <div
                key={`${photo.index}-${idx}`}
                className="group w-[340px] shrink-0 overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#102A43] transition-colors duration-200 hover:border-[#60A5FA] lg:w-[380px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    sizes="380px"
                    className="object-cover object-center grayscale-[25%] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#1E3A5F] px-4 py-2.5 text-xs">
                  <span className="font-semibold text-[#E2E8F0] transition-colors group-hover:text-white">
                    {photo.caption}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#60A5FA]">
                    {photo.index}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
