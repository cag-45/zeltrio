import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug, servicesData } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { EditorialImage } from "@/components/brand/EditorialImage";
import { ServiceDeliverables } from "@/components/services/ServiceDeliverables";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { CallToActionSection } from "@/components/home/CallToActionSection";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "Requested service scope could not be located.",
      path: "/services",
    });
  }

  return buildPageMetadata({
    title: `${service.title} | Scope & Deliverables`,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
    imagePath: service.imagePath,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((item) => item.slug !== service.slug);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd data={buildFaqSchema(service.faqs)} />

      {/* Hero Header */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-[#64748B]"
          >
            <Link href="/" className="hover:text-[#2563EB]">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#2563EB]">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#102A43] font-bold">{service.title}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-cobalt">
                  Practice 0{service.index}
                </span>
                {service.badge ? (
                  <span className="badge-navy">{service.badge}</span>
                ) : null}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>

              <p className="mt-3 text-lg font-semibold text-[#2563EB]">
                {service.headline}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="btn-primary"
                >
                  Request Scope &amp; Fixed Quote
                </Link>
                <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#64748B]">
                  Estimated Delivery: <strong className="text-[#102A43]">{service.timeline}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src={service.imagePath}
                alt={service.imageAlt}
                label={service.title}
                index={service.index}
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & FAQs */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <ServiceDeliverables service={service} />
          <ServiceFaqAccordion faqs={service.faqs} serviceTitle={service.title} />
        </div>
      </section>

      {/* Other Services */}
      <section className="border-b border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="badge-navy">Connected Ecosystem</span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#102A43]">
            Explore Connected Practices
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherServices.map((other) => (
              <div
                key={other.slug}
                className="enterprise-card flex flex-col justify-between p-6"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Practice {other.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#102A43]">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {other.shortSummary}
                  </p>
                </div>
                <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                  <Link
                    href={`/services/${other.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>View Specifications</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}
