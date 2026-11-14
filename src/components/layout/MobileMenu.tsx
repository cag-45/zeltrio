"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { NavigationItem } from "@/types";

interface MobileMenuProps {
  items: NavigationItem[];
}

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#102A43] shadow-sm hover:bg-[#F8FAFC]"
      >
        <span>{isOpen ? "Close" : "Menu"}</span>
      </button>

      {isOpen ? (
        <div
          id="mobile-navigation-panel"
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#E2E8F0] bg-white px-4 py-6 shadow-xl sm:px-6"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1 text-left"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-base font-semibold text-[#102A43] transition-colors hover:bg-[#F1F5F9] hover:text-[#2563EB]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-4 border-t border-[#E2E8F0] pt-4">
              <Link
                href="/contact?topic=consultation"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full py-3"
              >
                Book a Consultation
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
