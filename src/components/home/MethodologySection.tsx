import Link from "next/link";
import { BackgroundPhoto } from "@/components/brand/BackgroundPhoto";
import { RevealOnScroll } from "@/components/ui/InteractiveMotion";

const steps = [
  {
    step: "01",
    title: "Discovery & Audit",
    duration: "Week 1",
    objective: "Map commercial goals, keyword clusters, and technical scope before writing code.",
  },
  {
    step: "02",
    title: "Figma UI System",
    duration: "Week 1–2",
    objective: "Craft clean responsive layouts aligned to brand standards and mobile booking flows.",
  },
  {
    step: "03",
    title: "Build & Automate",
    duration: "Week 2–3",
    objective: "Engineer Next.js App Router code, JSON-LD schema, and WhatsApp/CRM workflows.",
  },
  {
    step: "04",
    title: "Launch & Handover",
    duration: "Week 4",
    objective: "Pass 95+ Lighthouse checks, configure edge DNS, and transfer full GitHub ownership.",
  },
];

export function MethodologySection() {
  return (
    <section id="architecture" className="relative overflow-hidden border-b border-[#E2E8F0] bg-white py-14 lg:py-20">
      <BackgroundPhoto
        src="/images/it-hd/it-collab-desk.jpg"
        alt="Engineering team executing milestone delivery"
        animate
        tone="light"
        className="opacity-[0.11]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/92 via-white/82 to-white/94"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="badge-cobalt">How We Deliver</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl">
              4-Step Engineering Sprint
            </h2>
          </div>
          <Link href="/process" className="text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]">
            Full Milestone Guide →
          </Link>
        </RevealOnScroll>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <RevealOnScroll key={s.step} delayMs={idx * 60}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#CBD5E1] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#2563EB]/60">
                <div>
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                    <span className="font-mono text-lg font-extrabold text-[#2563EB]">{s.step}</span>
                    <span className="badge-navy">{s.duration}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#102A43]">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">{s.objective}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
