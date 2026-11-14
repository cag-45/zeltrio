import Link from "next/link";
import Image from "next/image";

export function ExecutiveOverviewSection() {
  return (
    <section className="relative border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Narrative & Bullet Points */}
          <div className="lg:col-span-6">
            <span className="badge-cobalt">Why Zeltrio</span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
              Expert Guidance. Measurable Results. Lasting Impact.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              At Zeltrio, we specialize in digital transformation, solving complex web,
              search, and workflow bottlenecks by combining years of hands-on engineering
              with strategic commercial execution. We help business teams move faster,
              reduce operational risk, and improve customer acquisition outcomes.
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
                    End-to-end delivery
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Full lifecycle ownership: Discovery audit, UX architecture, custom Next.js engineering, edge hosting setup, and ongoing platform maintenance.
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
                    Intelligent tooling &amp; modern stack
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Built strictly on React 19, TypeScript, and serverless edge APIs. No slow WordPress themes, security vulnerabilities, or third-party plugin bloat.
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
                    Proven results &amp; verifiable metrics
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Documented improvements in page load speed (&lt;1.2s), top-tier Google search rankings, and automated lead response times under 30 seconds.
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
          </div>

          {/* Right Column: Realistic Enterprise Technology Architecture Mockup */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-4 shadow-lg sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Enterprise Architecture
                  </p>
                  <p className="text-sm font-bold text-[#102A43]">
                    Full-Stack Web &amp; Growth Engine
                  </p>
                </div>
                <span className="badge-success">Active Production</span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8FAFC]">
                <Image
                  src="/images/mockup-web-engineering.svg"
                  alt="Zeltrio Full-Stack Architecture showing Next.js TypeScript Code and Live Certified UI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              {/* Verified specs */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg bg-[#F8FAFC] p-2.5 text-center border border-[#E2E8F0]">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Engine</p>
                  <p className="mt-0.5 text-xs font-bold text-[#102A43]">Next.js 15 SSR</p>
                </div>
                <div className="rounded-lg bg-[#F8FAFC] p-2.5 text-center border border-[#E2E8F0]">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Type Safety</p>
                  <p className="mt-0.5 text-xs font-bold text-[#102A43]">TypeScript 5.7</p>
                </div>
                <div className="rounded-lg bg-[#F8FAFC] p-2.5 text-center border border-[#E2E8F0]">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Styling</p>
                  <p className="mt-0.5 text-xs font-bold text-[#102A43]">Tailwind v4</p>
                </div>
                <div className="rounded-lg bg-[#F8FAFC] p-2.5 text-center border border-[#E2E8F0]">
                  <p className="text-[10px] font-bold uppercase text-[#64748B]">Audits</p>
                  <p className="mt-0.5 text-xs font-bold text-[#059669]">99 Lighthouse</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
