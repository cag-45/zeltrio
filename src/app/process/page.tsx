import type { Metadata } from "next";
import { processPhases } from "@/data/process";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { MethodologySection } from "@/components/home/MethodologySection";
import { StandardsSection } from "@/components/home/StandardsSection";
import { CallToActionSection } from "@/components/home/CallToActionSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Delivery Process & Milestones",
  description:
    "How Zeltrio Digital Services plans, designs, engineers, and launches production Next.js websites, technical SEO, and business automation workflows.",
  path: "/process",
  keywords: [
    "agency workflow",
    "website delivery methodology",
    "Next.js engineering process",
    "automation workflow",
  ],
});

export default function ProcessPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Process", path: "/process" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-14 sm:py-20">
        <BackgroundPhoto
          src="/images/it-hd/it-office-briefing.jpg"
          alt="Zeltrio structured delivery process"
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
          <span className="badge-cobalt">Delivery Architecture</span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl">
            A Predictable, Transparent <br />
            <span className="text-[#2563EB]">Four-Phase Engineering Process</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#64748B]">
            We eliminate ambiguity with clear weekly milestone sign-offs. Every client
            knows precisely what is being architected, engineered, and verified at every step.
          </p>
        </div>
      </section>

      {/* 4-Step Methodology */}
      <MethodologySection />

      {/* Phase Detailed List */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#102A43]">
              Detailed Phase Milestones &amp; Responsibilities
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Structured deliverables ensuring on-time launch with zero scope drift.
            </p>
          </div>

          <div className="space-y-6">
            {processPhases.map((phase) => (
              <div
                key={phase.step}
                className="enterprise-card p-7 sm:p-10"
              >
                <article className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Phase {phase.step}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-[#64748B]">
                      Duration: <strong className="text-[#102A43]">{phase.duration}</strong>
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#102A43]">
                      {phase.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {phase.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-[#E2E8F0] lg:pl-10">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                      Key Activities &amp; Output Checks:
                    </p>
                    <ul className="mt-3 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                      {phase.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-start gap-2.5 py-3 text-sm text-[#334155]"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Scopes */}
      <StandardsSection />

      <CallToActionSection
        title="Ready to Start with a Fixed-Scope Milestone Blueprint?"
        description="Share your current website or new initiative. We'll deliver a structured four-phase delivery plan within 48 hours."
      />
    </>
  );
}
