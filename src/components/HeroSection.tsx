import React from "react";
import Link from "next/link";
import { AccentKey, HERO_CAMPAIGN, HERO_HIGHLIGHTS } from "@/data/fnbContent";
import { SkewedButton } from "./SkewedButton";

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#2d7a4f]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

const ACCENT_TEXT: Record<AccentKey, string> = {
  orange: "text-[#ff6002]",
  tea: "text-[#2d7a4f]",
  hojicha: "text-[#b5621e]",
  forest: "text-[#1a5c45]",
};

export function HeroSection() {
  return (
    <section id="hero" className="relative mb-10 lg:mb-14">
      {/* Full-bleed Hero Campaign with diagonal bottom clip-path */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8] min-h-[540px] max-h-[780px] overflow-hidden wc-hero-clip bg-[#0e291e]">
        <img
          src={HERO_CAMPAIGN.image}
          alt={HERO_CAMPAIGN.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Deep roast/tea-leaf gradient scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0a1f16]/92 via-[#0a1f16]/55 to-transparent lg:bg-gradient-to-r lg:from-[#0a1f16]/92 lg:via-[#0a1f16]/58 lg:to-transparent lg:w-[70%]"
          aria-hidden="true"
        />

        {/* Hero Copy + Dual F&B Action Buttons */}
        <div className="relative z-10 h-full wc-container flex flex-col justify-end pb-14 sm:pb-20 lg:pb-28 xl:pb-44 2xl:pb-48">
          <div className="max-w-[740px] lg:w-[max(680px,54%)] flex flex-col gap-4 lg:gap-5">
            <span className="text-[#ff7f33] text-[13px] lg:text-[16px] font-bold uppercase tracking-[0.14em]">
              {HERO_CAMPAIGN.tag}
            </span>
            <h1 className="text-white text-[32px] sm:text-[42px] lg:text-[50px] font-bold leading-[108%]">
              {HERO_CAMPAIGN.title}
            </h1>
            <p className="text-[#e8dec8] text-[12px] lg:text-[15px] font-semibold uppercase tracking-[0.1em]">
              {HERO_CAMPAIGN.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <SkewedButton href={HERO_CAMPAIGN.primaryCta.href}>
                {HERO_CAMPAIGN.primaryCta.label}
              </SkewedButton>
              <Link
                href={HERO_CAMPAIGN.secondaryCta.href}
                className="inline-flex items-center justify-center relative py-2.5 px-6 before:content-[''] before:absolute before:inset-0 before:-skew-x-12 before:border-2 before:border-white/80 hover:before:border-[#ff6002] hover:before:bg-[#ff6002]/15 before:transition-colors text-white font-semibold uppercase text-[15px] lg:text-[18px] tracking-[0.03em]"
              >
                <span className="relative z-10">{HERO_CAMPAIGN.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3-Card Promo & Menu Highlights bridging the slanted bottom edge */}
      <div className="wc-container relative z-20 -mt-10 sm:-mt-14 lg:-mt-20 xl:-mt-32 2xl:-mt-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HERO_HIGHLIGHTS.map((card) => (
            <article key={card.id} className="group flex flex-col">
              <Link href={card.href} className="flex flex-col h-full">
                <div className={`relative w-full aspect-video ${ACCENT_BG[card.accent]}`}>
                  <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </figure>
                </div>

                <div className="mt-4 flex flex-col flex-1 justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <span
                      className={`text-[13px] lg:text-[15px] font-bold uppercase tracking-[0.1em] ${ACCENT_TEXT[card.accent]}`}
                    >
                      {card.tag}
                    </span>
                    <h3 className="text-[19px] lg:text-[22px] font-semibold leading-[122%] text-[#0a1f16] group-hover:text-[#ff6002] transition-colors line-clamp-3">
                      {card.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-3 pt-1">
                    <span className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#4c524e]">
                      {card.meta}
                    </span>
                    <span className={`wc-slant-bar ${ACCENT_BG[card.accent]}`} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
