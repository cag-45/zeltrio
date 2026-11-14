"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "hero";
  priority?: boolean;
  showText?: boolean;
}

const sizeClasses: Record<
  NonNullable<BrandLogoProps["size"]>,
  { outer: string; px: number; textSize: string; subTextSize: string }
> = {
  sm: { outer: "h-10 w-10", px: 40, textSize: "text-base", subTextSize: "text-[10px]" },
  md: { outer: "h-12 w-12", px: 48, textSize: "text-lg", subTextSize: "text-[11px]" },
  lg: { outer: "h-16 w-16", px: 64, textSize: "text-xl", subTextSize: "text-xs" },
  hero: {
    outer: "h-24 w-24 sm:h-28 sm:w-28",
    px: 112,
    textSize: "text-2xl sm:text-3xl",
    subTextSize: "text-xs sm:text-sm",
  },
};

export function BrandLogo({ size = "sm", priority = false, showText = false }: BrandLogoProps) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const dimensions = sizeClasses[size];

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-white p-0.5 border border-[#E2E8F0] shadow-sm ${dimensions.outer}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full">
          {imageUnavailable ? (
            <div className="flex h-full w-full items-center justify-center bg-[#102A43] text-white font-bold text-sm">
              Z
            </div>
          ) : (
            <Image
              src="/images/zeltrio-logo.jpg"
              alt="Zeltrio Digital Services Official Brand Logo"
              width={dimensions.px}
              height={dimensions.px}
              priority={priority}
              unoptimized
              sizes={`${dimensions.px}px`}
              onError={() => setImageUnavailable(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      {showText ? (
        <div className="flex flex-col text-left">
          <span className={`font-display font-bold tracking-tight text-[#102A43] ${dimensions.textSize}`}>
            {siteConfig.brandName}
          </span>
          <span className={`font-semibold tracking-wider uppercase text-[#64748B] ${dimensions.subTextSize}`}>
            {siteConfig.subtitle}
          </span>
        </div>
      ) : null}
    </div>
  );
}
