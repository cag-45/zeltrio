import Link from "next/link";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";

interface ScopePackage {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  popular?: boolean;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  ctaLabel: string;
}

const packages: ScopePackage[] = [
  {
    id: "corporate-presence",
    name: "Corporate Web Presence",
    tagline: "Authoritative digital storefront for established service firms and clinics.",
    timeline: "2 to 3 Weeks",
    idealFor: "Consultants, clinics, advisory firms, and local commercial services.",
    deliverables: [
      "5 to 8 bespoke pages designed in Figma",
      "Production Next.js 15 & React 19 engineering",
      "Core Web Vitals guarantee (LCP < 1.2s, 95+ Lighthouse)",
      "Contact & consultation intake forms with email routing",
      "LocalBusiness JSON-LD search schema & sitemap",
      "100% GitHub codebase transfer & asset ownership",
    ],
    ctaLabel: "Select Corporate Package",
  },
  {
    id: "growth-engine",
    name: "Growth & Search Engine",
    tagline: "Full-funnel search architecture and automated inquiry routing.",
    badge: "Most Selected",
    popular: true,
    timeline: "3 to 4 Weeks",
    idealFor: "Growing businesses seeking steady organic search inquiries.",
    deliverables: [
      "Everything in Corporate Web Presence",
      "Full technical SEO architecture & keyword cluster mapping",
      "City and service-area search landing page templates",
      "Google Business Profile optimization & Local 3-Pack setup",
      "Instant WhatsApp & SMS lead alert webhooks (<15s response)",
      "Google Analytics 4 & Search Console tracking with monthly reports",
    ],
    ctaLabel: "Select Growth Package",
  },
  {
    id: "enterprise-automation",
    name: "Enterprise Web App & Automation",
    tagline: "Custom full-stack web portals and back-office workflow pipelines.",
    timeline: "4 to 6 Weeks",
    idealFor: "Companies needing client portals, custom booking, or complex operations.",
    deliverables: [
      "Custom full-stack Next.js web application with database/API",
      "Authenticated client portal, appointment, or RFQ catalog",
      "Automated multi-step workflows (WhatsApp, CRM, Google Calendar)",
      "Server-side conversion tracking & payment gateway integration",
      "Role-based administrative dashboard for staff",
      "60-day priority SLA support & staff operating guide",
    ],
    ctaLabel: "Select Enterprise Package",
  },
];

const enterpriseStandards = [
  {
    title: "100% Client Code & IP Ownership",
    description:
      "Upon completion, full repository ownership is transferred to your GitHub. You own every line of code, asset, and design file. Zero vendor lock-in, zero monthly builder licensing fees.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Core Web Vitals Performance SLA",
    description:
      "We guarantee 90+ Lighthouse performance targets and Largest Contentful Paint under 1.2 seconds on mobile cellular networks, verified prior to DNS cutover.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: "Direct Senior Engineering Access",
    description:
      "You collaborate directly with senior web engineers and SEO specialists. No account managers playing telephone, no outsourced junior handoffs.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Modern Security & Zero Vulnerable Plugins",
    description:
      "By eliminating bloated WordPress plugins and database vulnerabilities, your site runs statically on edge CDNs with zero maintenance patch nightmares.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

export function StandardsSection() {
  return (
    <section id="pricing-scope" className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
      <BackgroundPhoto
        src="/images/it-hd/it-strategy-room.jpg"
        alt="Enterprise partnership briefing"
        animate
        tone="light"
        className="opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/95 via-[#F8FAFC]/85 to-[#F8FAFC]/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="max-w-3xl">
          <span className="badge-cobalt">Transparent Scopes &amp; Investment</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
            Picture What You Are Actually Paying For
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            Transparent project packages tailored for reliable, long-term commercial return.
            Every engagement includes fixed deliverables, predictable delivery dates, and comprehensive documentation.
          </p>
        </RevealOnScroll>

        {/* 3 Scope Packages */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {packages.map((pkg, idx) => (
            <RevealOnScroll key={pkg.id} delayMs={idx * 70}>
              <div
                className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-colors duration-200 sm:p-8 ${
                  pkg.popular
                    ? "border-t-4 border-[#2563EB] bg-white shadow-md"
                    : "border-[#CBD5E1] bg-white shadow-xs hover:border-[#102A43]/40"
                }`}
              >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Package
                  </span>
                  {pkg.popular ? (
                    <span className="badge-cobalt">Most Popular</span>
                  ) : null}
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#102A43]">
                  {pkg.name}
                </h3>

                <p className="mt-2 text-sm text-[#475569]">{pkg.tagline}</p>

                <div className="mt-5 rounded-lg border border-[#E2E8F0] bg-white p-3">
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    Ideal For: <span className="text-[#102A43] font-bold">{pkg.idealFor}</span>
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#64748B]">
                    Estimated Turnaround: <span className="text-[#2563EB] font-bold">{pkg.timeline}</span>
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                    Included Deliverables:
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-[#334155]">
                        <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                <Link
                  href={`/contact?package=${pkg.id}`}
                  className={`w-full ${
                    pkg.popular ? "btn-primary" : "btn-secondary"
                  } py-3 text-sm`}
                >
                  {pkg.ctaLabel} →
                </Link>
              </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Enterprise Standards & Trust Guarantees */}
        <div className="mt-16 rounded-2xl border border-[#CBD5E1] bg-white/95 p-8 shadow-xs backdrop-blur-xs sm:p-10">
          <div className="max-w-2xl">
            <span className="badge-navy">Reliability Guarantees</span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#102A43]">
              Engineering Standards Included In Every Contract
            </h3>
            <p className="mt-2 text-sm text-[#64748B]">
              We hold our work to strict institutional quality benchmarks so you never experience technical debt or vendor hostage situations.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {enterpriseStandards.map((std) => (
              <div
                key={std.title}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  {std.icon}
                </div>
                <h4 className="mt-4 font-display text-base font-bold text-[#102A43]">
                  {std.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  {std.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
