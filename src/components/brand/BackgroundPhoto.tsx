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
  className = "opacity-20",
  animate = true,
  tone = "dark",
}: BackgroundPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  const toneFilters =
    tone === "dark"
      ? "brightness-[0.5] contrast-[1.08] saturate-[0.78]"
      : "brightness-[1.04] contrast-[0.95] saturate-[0.55]";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <Image
        src={src}
        alt={alt}
        fill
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
