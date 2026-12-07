import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { CountUpMetric } from "@/components/ui/CountUpMetric";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#1E3A5F] bg-[#0A192F] pt-12 pb-16 text-white lg:pt-20 lg:pb-24">
      {/* Subtle Enterprise IT Background Photography */}
      <BackgroundPhoto
        src="/images/it-hd/it-coding-laptop.jpg"
        alt="Senior software engineering workstation running production code and telemetry"
        priority
        animate
        tone="dark"
        className="opacity-30"
      />

      {/* Deep Navy Architectural Scrim & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 via-[#102A43]/88 to-[#0A192F]/95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_70%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Authoritative MNC Value Proposition */}
          <div className="text-left lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#334155] bg-[#102A43]/90 py-1.5 pl-2 pr-4 text-xs font-bold tracking-wider uppercase text-white shadow-sm backdrop-blur-md">
              <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-[#60A5FA] bg-white">
                <Image
                  src="/images/zeltrio-logo.jpg"
                  alt="Zeltrio Digital Services Official Emblem"
                  width={24}
                  height={24}
                  unoptimized
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <span>{siteConfig.legalName}</span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]">
              Grow your business. <br />
              <span className="text-[#60A5FA]">We engineer your digital future.</span>
            </h1>

            <p className="mt-5 text-base font-medium text-[#E2E8F0] sm:text-lg">
              Custom Next.js websites, technical SEO, digital marketing, and CRM workflow automation — built by senior engineers under one roof.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Partner with an engineering-first digital agency trusted by D2C brands, hospitality venues, and custom SaaS platforms. We replace slow templates with sub-second web applications, automated WhatsApp &amp; CRM lead pipelines, and 100% client code ownership.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?topic=consultation"
                className="btn-primary px-6 py-3 text-sm sm:text-base shadow-lg"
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
                href="/#case-studies"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#334155] bg-[#102A43]/80 px-6 py-3 font-display text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#60A5FA] hover:bg-[#1E3A5F] sm:text-base"
              >
                Explore Live Client Work
              </Link>
            </div>

            {/* Dynamic Count-Up Metrics Bar */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#1E3A5F] pt-6 sm:mt-12 sm:gap-6">
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <CountUpMetric end={100} suffix="%" />
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#94A3B8]">
                  Client Code Ownership
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-extrabold text-[#60A5FA] sm:text-3xl">
                  <CountUpMetric end={1.2} decimals={1} prefix="< " suffix="s" />
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#94A3B8]">
                  Mobile Load Speed SLA
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-extrabold text-[#34D399] sm:text-3xl">
                  <CountUpMetric end={30} prefix="< " suffix="s" />
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#94A3B8]">
                  CRM &amp; WhatsApp Routing
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial MNC Engineering Photograph (No Dots / No Chrome Bar / No 3D Tilt) */}
          <div className="lg:col-span-6">
            <div className="group relative mx-auto max-w-xl overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#0F172A] shadow-2xl transition-colors duration-300 hover:border-[#3B82F6]/60 lg:max-w-none">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <Image
                  src="/images/it-hd/it-engineering-duo.jpg"
                  alt="Senior software engineer developing production web systems on dual monitors at Zeltrio studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A192F]/80 via-[#0A192F]/10 to-transparent"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E3A5F] bg-[#0F172A] px-5 py-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
                    Direct Senior Engineering
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    Next.js 16 · TypeScript · n8n CRM Automation
                  </p>
                </div>
                <span className="text-xs font-medium text-[#94A3B8]">
                  Hyderabad, India · Global Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
