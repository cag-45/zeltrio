import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";

interface CallToActionSectionProps {
  title?: string;
  description?: string;
}

export function CallToActionSection({
  title = "Have a Project in Mind? Let's Architect the Right Solution.",
  description = "Speak directly with a senior web engineer. We'll review your current site architecture, assess your search landscape, and provide a transparent, fixed-scope blueprint within 48 hours.",
}: CallToActionSectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#1E3A5F] bg-[#102A43] p-8 text-white shadow-xl sm:p-12 lg:p-16">
          {/* Animated Enterprise IT Background Photo */}
          <BackgroundPhoto
            src="/images/it-infra/infra-server-aisle.jpg"
            alt="Enterprise data center server hall"
            animate
            tone="dark"
            className="opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A192F]/92 via-[#102A43]/82 to-[#102A43]/72"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1E3A5F_1px,transparent_1px),linear-gradient(to_bottom,#1E3A5F_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1E3A5F] px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-[#60A5FA]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                Technical Consultation · Zero Obligation
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                {description}
              </p>

              {/* Guarantees */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2E8F0]">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-[#0A192F]">
                    ✓
                  </span>
                  <span>4-Hour Review Turnaround</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2E8F0]">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-[#0A192F]">
                    ✓
                  </span>
                  <span>Direct Senior Engineer</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2E8F0]">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-[#0A192F]">
                    ✓
                  </span>
                  <span>100% Code &amp; Asset Ownership</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <Link
                href="/contact?topic=consultation"
                className="btn-primary w-full sm:w-auto lg:w-full py-3.5 px-8 text-base font-bold shadow-md text-center"
              >
                <span>Schedule Consultation Call</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex w-full sm:w-auto lg:w-full items-center justify-center gap-2 rounded-lg border border-[#334155] bg-[#0A192F]/60 px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A192F] hover:border-[#64748B] transition-colors"
              >
                <span>Email: {siteConfig.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
