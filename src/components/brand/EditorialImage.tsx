"use client";

import { useState } from "react";
import Image from "next/image";

interface EditorialImageProps {
  src: string;
  alt: string;
  label: string;
  index: string;
  priority?: boolean;
  sizes?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  label,
  index,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  aspectClass = "aspect-[4/3]",
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] shadow-sm ${aspectClass}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-6 text-[#102A43]">
          <span className="text-xs font-bold tracking-wider uppercase text-[#2563EB]">
            Service {index}
          </span>
          <div>
            <p className="font-display text-xl font-bold text-[#102A43]">{label}</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Zeltrio Digital Services Production Practice
            </p>
          </div>
        </div>
      ) : (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized
            priority={priority}
            sizes={sizes}
            onError={() => setFailed(true)}
            className="object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#102A43] shadow-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span>Practice {index}</span>
          </div>
        </>
      )}
    </div>
  );
}
