import React from "react";
import Link from "next/link";
import { AccentTone, HERO_DATA, TOP_NEWS_CARDS } from "@/data/siteContent";
import { SkewedButton } from "./SkewedButton";

const ACCENT_BG: Record<AccentTone, string> = {
  boulder: "bg-[#ff6002]",
  lead: "bg-[#2d7a4f]",
  speed: "bg-[#b5621e]",
  purple: "bg-[#1a5c45]",
};

const ACCENT_TEXT: Record<AccentTone, string> = {
  boulder: "text-[#ff6002]",
  lead: "text-[#2d7a4f]",
  speed: "text-[#b5621e]",
  purple: "text-[#1a5c45]",
};

export function HeroSection() {
  return (
    <section id="hero" className="relative mb-10 lg:mb-14">
      {/* Full-bleed Hero Media with diagonal bottom clip-path */}
      <Link
        href={HERO_DATA.href}
        className="group relative block w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8] min-h-[520px] max-h-[760px] overflow-hidden wc-hero-clip bg-[#0e291e]"
      >
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Deep roast/tea-leaf gradient scrim for crisp headline legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0a1f16]/90 via-[#0a1f16]/45 to-transparent lg:bg-gradient-to-r lg:from-[#0a1f16]/90 lg:via-[#0a1f16]/50 lg:to-transparent lg:w-[68%]"
          aria-hidden="true"
        />

        {/* Hero Overlay Copy aligned bottom-left inside container */}
        <div className="relative z-10 h-full wc-container flex flex-col justify-end pb-14 sm:pb-20 lg:pb-28 xl:pb-44 2xl:pb-48">
          <div className="max-w-[740px] lg:w-[max(680px,52%)] flex flex-col gap-4 lg:gap-5">
            <span className="text-[#ff7f33] text-[14px] lg:text-[18px] font-bold uppercase tracking-[0.12em]">
              {HERO_DATA.tag}
            </span>
            <h1 className="text-white text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[110%] line-clamp-3 group-hover:text-[#faf7f2]">
              {HERO_DATA.title}
            </h1>
            <time className="text-[#e8dec8] text-[14px] lg:text-[18px] font-bold uppercase tracking-[0.1em]">
              {HERO_DATA.date}
            </time>
          </div>
        </div>
      </Link>

      {/* Overlapping 3-Card Top Stories Row bridging the slanted bottom seam */}
      <div className="wc-container relative z-20 -mt-10 sm:-mt-14 lg:-mt-20 xl:-mt-32 2xl:-mt-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOP_NEWS_CARDS.map((card) => (
            <article key={card.id} className="group flex flex-col">
              <Link href={card.href} className="flex flex-col h-full">
                {/* 16:9 Media backed by #ff6002 / tea-leaf green accent wedge */}
                <div className={`relative w-full aspect-video ${ACCENT_BG[card.accent]}`}>
                  <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </figure>
                </div>

                {/* Card Copy + Slanted -45deg Bottom Accent Bar */}
                <div className="mt-4 flex flex-col flex-1 justify-between gap-3">
                  <div className="flex flex-col gap-2.5">
                    <span
                      className={`text-[13px] lg:text-[16px] font-bold uppercase tracking-[0.1em] ${ACCENT_TEXT[card.accent]}`}
                    >
                      {card.category}
                    </span>
                    <h3 className="text-[20px] lg:text-[24px] font-semibold leading-[120%] text-[#0a1f16] group-hover:text-[#ff6002] transition-colors line-clamp-3">
                      {card.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-3 pt-1">
                    <time className="text-[12px] lg:text-[13px] font-bold uppercase tracking-[0.09em] text-[#4c524e]">
                      {card.date}
                    </time>
                    <span className={`wc-slant-bar ${ACCENT_BG[card.accent]}`} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Centered Skewed #ff6002 CTA */}
        <div className="mt-10 lg:mt-12 flex justify-center">
          <SkewedButton href="/news/index">ALL STORIES</SkewedButton>
        </div>
      </div>
    </section>
  );
}
