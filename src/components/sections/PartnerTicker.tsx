"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface PartnerLogo {
  name: string;
  file: string;
  width: number;
  height: number;
  sizeClass: string;
}

const PARTNERS: PartnerLogo[] = [
  {
    name: "8to18",
    file: "8to18.png",
    width: 451,
    height: 186,
    sizeClass: "h-[26px] sm:h-[30px]",
  },
  {
    name: "AVANT",
    file: "avant.png",
    width: 797,
    height: 186,
    sizeClass: "h-[18px] sm:h-[21px]",
  },
  {
    name: "AroundCampus Group",
    file: "aroundcampus.png",
    width: 798,
    height: 242,
    sizeClass: "h-[28px] sm:h-[32px]",
  },
  {
    name: "JumpForward",
    file: "jumpforward.png",
    width: 817,
    height: 199,
    sizeClass: "h-[24px] sm:h-[27px]",
  },
  {
    name: "CollegiateParent",
    file: "collegiate-parent.png",
    width: 718,
    height: 117,
    sizeClass: "h-[18px] sm:h-[21px]",
  },
  {
    name: "ACTIVE Network",
    file: "active-network.png",
    width: 742,
    height: 200,
    sizeClass: "h-[24px] sm:h-[27px]",
  },
  {
    name: "Vera Bradley",
    file: "vera-bradley.png",
    width: 849,
    height: 199,
    sizeClass: "h-[24px] sm:h-[28px]",
  },
  {
    name: "alice",
    file: "alice.png",
    width: 424,
    height: 271,
    sizeClass: "h-[28px] sm:h-[32px]",
  },
];

export function PartnerTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Quadruple list so translating -50% loops seamlessly across wide viewports
  const marqueeList = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <div
      ref={containerRef}
      className="partner-ticker-bar relative w-full overflow-hidden select-none z-20 py-5 sm:py-6 transition-colors duration-300"
    >
      {/* Left & Right Smooth Fade Masks */}
      <div
        aria-hidden="true"
        className="partner-ticker-fade-left pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-20"
      />
      <div
        aria-hidden="true"
        className="partner-ticker-fade-right pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-20"
      />

      <div className="relative z-10 flex w-full">
        <div
          className="partner-ticker-track flex shrink-0 items-center gap-3.5 sm:gap-4 px-2"
          style={{ animationPlayState: isInView ? "running" : "paused" }}
        >
          {marqueeList.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="partner-ticker-card group relative h-[58px] sm:h-[66px] w-[166px] sm:w-[194px] px-5 sm:px-6 rounded-xl flex items-center justify-center shrink-0 overflow-hidden transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5"
            >
              {/* Subtle top-down liquid glass specular sheen */}
              <div
                aria-hidden="true"
                className="partner-ticker-sheen pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-50 group-hover:opacity-80 transition-opacity duration-300"
              />

              <Image
                src={`/images/partners/dark/${partner.file}`}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className={`img-dark-mode relative z-10 w-auto max-w-full object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300 ${partner.sizeClass}`}
              />
              <Image
                src={`/images/partners/light/${partner.file}`}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className={`img-light-mode relative z-10 w-auto max-w-full object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300 ${partner.sizeClass}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
