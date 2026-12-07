import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { companyPrinciples, companyStory } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallToActionSection } from "@/components/home/CallToActionSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Zeltrio Digital Services | Enterprise Tech Partner",
  description:
    "Learn how Zeltrio Digital Services engineers custom Next.js web applications, executes technical SEO, and builds business automation workflows with 100% code ownership.",
  path: "/about",
  keywords: [
    "about Zeltrio",
    "Zeltrio Digital Services",
    "enterprise web agency",
    "Next.js agency",
    "business automation",
  ],
});

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-14 sm:py-20">
        <BackgroundPhoto
          src="/images/it-hd/it-collab-desk.jpg"
          alt="Zeltrio engineering collaboration"
          priority
          animate
          tone="light"
          className="opacity-[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/95"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="badge-cobalt">Enterprise Agency Partner</span>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl">
                {companyStory.headline}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#475569]">
                {companyStory.introduction}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                {companyStory.philosophy}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="enterprise-card flex flex-col items-start p-8 text-left sm:p-10">
                <BrandLogo size="hero" priority />
                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#102A43]">
                  {siteConfig.legalName}
                </h2>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  {siteConfig.tagline}
                </p>
                <p className="mt-2 text-sm text-[#64748B]">
                  Headquartered in {siteConfig.businessCity}, {siteConfig.businessCountry}
                </p>

                <div className="mt-6 w-full border-t border-[#E2E8F0] pt-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
                    <span>Engagement Model:</span>
                    <strong className="text-[#102A43]">Direct Senior Engineering</strong>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#64748B]">
                    <span>Intellectual Property:</span>
                    <strong className="text-[#059669]">100% Client-Owned</strong>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#64748B]">
                    <span>Average Lead Response:</span>
                    <strong className="text-[#2563EB]">&lt; 30 Seconds</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="badge-navy">Core Principles</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#102A43]">
              How We Protect Client Investments
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Every engineering decision is guided by three non-negotiable commitments to long-term client trust.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {companyPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="enterprise-card flex flex-col justify-between p-8"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Principle {principle.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#102A43]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}
