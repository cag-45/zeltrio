import type { Metadata } from "next";
import { servicesData } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { CallToActionSection } from "@/components/home/CallToActionSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Core Enterprise Services & Technical Deliverables",
  description:
    "Explore Web Application Development, Technical & Local SEO, Performance Marketing, and Business Process Automation delivered with 100% code ownership by Zeltrio Digital Services.",
  path: "/services",
  keywords: [
    "website development",
    "SEO optimization",
    "performance marketing",
    "business automation",
    "Next.js web development",
  ],
});

export default function ServicesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-14 sm:py-20">
        <BackgroundPhoto
          src="/images/it-hd/it-coding-laptop.jpg"
          alt="Zeltrio enterprise engineering capabilities"
          priority
          animate
          tone="light"
          className="opacity-[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/92 via-white/84 to-white/95"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="badge-cobalt">Enterprise Capabilities</span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl">
            Clear Service Architecture. <br />
            <span className="text-[#2563EB]">Zero Ambiguous Billing.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#64748B]">
            We deliver production-grade engineering across four core practices.
            Every service engagement includes defined technical specifications,
            milestone deadlines, and full repository ownership.
          </p>
        </div>
      </section>

      {/* Interactive Service Explorer */}
      <ServicesGridSection />

      {/* Individual Service Cards */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#102A43]">
              Practice Breakdown &amp; Deliverables
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Detailed specifications and deliverables for each practice area.
            </p>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {servicesData.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} priorityImage={idx < 2} />
            ))}
          </div>
        </div>
      </section>

      <CallToActionSection
        title="Unsure Which Service Fits Your Current Growth Bottleneck?"
        description="Schedule a 15-minute technical discovery call. We'll audit your current stack and recommend an exact, phased roadmap."
      />
    </>
  );
}
