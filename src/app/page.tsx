import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { ExecutiveOverviewSection } from "@/components/home/ExecutiveOverviewSection";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { SampleProjectsSection } from "@/components/home/SampleProjectsSection";
import { StandardsSection } from "@/components/home/StandardsSection";
import { MethodologySection } from "@/components/home/MethodologySection";
import { CallToActionSection } from "@/components/home/CallToActionSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Zeltrio Digital Services | Custom Websites, SEO & Business Automation",
  description:
    "Production-grade Next.js web applications, targeted SEO search architecture, and business process automation for growing service firms and commercial businesses. 100% client code ownership.",
  path: "/",
  keywords: [
    "Zeltrio",
    "Zeltrio Digital",
    "Zeltrio Digital Services",
    "zeltriodigital.online",
    "website development agency",
    "Next.js web development",
    "SEO services",
    "technical SEO",
    "business automation",
    "lead routing automation",
    "WhatsApp business automation",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExecutiveOverviewSection />
      <ServicesGridSection />
      <SampleProjectsSection />
      <StandardsSection />
      <MethodologySection />
      <CallToActionSection />
    </>
  );
}
