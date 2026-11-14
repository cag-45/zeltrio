import type { NavigationItem, SocialLinkItem } from "@/types";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.zeltriodigital.online";

const primaryEmail =
  process.env.CONTACT_EMAIL || "contact@zeltriodigital.online";
const rawCcEmails = process.env.CONTACT_CC_EMAIL || "";
const ccEmails = rawCcEmails
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean);
const ccEmail = ccEmails.join(",");

export const siteConfig = {
  brandName: "Zeltrio",
  legalName: "Zeltrio Digital Services",
  subtitle: "Digital Services",
  tagline: "Create • Innovate • Grow",
  taglineParts: ["Create", "Innovate", "Grow"] as const,
  taglineText: "Create • Innovate • Grow",
  description:
    "Zeltrio Digital Services delivers high-speed Website Development, SEO Services, Digital Marketing, Creator Launch Journeys, and Business Automation engineered to accelerate your business growth.",
  url: rawSiteUrl.replace(/\/+$/, ""),
  locale: "en_US",
  // Google Analytics 4 (GA4) Measurement ID (e.g. G-XXXXXXXXXX)
  // PASTE YOUR MEASUREMENT ID HERE (or set NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.local)
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-TBXZCSRF",
  contactEmail: primaryEmail,
  ccEmail,
  ccEmails,
  inquiryEmails: (ccEmails.length > 0 ? [primaryEmail, ...ccEmails] : [primaryEmail]) as readonly string[],
  inquiryMailtoHref: `mailto:${primaryEmail}?${ccEmail ? `cc=${encodeURIComponent(ccEmail)}&` : ""}subject=${encodeURIComponent("Project Consultation Inquiry for Zeltrio Digital Services")}`,
  businessCity: process.env.NEXT_PUBLIC_BUSINESS_CITY || "Hyderabad",
  businessRegion: process.env.NEXT_PUBLIC_BUSINESS_REGION || "Telangana",
  businessCountry: process.env.NEXT_PUBLIC_BUSINESS_COUNTRY || "India",
  logoPath: "/images/zeltrio-logo.svg",
  heroBackgroundPath: "/images/hero-team-working.jpg",
  studioBackgroundPath: "/images/studio-collaboration-bg.jpg",
  socialLinks: [
    {
      name: "Instagram",
      handle: "zeltriodigital_service",
      href: "https://www.instagram.com/zeltriodigital_service?psln=MXJweGpxbTNybGk0Mw==",
      description:
        "Follow our studio projects, creative campaigns, and creator launch highlights on Instagram.",
    },
    {
      name: "X",
      handle: "zeltrio_agency",
      href: "https://x.com/zeltrio_agency",
      description:
        "Read web engineering notes, search insights, and agency updates on X.",
    },
  ] satisfies SocialLinkItem[],
  primaryNavigation: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Services",
      href: "/services",
    },
    {
      label: "Process",
      href: "/process",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ] satisfies NavigationItem[],
  legalNavigation: [
    {
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      label: "Terms of Service",
      href: "/terms-of-service",
    },
  ] satisfies NavigationItem[],
};
