"use client";

import { useState, type FormEvent } from "react";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/config/site";
import { validateContactPayload } from "@/lib/validation";
import type { ContactSubmissionPayload } from "@/types";

const timelineOptions = [
  "Immediate Start Within Two Weeks",
  "Planned Launch Within One Month",
  "Longer Project Across One Quarter",
  "Exploratory Scope Consultation",
];

const initialFormState: ContactSubmissionPayload = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  serviceInterest: servicesData[0]?.title || "Website Development",
  projectTimeline: timelineOptions[0],
  projectDetails: "",
};

function buildDirectMailtoHref(
  payload: ContactSubmissionPayload,
  toEmail: string,
  ccEmail: string
): string {
  const subject = `Zeltrio Project Inquiry from ${payload.fullName}`;
  const body = [
    `Full Name: ${payload.fullName}`,
    `Business Email: ${payload.businessEmail}`,
    `Company or Brand: ${payload.companyName || "Not Specified"}`,
    `Service Interest: ${payload.serviceInterest}`,
    `Preferred Timeline: ${payload.projectTimeline}`,
    "",
    "Project Goals and Scope:",
    payload.projectDetails,
  ].join("\n");

  const ccQuery = ccEmail ? `&cc=${encodeURIComponent(ccEmail)}` : "";
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}${ccQuery}&body=${encodeURIComponent(body)}`;
}

interface InquiryFormProps {
  inquiryEmails?: readonly string[];
  initialServiceInterest?: string;
}

export function InquiryForm({
  inquiryEmails = siteConfig.inquiryEmails,
  initialServiceInterest,
}: InquiryFormProps) {
  const [formState, setFormState] = useState<ContactSubmissionPayload>(() => ({
    ...initialFormState,
    serviceInterest:
      initialServiceInterest ||
      servicesData[0]?.title ||
      "Website Development",
  }));
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactSubmissionPayload, string>>
  >({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackMailtoHref, setFallbackMailtoHref] = useState<string | null>(
    null
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);
    setIsSuccess(false);
    setFallbackMailtoHref(null);

    if (honeypot.trim().length > 0) {
      return;
    }

    const validation = validateContactPayload(formState);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setStatusMessage("Please review the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const apiResponse = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.sanitized),
      });

      if (apiResponse.ok) {
        setIsSuccess(true);
        setStatusMessage(
          "Thank you. Your inquiry has been received. A senior engineer will review your details and respond within 4 business hours."
        );
        setFormState(initialFormState);
        return;
      }

      const targetToEmail = inquiryEmails[0] || siteConfig.contactEmail;
      const targetCcEmail =
        inquiryEmails.length > 1
          ? inquiryEmails.slice(1).join(",")
          : siteConfig.ccEmail;

      const formSubmitResponse = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(targetToEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: validation.sanitized.fullName,
            email: validation.sanitized.businessEmail,
            company: validation.sanitized.companyName || "Not Specified",
            service: validation.sanitized.serviceInterest,
            timeline: validation.sanitized.projectTimeline,
            message: validation.sanitized.projectDetails,
            _subject: `New Zeltrio Project Inquiry From ${validation.sanitized.fullName}`,
            ...(targetCcEmail ? { _cc: targetCcEmail } : {}),
            _replyto: validation.sanitized.businessEmail,
            _template: "table",
            _url: window.location.href,
          }),
        }
      );

      const formSubmitResult = (await formSubmitResponse.json()) as {
        success?: string | boolean;
        message?: string;
      };

      const rawMessage = String(formSubmitResult.message || "");
      const delivered =
        formSubmitResponse.ok &&
        formSubmitResult.success !== "false" &&
        formSubmitResult.success !== false;

      if (!delivered) {
        setFallbackMailtoHref(
          buildDirectMailtoHref(
            validation.sanitized,
            targetToEmail,
            targetCcEmail
          )
        );
        setStatusMessage(
          rawMessage ||
            "Automated email relay could not complete. Please use the direct email button below."
        );
        return;
      }

      setIsSuccess(true);
      setStatusMessage(
        "Thank you. Your inquiry has been delivered directly to our engineering desk. We will respond within 4 business hours."
      );
      setFormState(initialFormState);
    } catch {
      setFallbackMailtoHref(
        buildDirectMailtoHref(
          validation.sanitized,
          siteConfig.contactEmail,
          siteConfig.ccEmail
        )
      );
      setStatusMessage(
        "Unable to reach the automated delivery service. Please use the direct email button below."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="enterprise-card p-6 text-left sm:p-10"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="websiteReference">Leave Empty</label>
        <input
          id="websiteReference"
          name="websiteReference"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="border-b border-[#E2E8F0] pb-6">
        <span className="badge-cobalt">Project Inquiry</span>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#102A43]">
          Request a Technical Scope &amp; Fixed Quote
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          Inquiries are delivered directly to {inquiryEmails.join(", ")}. Our engineering
          team reviews all submissions within 4 business hours.
        </p>
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-[#102A43]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.fullName)}
            value={formState.fullName}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, fullName: e.target.value }))
            }
            placeholder="e.g. Dr. Rajesh Sharma"
            className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName ? (
            <p className="mt-1.5 text-xs font-semibold text-[#DC2626]">
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-bold uppercase tracking-wider text-[#102A43]"
          >
            Business Email *
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.businessEmail)}
            value={formState.businessEmail}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                businessEmail: e.target.value,
              }))
            }
            placeholder="e.g. rsharma@company.com"
            className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {fieldErrors.businessEmail ? (
            <p className="mt-1.5 text-xs font-semibold text-[#DC2626]">
              {fieldErrors.businessEmail}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-bold uppercase tracking-wider text-[#102A43]"
          >
            Company or Practice Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={formState.companyName}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, companyName: e.target.value }))
            }
            placeholder="e.g. Apex Health Logistics"
            className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="serviceInterest"
            className="block text-xs font-bold uppercase tracking-wider text-[#102A43]"
          >
            Primary Service Interest
          </label>
          <select
            id="serviceInterest"
            name="serviceInterest"
            value={formState.serviceInterest}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                serviceInterest: e.target.value,
              }))
            }
            className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          >
            <option value="Free Website Audit (Speed, SEO & Conversion)">
              Free Website Audit (Speed, SEO & Conversion)
            </option>
            {servicesData.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Growth Engine & Search Package">
              Growth Engine & Search Package
            </option>
            <option value="Enterprise Web App & Automation Package">
              Enterprise Web App & Automation Package
            </option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="projectTimeline"
            className="block text-xs font-bold uppercase tracking-wider text-[#102A43]"
          >
            Estimated Timeline
          </label>
          <select
            id="projectTimeline"
            name="projectTimeline"
            value={formState.projectTimeline}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                projectTimeline: e.target.value,
              }))
            }
            className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          >
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="projectDetails"
            className="block text-xs font-bold uppercase tracking-wider text-[#102A43]"
          >
            Project Goals, Scope &amp; Current URL *
          </label>
          <textarea
            id="projectDetails"
            name="projectDetails"
            rows={5}
            required
            aria-invalid={Boolean(fieldErrors.projectDetails)}
            value={formState.projectDetails}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                projectDetails: e.target.value,
              }))
            }
            placeholder="Share your current website URL for a free audit, or describe what you want built (Next.js web application, SEO search architecture, or WhatsApp/CRM lead automation)..."
            className="mt-2 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {fieldErrors.projectDetails ? (
            <p className="mt-1.5 text-xs font-semibold text-[#DC2626]">
              {fieldErrors.projectDetails}
            </p>
          ) : null}
        </div>
      </div>

      {statusMessage ? (
        <div
          role="status"
          className={`mt-6 rounded-md border p-4 text-sm font-medium ${
            isSuccess
              ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
              : "border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]"
          }`}
        >
          <p>{statusMessage}</p>
          {fallbackMailtoHref ? (
            <a
              href={fallbackMailtoHref}
              className="btn-primary mt-3 inline-block text-xs uppercase tracking-wider"
            >
              Send via Email App
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
        <p className="text-xs text-[#64748B]">
          🔒 All inquiries remain strictly confidential. Non-disclosure upon request.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="btn-primary px-8 py-3 text-sm disabled:opacity-60"
        >
          {isSubmitting ? "Submitting Inquiry..." : "Submit Technical Scope"}
        </button>
      </div>
    </form>
  );
}
