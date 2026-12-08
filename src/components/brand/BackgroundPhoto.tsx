"use client";

import { useState } from "react";
import Image from "next/image";

interface BackgroundPhotoProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  animate?: boolean;
  tone?: "dark" | "light";
}

export function BackgroundPhoto({
  src,
  alt,
  priority = false,
  className = "opacity-35",
  animate = true,
  tone = "dark",
}: BackgroundPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  const toneFilters =
    tone === "dark"
      ? "brightness-[0.72] contrast-[1.06] saturate-[0.88]"
      : "brightness-[1.02] contrast-[0.98] saturate-[0.75]";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        sizes="100vw"
        onError={() => setFailed(true)}
        className={`object-cover object-center ${toneFilters} ${
          animate ? "animate-ken-burns" : ""
        } ${className}`}
      />
    </div>
  );
}
