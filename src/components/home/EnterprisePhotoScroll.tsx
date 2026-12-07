import Image from "next/image";

const techCapabilities = [
  "Next.js Enterprise",
  "TypeScript 5",
  "React 19",
  "n8n CRM Automation",
  "WhatsApp Cloud API",
  "Technical & Local SEO",
  "HubSpot & Zoho Sync",
  "Editorial UI Systems",
  "Vercel Global Edge",
  "JSON-LD Schema",
];

const studioGallery = [
  {
    src: "/images/it-hd/it-coding-laptop.jpg",
    alt: "Software engineer writing production code across dual monitors",
    index: "01",
    caption: "Full-Stack Web Engineering",
  },
  {
    src: "/images/it-hd/it-engineering-duo.jpg",
    alt: "Senior engineer inspecting application telemetry in modern studio",
    index: "02",
    caption: "Systems & Speed Audits",
  },
  {
    src: "/images/it-hd/it-collab-desk.jpg",
    alt: "Consulting team collaborating on client architecture",
    index: "03",
    caption: "Direct Engineering Access",
  },
  {
    src: "/images/it-hd/it-team-meeting.jpg",
    alt: "Digital strategy and mobile analytics planning table",
    index: "04",
    caption: "Search & Growth Mapping",
  },
  {
    src: "/images/it-hd/it-office-briefing.jpg",
    alt: "Cross-functional technical discovery session",
    index: "05",
    caption: "Fixed-Scope Sprint Delivery",
  },
  {
    src: "/images/it-hd/it-strategy-room.jpg",
    alt: "Enterprise agency partnership and handover handshake",
    index: "06",
    caption: "100% Client IP Handover",
  },
];

export function EnterprisePhotoScroll() {
  return (
    <section
      aria-label="Enterprise Engineering Stack and Studio Gallery"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#0F172A] text-white"
    >
      {/* MNC Tech Capabilities Ticker */}
      <div className="group/marquee border-b border-[#1E3A5F] bg-[#0A192F] py-3.5">
        <div className="animate-marquee-fast items-center gap-8">
          {[...techCapabilities, ...techCapabilities].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-8 text-xs font-bold tracking-[0.14em] uppercase"
            >
              <span className={idx % 2 === 0 ? "text-white" : "text-[#60A5FA]"}>
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#334155]" />
            </div>
          ))}
        </div>
      </div>

      {/* Custom HD Photo Scroll Showcase — Swipeable on Phones/Tablets, Smooth Scroll on Desktop */}
      <div className="py-10 sm:py-12">
        <div className="mx-auto mb-6 flex max-w-7xl flex-col justify-between gap-2 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
              Engineering Practice In Focus
            </p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              Inside Our Delivery Standards &amp; Production Studios
            </h2>
          </div>
          <p className="text-xs text-[#94A3B8]">
            Hover or swipe to inspect our engineering workflows
          </p>
        </div>

        {/* Mobile / Tablet Native Snap Carousel */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:hidden">
          {studioGallery.map((photo) => (
            <div
              key={photo.index}
              className="w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#102A43]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="80vw"
                  className="object-cover object-center grayscale-[20%]"
                />
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-white">{photo.caption}</span>
                <span className="font-mono text-[11px] font-bold text-[#60A5FA]">
                  {photo.index}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Continuous Architectural Photo Scroll */}
        <div className="group/marquee hidden overflow-hidden md:block">
          <div className="animate-marquee-slow gap-5 px-2.5">
            {[...studioGallery, ...studioGallery].map((photo, idx) => (
              <div
                key={`${photo.index}-${idx}`}
                className="group w-[360px] shrink-0 overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#102A43] transition-colors duration-300 hover:border-[#60A5FA] lg:w-[400px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="400px"
                    className="object-cover object-center grayscale-[35%] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#1E3A5F] px-4 py-3 text-xs">
                  <span className="font-semibold text-[#E2E8F0] transition-colors group-hover:text-white">
                    {photo.caption}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#60A5FA]">
                    {photo.index}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
