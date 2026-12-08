import Link from "next/link";
import Image from "next/image";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";
import { CountUpMetric } from "@/components/ui/CountUpMetric";

export function ExecutiveOverviewSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-20">
      <BackgroundPhoto
        src="/images/it-hd/it-team-meeting.jpg"
        alt="Zeltrio IT consulting collaboration"
        animate
        tone="light"
        className="opacity-[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/90 via-[#F8FAFC]/78 to-[#F8FAFC]/92"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Crisp 3-Point Enterprise Summary */}
          <RevealOnScroll direction="left" className="lg:col-span-6">
            <span className="badge-cobalt">Why Choose Zeltrio</span>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
              Direct Engineering. Measurable Growth.
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              We unite custom web development, technical SEO, and CRM automation inside one senior delivery team.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-xs font-bold text-[#059669]">
                  ✓
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#102A43]">100% Client Code Ownership</h3>
                  <p className="text-xs text-[#64748B]">Full GitHub handover—zero builder lock-in.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-xs font-bold text-[#059669]">
                  ✓
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#102A43]">Production Next.js Architecture</h3>
                  <p className="text-xs text-[#64748B]">Sub-second loading built on React 19 &amp; TypeScript.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-xs font-bold text-[#059669]">
                  ✓
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#102A43]">CRM &amp; WhatsApp Lead Routing</h3>
                  <p className="text-xs text-[#64748B]">Automated n8n &amp; CRM alerts delivered in seconds.</p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>About Our Practice</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </RevealOnScroll>

          {/* Right Column: Clean Corporate Architecture Photo */}
          <RevealOnScroll direction="right" delayMs={60} className="lg:col-span-6">
            <div className="group overflow-hidden rounded-xl border border-[#CBD5E1] bg-white p-4 shadow-md transition-colors duration-200 hover:border-[#94A3B8]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9]">
                <Image
                  src="/images/it-infra/infra-glass-hq.jpg"
                  alt="Modern enterprise corporate glass headquarters"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-xs font-extrabold text-[#102A43]">
                    Next.js <CountUpMetric end={16} />
                  </p>
                  <p className="text-[10px] font-semibold uppercase text-[#64748B]">Core Stack</p>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-xs font-extrabold text-[#2563EB]">
                    <CountUpMetric end={95} suffix="+" />
                  </p>
                  <p className="text-[10px] font-semibold uppercase text-[#64748B]">Lighthouse</p>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center">
                  <p className="text-xs font-extrabold text-[#059669]">
                    <CountUpMetric end={100} suffix="%" />
                  </p>
                  <p className="text-[10px] font-semibold uppercase text-[#64748B]">Owned Code</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
