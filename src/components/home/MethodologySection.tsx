import Link from "next/link";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";

interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  objective: string;
  activities: string[];
  output: string;
}

const steps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Architecture Audit",
    duration: "Week 1",
    objective:
      "Map out commercial requirements, examine search intent, audit existing website equity, and produce a fixed-scope technical blueprint.",
    activities: [
      "Competitive keyword clustering and target commercial search queries",
      "Legacy URL structure audit to prevent 404s and protect existing Google rankings",
      "Information architecture, user booking paths, and conversion funnel definition",
      "Fixed timeline and deliverable sign-off before any code is written",
    ],
    output: "Technical Blueprint & Fixed Scope Agreement",
  },
  {
    step: "02",
    title: "UI/UX Design & Component System",
    duration: "Week 1 - 2",
    objective:
      "Design clean, high-legibility interface components in Figma matching your brand identity and tested across mobile viewports.",
    activities: [
      "Typography scale (Inter / IBM Plex Sans) and Option A enterprise palette alignment",
      "Interactive mobile booking and contact flow wireframes",
      "Figma design review and prototype walkthrough for team approval",
      "Responsive layout specifications from 360px smartphones to 4K displays",
    ],
    output: "Approved High-Fidelity Figma Design System",
  },
  {
    step: "03",
    title: "Next.js Engineering & Pipeline Integration",
    duration: "Week 2 - 3",
    objective:
      "Build production-grade React 19 code, configure semantic HTML structure, and wire up instant lead automation webhooks.",
    activities: [
      "Custom Next.js App Router engineering with strict TypeScript type safety",
      "Implementation of JSON-LD schema markup for Google Rich Snippets",
      "Integration of WhatsApp Cloud API alerts, CRM sync, and Google Calendar slots",
      "Zero third-party script bloat to guarantee sub-second page rendering",
    ],
    output: "Staging URL for Client Review & Interactive Testing",
  },
  {
    step: "04",
    title: "Pre-Launch Audits, Cutover & Handover",
    duration: "Week 4",
    objective:
      "Execute pre-launch Core Web Vitals tests, configure production DNS with zero downtime, and transfer 100% repository ownership.",
    activities: [
      "95+ Google Lighthouse audit across Performance, SEO, and Accessibility",
      "301 redirect map deployment and Google Search Console sitemap submission",
      "Production DNS cutover and SSL/TLS edge certificate verification",
      "Complete GitHub repository transfer, admin credentials, and 30-day warranty",
    ],
    output: "Live Certified Production Platform & Transferred Repo",
  },
];

export function MethodologySection() {
  return (
    <section id="architecture" className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
      <BackgroundPhoto
        src="/images/it-hd/it-collab-desk.jpg"
        alt="Engineering team executing milestone sprint"
        animate
        tone="light"
        className="opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealOnScroll className="max-w-3xl">
          <span className="badge-cobalt">Structured Methodology</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
            A Predictable, 4-Step Engineering Workflow
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            We operate with the discipline of an enterprise engineering department.
            Every project follows a transparent schedule with structured milestone sign-offs.
          </p>
        </RevealOnScroll>

        {/* 4 Steps Timeline Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <RevealOnScroll key={s.step} delayMs={idx * 70}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#CBD5E1] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#2563EB]/60">
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <span className="font-display text-xl font-extrabold text-[#2563EB]">
                    {s.step}
                  </span>
                  <span className="badge-navy">{s.duration}</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#102A43]">
                  {s.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {s.objective}
                </p>

                <div className="mt-4 border-t border-[#E2E8F0] pt-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#102A43]">
                    Key Activities:
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#64748B]">
                    {s.activities.map((act) => (
                      <li key={act} className="flex items-start gap-1.5">
                        <span className="text-[#2563EB] font-bold">•</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-lg bg-[#EFF6FF] p-2.5 border border-[#BFDBFE]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E40AF]">
                  Milestone Output:
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#1E3A8A]">
                  {s.output}
                </p>
              </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Process CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#CBD5E1] bg-white p-6 sm:flex-row sm:px-8">
          <div>
            <h4 className="font-display text-lg font-bold text-[#102A43]">
              Ready to start your project blueprint?
            </h4>
            <p className="text-sm text-[#64748B]">
              Schedule a technical discovery call to review your current site architecture.
            </p>
          </div>

          <Link
            href="/contact?topic=blueprint"
            className="btn-primary shrink-0"
          >
            Schedule Discovery Call →
          </Link>
        </div>
      </div>
    </section>
  );
}
