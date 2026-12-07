import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#1E3A5F] bg-[#102A43] text-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" />
              <div>
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  {siteConfig.brandName}
                </span>
                <span className="block text-[11px] font-semibold tracking-wider uppercase text-[#94A3B8]">
                  {siteConfig.subtitle}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              We engineer custom Next.js web applications, execute data-backed SEO
              search architecture, and build automated lead pipelines with 100% code
              ownership. Direct, transparent deliverables for businesses ready to scale.
            </p>

            <div className="mt-6 flex items-center gap-3 text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A5F] px-3 py-1 font-semibold text-[#60A5FA]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                Direct Senior Engineering
              </span>
              <span>•</span>
              <span>Zero Agency Lock-In</span>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <p className="font-display text-sm font-bold tracking-wider uppercase text-white">
              Core Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link href="/services/website-development" className="hover:text-white transition-colors">
                  Web Application Development
                </Link>
              </li>
              <li>
                <Link href="/services/seo-services" className="hover:text-white transition-colors">
                  Technical &amp; Local SEO
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="hover:text-white transition-colors">
                  Performance Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/business-automation" className="hover:text-white transition-colors">
                  Business Process Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Case Studies Column */}
          <div>
            <p className="font-display text-sm font-bold tracking-wider uppercase text-white">
              Client Portfolio
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <a
                  href="https://www.vrfreshcreamery.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  VR Fresh Creamery (Web &amp; CRM)
                </a>
              </li>
              <li>
                <a
                  href="https://silverspecialitycoffee.lovable.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  SILVER Specialty Coffee (Design)
                </a>
              </li>
              <li>
                <a
                  href="https://flexrank-two.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  FlexRank Platform (Custom Build)
                </a>
              </li>
              <li>
                <Link href="/#case-studies" className="hover:text-white transition-colors">
                  All Production Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <p className="font-display text-sm font-bold tracking-wider uppercase text-white">
              Get in Touch
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <a
                  href="mailto:contact@zeltriodigital.online"
                  className="hover:text-white transition-colors font-medium text-[#60A5FA]"
                >
                  contact@zeltriodigital.online
                </a>
              </li>
              <li className="text-xs text-[#94A3B8]">
                Hyderabad, Telangana, India
              </li>
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                >
                  Book Discovery Call →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#1E3A5F] pt-8 text-xs text-[#94A3B8] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/process" className="hover:text-white transition-colors">
              Engineering SLA
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
