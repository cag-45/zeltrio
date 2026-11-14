import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Technical Scope Consultation",
  description:
    "Schedule a technical consultation with Zeltrio Digital Services. Direct senior engineering review for Next.js Web Development, SEO, and Business Automation.",
  path: "/contact",
  keywords: [
    "contact Zeltrio",
    "website consultation",
    "SEO agency inquiry",
    "business automation quote",
  ],
});

const consultationSteps = [
  {
    step: "01",
    title: "Technical Discovery & Brief",
    detail:
      "Send your current URL or project goals. A senior engineer audits your code structure, mobile speed, search indexing, and lead intake flow.",
  },
  {
    step: "02",
    title: "Actionable Audit Report",
    detail:
      "Within 4 business hours, you receive a direct technical assessment highlighting high-priority bottlenecks and quick-win fixes.",
  },
  {
    step: "03",
    title: "Fixed Scope & Milestone Roadmap",
    detail:
      "If you choose to partner with Zeltrio, you receive a transparent fixed-price proposal with predictable milestone deadlines and zero upsell pressure.",
  },
];

interface ContactPageProps {
  searchParams?: Promise<{ topic?: string; service?: string; package?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  const isAuditTopic = resolvedParams?.topic === "website-audit";
  const initialServiceInterest = isAuditTopic
    ? "Free Website Audit (Speed, SEO & Conversion)"
    : undefined;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="badge-cobalt">Direct Engineering Desk</span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl">
            Schedule a Technical Consultation <br />
            <span className="text-[#2563EB]">or Request a Fixed-Scope Quote</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#64748B]">
            Speak directly with a senior web engineer. We review all submissions
            within 4 business hours and deliver fixed-price milestone blueprints.
          </p>
        </div>
      </section>

      {/* Form & Consultation Protocol */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Direct Info & Protocol */}
          <div className="space-y-6 text-left lg:col-span-5">
            <div className="enterprise-card p-7">
              <span className="badge-navy">Review Protocol</span>
              <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[#102A43]">
                What Happens After You Submit
              </h2>
              <div className="mt-6 space-y-6">
                {consultationSteps.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="font-display text-lg font-extrabold text-[#2563EB]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#102A43]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="enterprise-card p-7">
              <span className="badge-navy">Direct Engineering Contacts</span>
              <h3 className="mt-3 font-display text-lg font-bold text-[#102A43]">
                Official Agency Desk
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#64748B]">Inquiry Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B]">Headquarters</dt>
                  <dd className="mt-0.5 font-medium text-[#102A43]">
                    {siteConfig.businessCity}, {siteConfig.businessRegion},{" "}
                    {siteConfig.businessCountry}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#64748B]">Response SLA</dt>
                  <dd className="mt-0.5 font-bold text-[#059669]">
                    &lt; 4 Business Hours
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <InquiryForm initialServiceInterest={initialServiceInterest} />
          </div>
        </div>
      </section>
    </>
  );
}
