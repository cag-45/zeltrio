import Link from "next/link";
import Image from "next/image";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";
import { CountUpMetric } from "@/components/ui/CountUpMetric";

export function ExecutiveOverviewSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
      {/* Subtle Animated HD Studio Background */}
      <BackgroundPhoto
        src="/images/it-hd/it-team-meeting.jpg"
        alt="Software engineering strategy meeting"
        animate
        tone="light"
        className="opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/92 via-[#F8FAFC]/82 to-[#F8FAFC]/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Narrative & Bullet Points */}
          <RevealOnScroll direction="left" className="lg:col-span-6">
            <span className="badge-cobalt">Why Leading Brands Choose Zeltrio</span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
              Engineered for Reliability. Built for Commercial Growth.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Businesses searching for top digital agencies often end up with slow page-builder websites and disconnected marketing vendors. Zeltrio solves web engineering, technical SEO, and CRM automation inside one unified senior engineering workflow.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#102A43]">
                    End-to-end technical ownership
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    From architecture discovery and Figma UI systems to production Next.js deployment and GitHub repository handover—you own 100% of every file.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#102A43]">
                    Real production engineering stack
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Built strictly on Next.js, React 19, TypeScript, and edge CDNs. Zero vulnerable WordPress plugins or third-party template drag-and-drop bloat.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#102A43]">
                    CRM &amp; WhatsApp workflow automation
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Connect inbound website inquiries directly to WhatsApp, n8n workflows, and your CRM pipeline so prospects receive verified responses in seconds.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>Read our engineering standards &amp; team story</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </RevealOnScroll>

          {/* Right Column: Clean Grounded MNC Studio Card */}
          <RevealOnScroll direction="right" delayMs={80} className="lg:col-span-6">
            <div className="group overflow-hidden rounded-xl border border-[#CBD5E1] bg-white p-4 shadow-md transition-colors duration-200 hover:border-[#94A3B8] sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Senior Delivery Studio
                  </p>
                  <p className="text-sm font-bold text-[#102A43]">
                    Collaborative Full-Stack &amp; CRM Execution
                  </p>
                </div>
                <span className="badge-success">Direct Engineers</span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9]">
                <Image
                  src="/images/it-hd/it-collab-desk.jpg"
                  alt="Zeltrio web engineering and digital strategy team reviewing live architecture on laptop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              {/* Verified specs with count-up metrics */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Framework</p>
                  <p className="mt-0.5 text-xs font-bold text-[#102A43]">
                    Next.js <CountUpMetric end={16} />
                  </p>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Lighthouse</p>
                  <p className="mt-0.5 text-xs font-bold text-[#2563EB]">
                    <CountUpMetric end={95} suffix="+" /> Target
                  </p>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Automations</p>
                  <p className="mt-0.5 text-xs font-bold text-[#102A43]">n8n &amp; CRM</p>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Ownership</p>
                  <p className="mt-0.5 text-xs font-bold text-[#059669]">
                    <CountUpMetric end={100} suffix="% Client" />
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
