"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { CALENDAR_EVENTS, SEASON_HEADER } from "@/data/siteContent";
import { SkewedButton } from "./SkewedButton";

const DISCIPLINE_COLOR: Record<"ESPRESSO" | "TEA & MATCHA" | "POUR OVER", string> = {
  ESPRESSO: "text-[#ff6002]",
  "TEA & MATCHA": "text-[#2d7a4f]",
  "POUR OVER": "text-[#b5621e]",
};

export function SeasonCalendarSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 350, behavior: "smooth" });
  };

  return (
    <section
      id="season-calendar"
      className="relative py-12 lg:py-16 overflow-x-clip"
    >
      {/* Roasted beans & green tea leaf backdrop blended from white to deep tea forest */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${SEASON_HEADER.backgroundImage})` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/45 to-[#0e291e]/92" />
      </div>

      <div className="wc-container relative z-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#0a1f16]">
            {SEASON_HEADER.title}
          </h2>
          <SkewedButton href="/calendar/index">{SEASON_HEADER.cta}</SkewedButton>
        </div>

        {/* Right-Bleed Event Cards Carousel */}
        <div className="relative wc-overflow-right">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous events"
            className="hidden lg:flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canScrollRight}
            aria-label="Next events"
            className="hidden lg:flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pr-12 lg:pr-24 -mr-4 md:-mr-6 lg:-mr-12 pb-2"
          >
            {CALENDAR_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="group shrink-0 snap-start w-[275px] sm:w-[300px] lg:w-[314px] xl:w-[332px] min-h-[385px] bg-white text-[#0a1f16] rounded-lg px-6 py-9 flex flex-col justify-between shadow-[0_8px_28px_rgba(10,31,22,0.18)] hover:-translate-y-1 transition-transform duration-200"
              >
                {/* Top Oversized #ff6002 Date Block */}
                <div>
                  <div className="text-[42px] lg:text-[48px] font-bold leading-[110%] text-[#ff6002] tracking-tight">
                    {ev.days}
                  </div>
                  <div className="mt-1 text-[17px] lg:text-[18px] font-bold uppercase tracking-[0.06em] text-[#0e291e]">
                    {ev.monthYear}
                  </div>
                </div>

                {/* Middle Bordered Block */}
                <div className="border-y-2 border-[#d4dfd8] py-5 my-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                      {ev.disciplines.map((d) => (
                        <span
                          key={d}
                          className={`text-[14px] lg:text-[15px] font-bold uppercase tracking-[0.08em] ${DISCIPLINE_COLOR[d]}`}
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-[19px] lg:text-[22px] font-normal leading-[138%] text-[#0a1f16] group-hover:text-[#2d7a4f] transition-colors line-clamp-3">
                      {ev.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-[15px] text-[#35463d] pt-2">
                    <MapPin className="w-4 h-4 shrink-0 text-[#2d7a4f]" strokeWidth={2.2} />
                    <span>{ev.location}</span>
                  </div>
                </div>

                <Link
                  href="/calendar/index"
                  className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0e291e] group-hover:text-[#ff6002] transition-colors"
                >
                  EVENT DETAILS &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
