import Link from "next/link";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";

interface ScopePackage {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  timeline: string;
  deliverables: string[];
  ctaLabel: string;
}

const packages: ScopePackage[] = [
  {
    id: "corporate-presence",
    name: "Corporate Presence",
    tagline: "Authoritative Next.js site for service firms & hospitality brands.",
    timeline: "2–3 Weeks",
    deliverables: [
      "5–8 custom Figma-designed pages",
      "Next.js & TypeScript (< 1.2s LCP)",
      "LocalBusiness JSON-LD & sitemap",
      "100% GitHub repository ownership",
    ],
    ctaLabel: "Select Corporate",
  },
  {
    id: "growth-engine",
    name: "Growth & CRM Engine",
    tagline: "Technical SEO architecture paired with automated CRM lead routing.",
    popular: true,
    timeline: "3–4 Weeks",
    deliverables: [
      "Everything in Corporate Presence",
      "Full keyword & technical SEO architecture",
      "Instant WhatsApp & n8n CRM alerts",
      "GA4 & Search Console live setup",
    ],
    ctaLabel: "Select Growth",
  },
  {
    id: "enterprise-automation",
    name: "Custom Platform & Ops",
    tagline: "Full-stack custom web apps, portals, and multi-step automations.",
    timeline: "4–6 Weeks",
    deliverables: [
      "Custom web app with database & API",
      "Authentication, portals & RFQ tools",
      "HubSpot / Zoho / Calendar pipelines",
      "60-day priority engineering SLA",
    ],
    ctaLabel: "Select Enterprise",
  },
];

const guarantees = [
  { title: "100% Client Code IP", detail: "Full GitHub handover—zero vendor lock-in." },
  { title: "Speed SLA", detail: "Pre-launch 95+ Lighthouse performance check." },
  { title: "Senior Engineers", detail: "Direct collaboration—no outsourced handoffs." },
  { title: "Zero Plugin Bloat", detail: "Edge-hosted architecture with zero WordPress risk." },
];

export function StandardsSection() {
  return (
    <section id="pricing-scope" className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-20">
      <BackgroundPhoto
        src="/images/it-hd/it-strategy-room.jpg"
        alt="Enterprise partnership consultation"
        animate
        tone="light"
        className="opacity-[0.11]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/92 via-[#F8FAFC]/82 to-[#F8FAFC]/94"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl">
          <span className="badge-cobalt">Transparent Scopes</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
            Predictable Packages. Zero Ambiguity.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
            Every engagement includes fixed deliverables, predictable timelines, and full code ownership.
          </p>
        </RevealOnScroll>

        {/* 3 Crisp Package Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((pkg, idx) => (
            <RevealOnScroll key={pkg.id} delayMs={idx * 60}>
              <div
                className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-colors duration-200 sm:p-7 ${
                  pkg.popular
                    ? "border-t-4 border-[#2563EB] bg-white shadow-md"
                    : "border-[#CBD5E1] bg-white shadow-xs hover:border-[#102A43]/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      {pkg.timeline}
                    </span>
                    {pkg.popular ? <span className="badge-cobalt">Most Selected</span> : null}
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#102A43]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {pkg.tagline}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#334155]">
                        <span className="mt-0.5 font-bold text-[#059669]">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    href={`/contact?package=${pkg.id}`}
                    className={`w-full ${pkg.popular ? "btn-primary" : "btn-secondary"} py-2.5 text-xs`}
                  >
                    {pkg.ctaLabel} →
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Compact 4-Column SLA Row */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-xl border border-[#CBD5E1] bg-white/95 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((g) => (
            <div key={g.title} className="border-l-2 border-[#2563EB] pl-3.5">
              <p className="font-display text-sm font-bold text-[#102A43]">{g.title}</p>
              <p className="mt-0.5 text-xs text-[#64748B]">{g.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
