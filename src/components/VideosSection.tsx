"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { motion } from "framer-motion";
import { VIDEOS_DATA, VideoItem } from "@/data/siteContent";
import { SkewedButton } from "./SkewedButton";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";

export function VideosSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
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
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section id="videos" className="relative py-10 lg:py-12 overflow-x-clip">
      {/* Clipped Deep Tea-Leaf Forest Green Top Backdrop with Botanical Watermark */}
      <div
        className="absolute top-0 left-0 right-0 h-[310px] lg:h-[340px] bg-[#0e291e] wc-hero-clip pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.08]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="koohii-video-watermark" width="180" height="180" patternUnits="userSpaceOnUse">
              <circle cx="90" cy="90" r="64" fill="none" stroke="#e8dec8" strokeWidth="1.5" />
              <path d="M30 40 C55 15, 95 20, 85 55 C75 80, 35 70, 30 40 Z" fill="none" stroke="#7ad09d" strokeWidth="1.2" />
              <ellipse cx="140" cy="135" rx="18" ry="26" transform="rotate(-20 140 135)" fill="none" stroke="#ff6002" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#koohii-video-watermark)" />
        </svg>
      </div>

      {/* Section Header */}
      <div className="wc-container relative z-10">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
            <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-white">
              INSIDE THE ROASTERY
            </h2>
            <SkewedButton href="/videos/index">ALL VIDEOS</SkewedButton>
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
            {VIDEOS_DATA.map((video, idx) => (
              <motion.button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.08, 0.35),
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ y: -6, transition: { duration: 0.22, ease: "easeOut" } }}
                className="group relative shrink-0 snap-start w-[260px] sm:w-[290px] lg:w-[314px] xl:w-[344px] aspect-[10/16] rounded-lg overflow-hidden bg-[#0a1f16] text-left cursor-pointer"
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

                <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#0e291e]/85 text-[#e8dec8] text-[12px] font-semibold tracking-wider rounded">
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

                {/* Circular Play Icon hovering to #ff6002 */}
                <span className="absolute bottom-6 right-5 w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white bg-black/25 group-hover:bg-[#ff6002] group-hover:border-[#ff6002] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Video Preview Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#0e291e] rounded-lg overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <img
                src={activeVideo.image}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#ff6002] text-white flex items-center justify-center mb-4 shadow-lg">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#7ad09d]">
                  {activeVideo.category} · {activeVideo.duration}
                </span>
                <h3 className="text-xl lg:text-2xl font-bold mt-2 max-w-xl">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-[#e8dec8]/80 mt-2">
                  Javanica Roastery Reel preview — ready to embed YouTube or Instagram Reels.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#ff6002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
