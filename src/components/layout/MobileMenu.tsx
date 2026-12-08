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
      {/* Classic 3 Horizontal Sticks Animated Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="relative flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-lg border border-[#CBD5E1] bg-white shadow-xs transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#F8FAFC]"
      >
        <span
          aria-hidden="true"
          className={`block h-[2px] w-5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen
              ? "translate-y-[7px] rotate-45 bg-[#2563EB]"
              : "bg-[#102A43]"
          }`}
        />
        <span
          aria-hidden="true"
          className={`block h-[2px] w-5 rounded-full transition-all duration-200 ease-out ${
            isOpen ? "scale-x-0 opacity-0 bg-[#2563EB]" : "bg-[#102A43]"
          }`}
        />
        <span
          aria-hidden="true"
          className={`block h-[2px] w-5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen
              ? "-translate-y-[7px] -rotate-45 bg-[#2563EB]"
              : "bg-[#102A43]"
          }`}
        />
      </button>

      {/* Smooth Animated Dropdown Panel */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!isOpen}
        className={`absolute inset-x-0 top-full z-40 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "pointer-events-auto grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden border-b border-[#E2E8F0] bg-white/98 shadow-2xl backdrop-blur-md">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 text-left sm:px-6"
          >
            {items.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{
                  transitionDelay: isOpen ? `${idx * 45}ms` : "0ms",
                }}
                className={`flex min-h-[46px] items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-semibold text-[#102A43] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F1F5F9] hover:text-[#2563EB] ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-2 opacity-0"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#94A3B8]" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}

            <div
              style={{
                transitionDelay: isOpen ? `${items.length * 45}ms` : "0ms",
              }}
              className={`mt-3 border-t border-[#E2E8F0] pt-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              }`}
            >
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
      </div>
    </div>
  );
}
