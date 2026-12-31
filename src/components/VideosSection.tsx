"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { VIDEOS_ARCHIVE } from "@/data/subpagesData";
import { SkewedButton } from "./SkewedButton";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";
import { CoffeeBeanBackdrop } from "./CoffeeBeanBackdrop";
import { useLanguage } from "./LanguageContext";

export function VideosSection() {
  const { pick } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const featuredVideos = VIDEOS_ARCHIVE.slice(0, 6);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section id="videos" className="relative py-10 lg:py-12 overflow-x-clip">
      {/* Clipped Rimba Botanical Forest Green Top Backdrop with Coffee Bean SVG */}
      <div
        className="absolute top-0 left-0 right-0 h-[310px] lg:h-[340px] bg-[#2c4330] wc-hero-clip pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <CoffeeBeanBackdrop variant="section" />
      </div>

      {/* Section Header */}
      <div className="wc-container relative z-10">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
            <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-white">
              {pick("DI BALIK ROASTERY", "INSIDE THE ROASTERY")}
            </h2>
            <SkewedButton href="/videos/index">
              {pick("SEMUA VIDEO", "ALL VIDEOS")}
            </SkewedButton>
          </div>
        </ScrollReveal>

        {/* Right-Bleed Carousel Container */}
        <div className="relative wc-overflow-right">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous videos"
            className="hidden lg:flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canScrollRight}
            aria-label="Next videos"
            className="hidden lg:flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pr-12 lg:pr-24 -mr-4 md:-mr-6 lg:-mr-12"
          >
            {featuredVideos.map((video, idx) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.08, 0.35),
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ y: -6, transition: { duration: 0.22, ease: "easeOut" } }}
                className="shrink-0 snap-start w-[260px] sm:w-[290px] lg:w-[314px] xl:w-[344px]"
              >
                <Link
                  href={`/videos/${video.slug}`}
                  className="group relative block w-full aspect-[10/16] rounded-lg overflow-hidden bg-[#0a1f16] text-left"
                >
                  <img
                    src={video.image}
                    alt={video.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div
                    className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black/95 via-black/60 to-transparent"
                    aria-hidden="true"
                  />

                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#2c4330]/85 text-[#e8dec8] text-[12px] font-semibold tracking-wider rounded">
                    {video.duration}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 pr-20 flex flex-col gap-2.5">
                    <h3 className="text-white text-[18px] lg:text-[21px] font-medium leading-[135%] line-clamp-3">
                      {video.title}
                    </h3>
                    <time className="text-[#e8dec8]/85 text-[12px] lg:text-[13px] font-bold uppercase tracking-[0.1em]">
                      {video.date}
                    </time>
                  </div>

                  {/* Circular Play Icon hovering to #bd4800 */}
                  <span className="absolute bottom-6 right-5 w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white bg-black/25 group-hover:bg-[#bd4800] group-hover:border-[#bd4800] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
