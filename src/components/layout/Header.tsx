"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Header() {
  const pathname = usePathname();

  if (pathname?.startsWith("/demos")) {
    return null;
  }

  const navItems = [
    { label: "Services", href: "/#services" },
    { label: "Case Studies", href: "/#case-studies" },
    { label: "Architecture", href: "/#architecture" },
    { label: "Pricing & Scope", href: "/#pricing-scope" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <BrandLogo size="sm" priority />
          <div className="flex flex-col text-left">
            <span className="font-display text-lg font-bold tracking-tight text-[#102A43]">
              {siteConfig.brandName}
            </span>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748B]">
              {siteConfig.subtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="mailto:contact@zeltriodigital.online"
            className="hidden text-xs font-semibold text-[#64748B] hover:text-[#102A43] xl:inline-block"
          >
            contact@zeltriodigital.online
          </a>

          <Link
            href="/contact?topic=consultation"
            className="btn-primary"
          >
            <span>Book a Consultation</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
