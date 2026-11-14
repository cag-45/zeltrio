"use client";

import { useState } from "react";
import type { ServiceFaqItem } from "@/types";

interface ServiceFaqAccordionProps {
  faqs: ServiceFaqItem[];
  serviceTitle: string;
}

export function ServiceFaqAccordion({
  faqs,
  serviceTitle,
}: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="enterprise-card p-7 text-left sm:p-10">
      <span className="badge-navy">Common Questions</span>
      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
        Frequently Asked Questions About {serviceTitle}
      </h2>

      <div className="mt-8 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-6 text-left"
              >
                <span className="font-display text-base font-bold text-[#102A43] sm:text-lg">
                  {faq.question}
                </span>
                <span
                  className={`shrink-0 rounded-md border px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-all ${
                    isOpen
                      ? "border-[#2563EB] bg-[#2563EB] text-white"
                      : "border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B] hover:border-[#94A3B8]"
                  }`}
                >
                  {isOpen ? "Close" : "Open"}
                </span>
              </button>

              {isOpen ? (
                <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
                  {faq.answer}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
