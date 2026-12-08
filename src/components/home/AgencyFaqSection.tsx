"use client";

import { useState } from "react";
import Link from "next/link";
import { homeAgencyFaqs } from "@/lib/schema";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";

export function AgencyFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="agency-faq"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
    >
      {/* Subtle Animated HD Studio Background */}
      <BackgroundPhoto
        src="/images/it-hd/it-team-meeting.jpg"
        alt="Zeltrio digital strategy workshop"
        animate
        tone="light"
        className="opacity-[0.10]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/92 via-[#F8FAFC]/82 to-[#F8FAFC]/94"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Intro Column */}
          <RevealOnScroll direction="left" className="lg:col-span-5">
            <span className="badge-cobalt">Agency Evaluation Guide</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
              How Zeltrio Compares Against Traditional Agencies
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              When business founders compare top web development and digital agencies, the real difference comes down to code architecture, search structure, and workflow automation ownership.
            </p>

            <div className="mt-6 rounded-xl border border-[#CBD5E1] bg-white p-5 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Engineering Guarantee
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#102A43]">
                Direct access to the engineers building your product—no account-manager handoffs or bloated retainers.
              </p>
              <Link
                href="/contact?topic=website-audit"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>Request Free Technical Audit</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </RevealOnScroll>

          {/* Right Accordion Column */}
          <RevealOnScroll direction="right" delayMs={80} className="space-y-3 lg:col-span-7">
            {homeAgencyFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-xl border transition-all ${
                    isOpen
                      ? "border-[#2563EB]/40 bg-white shadow-md"
                      : "border-[#E2E8F0] bg-white/90 hover:border-[#CBD5E1]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#102A43]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-transform duration-200 ${
                        isOpen
                          ? "rotate-45 border-[#2563EB] bg-[#2563EB] text-white"
                          : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="border-t border-[#F1F5F9] px-6 pt-3 pb-5 text-sm leading-relaxed text-[#475569]">
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
