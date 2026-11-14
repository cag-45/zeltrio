import Link from "next/link";
import type { ServiceDefinition } from "@/types";
import { EditorialImage } from "@/components/brand/EditorialImage";

interface ServiceCardProps {
  service: ServiceDefinition;
  priorityImage?: boolean;
}

export function ServiceCard({
  service,
  priorityImage = false,
}: ServiceCardProps) {
  return (
    <article className="enterprise-card flex h-full flex-col overflow-hidden bg-white">
      <div className="p-5 pb-0">
        <EditorialImage
          src={service.imagePath}
          alt={service.imageAlt}
          label={service.title}
          index={service.index}
          priority={priorityImage}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 text-left sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold tracking-wider uppercase text-[#2563EB]">
              Service {service.index}
            </span>
            {service.badge ? (
              <span className="badge-cobalt">
                {service.badge}
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#102A43]">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
            {service.shortSummary}
          </p>

          <div className="mt-5 border-t border-[#E2E8F0] pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
              Included Deliverables:
            </p>
            <ul className="mt-2.5 space-y-2">
              {service.deliverables.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                >
                  <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
          <span className="text-xs font-semibold text-[#64748B]">
            Turnaround: <strong className="text-[#102A43]">{service.timeline}</strong>
          </span>
          <Link
            href={`/services/${service.slug}`}
            className="btn-primary py-2 px-3.5 text-xs font-semibold"
          >
            <span>View Full Scope</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
