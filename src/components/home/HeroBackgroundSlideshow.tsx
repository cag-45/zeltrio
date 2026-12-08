"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
}

export const HERO_INFRA_SLIDES: HeroSlide[] = [
  {
    src: "/images/it-infra/infra-datacenter-blue.jpg",
    alt: "High-density enterprise server blades inside a modern cloud data center",
    label: "Enterprise Cloud & Edge Compute",
  },
  {
    src: "/images/it-infra/infra-server-rack-closeup.jpg",
    alt: "Clean corporate server rack corridor and diagnostic infrastructure",
    label: "Production Infrastructure & Security",
  },
  {
    src: "/images/it-infra/infra-network-core.jpg",
    alt: "High-speed fiber optic core switch cabling in an enterprise network hub",
    label: "Low-Latency Network & API Routing",
  },
  {
    src: "/images/it-infra/infra-server-aisle.jpg",
    alt: "Symmetrical enterprise server hall built for scalable web applications",
    label: "Resilient Multi-Region Deployment",
  },
];

interface HeroBackgroundSlideshowProps {
  activeIndex: number;
  onSelectSlide: (index: number) => void;
}

export function HeroBackgroundSlideshow({
  activeIndex,
  onSelectSlide,
}: HeroBackgroundSlideshowProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      onSelectSlide((activeIndex + 1) % HERO_INFRA_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [activeIndex, onSelectSlide, prefersReducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {HERO_INFRA_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              unoptimized
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover object-center brightness-[0.65] contrast-[1.08] transition-transform duration-[6500ms] ease-out ${
                isActive && !prefersReducedMotion ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Editorial Gradient Scrim for sharp MNC contrast on left, crisp 4K visibility on right */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/95 via-[#0A192F]/82 to-[#0A192F]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-[#0A192F]/60" />
    </div>
  );
}
