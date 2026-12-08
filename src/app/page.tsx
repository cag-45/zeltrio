import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildCaseStudiesSchema,
  buildFaqSchema,
  homeAgencyFaqs,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/home/HeroSection";
import { EnterprisePhotoScroll } from "@/components/home/EnterprisePhotoScroll";
import { ExecutiveOverviewSection } from "@/components/home/ExecutiveOverviewSection";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { SampleProjectsSection } from "@/components/home/SampleProjectsSection";
import { StandardsSection } from "@/components/home/StandardsSection";
import { MethodologySection } from "@/components/home/MethodologySection";
import { AgencyFaqSection } from "@/components/home/AgencyFaqSection";
import { CallToActionSection } from "@/components/home/CallToActionSection";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Zeltrio Digital Services | Top Web Development, SEO & CRM Automation Agency",
  description:
    "Recognized among top engineering-first web development and digital agencies. Custom Next.js websites, technical SEO, brand design, and CRM automation built with 100% client code ownership.",
  path: "/",
  imagePath: "/images/it-infra/infra-datacenter-blue.jpg",
  keywords: [
    "top agencies",
    "top digital agencies",
    "top web development agencies",
    "top SEO agencies",
    "top CRM automation agency",
    "Zeltrio",
    "Zeltrio Digital Services",
    "Next.js web development",
    "VR Fresh Creamery website",
    "FlexRank platform",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildCaseStudiesSchema()} />
      <JsonLd data={buildFaqSchema(homeAgencyFaqs)} />
      <HeroSection />
      <EnterprisePhotoScroll />
      <ExecutiveOverviewSection />
      <ServicesGridSection />
      <SampleProjectsSection />
      <StandardsSection />
      <MethodologySection />
      <AgencyFaqSection />
      <CallToActionSection />
    </>
  );
}
