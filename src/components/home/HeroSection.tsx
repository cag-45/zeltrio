import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Subtle enterprise background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#F1F5F9_1px,transparent_1px),linear-gradient(to_bottom,#F1F5F9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Direct, Non-AI Value Proposition */}
          <div className="text-left lg:col-span-6">
            {/* Enterprise Tag with Official Logo Emblem */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] py-1 pl-1.5 pr-4 text-xs font-bold tracking-wider text-[#102A43]">
              <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-[#93C5FD] bg-white shadow-xs">
                <Image
                  src="/images/zeltrio-logo.jpg"
                  alt="Zeltrio Digital Services Emblem"
                  width={24}
                  height={24}
                  unoptimized
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="uppercase">{siteConfig.legalName}</span>
              <span className="text-[#94A3B8]">|</span>
              <span className="text-[#2563EB]">Modern Enterprise Technology</span>
            </div>

            {/* Exact Option A Headline */}
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Grow your business. <br />
              <span className="text-[#2563EB]">We build your digital future.</span>
            </h1>

            {/* Exact Option A Subtitle + Direct Scope Explanation */}
            <p className="mt-5 text-lg font-medium text-[#334155]">
              Websites, SEO, digital marketing and business automation — all under one roof.
            </p>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#64748B]">
              Engineered for growing service firms, healthcare clinics, and commercial businesses.
              We replace slow, generic templates with custom Next.js web applications,
              high-intent search architecture, and automated lead capture workflows with
              100% client code ownership.
            </p>

            {/* Dual CTAs matching Option A */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?topic=consultation"
                className="btn-primary px-6 py-3 text-base shadow-sm"
              >
                <span>Book a Consultation</span>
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

              <Link
                href="#services"
                className="btn-secondary px-6 py-3 text-base"
              >
                Our Services &amp; Deliverables
              </Link>
            </div>

            {/* Metrics Strip matching Option A */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-6 sm:gap-6">
              <div>
                <p className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
                  50+
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                  Projects &amp; Websites
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-extrabold text-[#2563EB] sm:text-3xl">
                  100%
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                  Client-Owned Code
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
                  4+
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                  Core Tech Services
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic Multi-Device Showcase (Laptop + Mobile UI) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 shadow-xl sm:p-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white shadow-sm">
                  <Image
                    src="/images/hero-enterprise-showcase.svg"
                    alt="Zeltrio Enterprise Web Application and Mobile Booking Interface Showcase"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>

                {/* Sub-strip with live trust proof */}
                <div className="mt-3 flex items-center justify-between px-2 text-xs font-medium text-[#64748B]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#059669]" />
                    Verified Production Deployment
                  </span>
                  <span className="font-semibold text-[#102A43]">
                    Lighthouse Target: 99/100
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
