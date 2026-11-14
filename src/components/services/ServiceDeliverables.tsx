import type { ServiceDefinition } from "@/types";

interface ServiceDeliverablesProps {
  service: ServiceDefinition;
}

export function ServiceDeliverables({ service }: ServiceDeliverablesProps) {
  return (
    <div className="space-y-16 text-left">
      <section>
        <span className="badge-cobalt">Included Specifications</span>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
          Core Deliverables for {service.title}
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {service.deliverables.map((item, idx) => (
            <div
              key={item.title}
              className="enterprise-card p-6 sm:p-7"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Deliverable 0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#102A43]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="enterprise-card p-7 sm:p-8">
          <span className="badge-navy">Ideal Fit</span>
          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#102A43]">
            Best Suited for These Organizations
          </h3>
          <ul className="mt-5 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
            {service.idealFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 py-3.5 text-sm text-[#475569]"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="enterprise-card border-[#BFDBFE] bg-[#EFF6FF] p-7 sm:p-8">
          <span className="badge-cobalt">Commercial Impact</span>
          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#1E40AF]">
            Measurable Outcomes After Delivery
          </h3>
          <ul className="mt-5 divide-y divide-[#BFDBFE] border-t border-[#BFDBFE]">
            {service.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2.5 py-3.5 text-sm font-semibold text-[#1E3A8A]"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
