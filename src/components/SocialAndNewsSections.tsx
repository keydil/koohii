"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  AccentTone,
  CONVERSATIONS_DATA,
  SplitNewsCard,
  WORLD_NEWS_DATA,
} from "@/data/siteContent";
import { SkewedButton } from "./SkewedButton";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";
import { useLanguage } from "./LanguageContext";

const ACCENT_BG: Record<AccentTone, string> = {
  boulder: "bg-[#ff6002]",
  lead: "bg-[#3f6b47]",
  speed: "bg-[#b5621e]",
  purple: "bg-[#1a5c45]",
};

const ACCENT_TEXT: Record<AccentTone, string> = {
  boulder: "text-[#ff6002]",
  lead: "text-[#3f6b47]",
  speed: "text-[#b5621e]",
  purple: "text-[#1a5c45]",
};

/**
 * 4 Verified public Instagram posts from @javanica_coffeeroastery:
 * 2 Photo posts + 2 Video/Reel posts.
 */
const REAL_INSTAGRAM_POSTS = [
  {
    shortcode: "Dgo5VkiH24S",
    type: "photo",
    title: "Javanica House Blend Midnight & Roasted Coffee Beans",
  },
  {
    shortcode: "Dg2Fx4fv6dz",
    type: "video",
    title: "Javanica Origin Experience — From Roasting to Cupping",
  },
  {
    shortcode: "Ddp3rJEH6Gz",
    type: "photo",
    title: "Javanica Roastery Espresso Machine Craft",
  },
  {
    shortcode: "DgucRkCPUgH",
    type: "video",
    title: "Javanica Coffee Origin Experience — Palintang Farm Visit",
  },
];

export function SocialMediaSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 14; // card width + gap-3.5 (14px)
    const idx = Math.round(el.scrollLeft / step);
    setActiveIdx(Math.max(0, Math.min(REAL_INSTAGRAM_POSTS.length - 1, idx)));
  };

  const scrollToSlide = (nextIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(REAL_INSTAGRAM_POSTS.length - 1, nextIdx));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      setActiveIdx(clamped);
    }
  };

  const canPrev = activeIdx > 0;
  const canNext = activeIdx < REAL_INSTAGRAM_POSTS.length - 1;

  return (
    <section id="social-media" className="py-12 lg:py-16 bg-white">
      <div className="wc-container">
        <ScrollReveal>
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#1e3122] mb-8">
            SOCIAL MEDIA
          </h2>
        </ScrollReveal>

        {/* Mobile/Tablet: Horizontal Snap Carousel | Desktop (lg+): Static 4-Column Grid */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-4 gap-3.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {REAL_INSTAGRAM_POSTS.map((post) => {
            const isLoaded = Boolean(loadedMap[post.shortcode]);
            return (
              <div
                key={post.shortcode}
                className="relative shrink-0 w-[90%] sm:w-[48%] lg:w-auto snap-start bg-white border border-[#e5ded0] overflow-hidden"
              >
                {/* Subtle Instagram Card Skeleton while external iframe loads */}
                {!isLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 p-4 flex flex-col gap-3.5 bg-white animate-pulse"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#efeae0]" />
                        <div className="space-y-1.5">
                          <div className="h-2.5 w-28 rounded bg-[#efeae0]" />
                          <div className="h-2 w-20 rounded bg-[#f5f1e9]" />
                        </div>
                      </div>
                      <div className="h-6 w-16 rounded bg-[#efeae0]" />
                    </div>
                    <div className="flex-1 rounded bg-[#f3efe6]" />
                    <div className="space-y-2 pb-1">
                      <div className="h-2.5 w-3/4 rounded bg-[#efeae0]" />
                      <div className="h-2.5 w-1/2 rounded bg-[#f5f1e9]" />
                    </div>
                  </div>
                )}

                <iframe
                  src={`https://www.instagram.com/p/${post.shortcode}/embed/captioned/`}
                  title={post.title}
                  loading="lazy"
                  scrolling="no"
                  onLoad={() =>
                    setLoadedMap((prev) => ({ ...prev, [post.shortcode]: true }))
                  }
                  className={`relative z-10 w-full h-[610px] lg:h-[650px] border-0 bg-transparent block overflow-hidden transition-opacity duration-300 ${
                    isLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Mobile/Tablet Carousel Arrows (hidden on Desktop lg+) — matches reference */}
        <div className="flex lg:hidden items-center justify-between mt-5">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIdx - 1)}
            disabled={!canPrev}
            aria-label="Previous Instagram post"
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
              canPrev
                ? "bg-[#2c4330] text-white hover:bg-[#ff6002] cursor-pointer"
                : "bg-[#cfd6d2] text-white cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2" aria-hidden="true">
            {REAL_INSTAGRAM_POSTS.map((post, i) => (
              <button
                key={post.shortcode}
                type="button"
                onClick={() => scrollToSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === activeIdx ? "w-6 bg-[#ff6002]" : "w-2 bg-[#d8d1c4]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIdx + 1)}
            disabled={!canNext}
            aria-label="Next Instagram post"
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
              canNext
                ? "bg-[#2c4330] text-white hover:bg-[#ff6002] cursor-pointer"
                : "bg-[#cfd6d2] text-white cursor-not-allowed"
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

interface SplitNewsSectionProps {
  id: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  items: SplitNewsCard[];
}

function SplitNewsSection({ id, heading, ctaLabel, ctaHref, items }: SplitNewsSectionProps) {
  return (
    <section id={id} className="py-14 lg:py-16 bg-white">
      <div className="wc-container">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
            <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#1e3122]">
              {heading}
            </h2>
            <SkewedButton href={ctaHref}>{ctaLabel}</SkewedButton>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.09, ease: EDITORIAL_EASE }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
              className="group"
            >
              <Link href={ctaHref} className="flex items-stretch h-full">
                <div
                  className={`relative w-1/2 shrink-0 aspect-[4/3] overflow-hidden ${ACCENT_BG[item.accent]}`}
                >
                  <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-right">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </figure>
                </div>

                <div className="w-1/2 pl-4 pt-1 pb-1 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <span
                      className={`text-[12px] xl:text-[13px] font-bold uppercase tracking-[0.12em] ${ACCENT_TEXT[item.accent]}`}
                    >
                      {item.category}
                    </span>
                    <h3 className="text-[17px] xl:text-[20px] font-semibold leading-[125%] text-[#171513] group-hover:text-[#ff6002] transition-colors line-clamp-3">
                      {item.title}
                    </h3>
                  </div>

                  <time className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#6d7670]">
                    {item.date}
                  </time>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConversationsSection() {
  return (
    <SplitNewsSection
      id="conversations"
      heading="CONVERSATIONS"
      ctaLabel="ALL CONVERSATIONS"
      ctaHref="/news/conversations"
      items={CONVERSATIONS_DATA}
    />
  );
}

export function WorldClimbingNewsSection() {
  const { pick } = useLanguage();
  return (
    <SplitNewsSection
      id="world-climbing-news"
      heading={pick("JURNAL ROASTERY", "ROASTERY JOURNAL")}
      ctaLabel={pick("SEMUA ARTIKEL", "ALL ARTICLES")}
      ctaHref="/journal"
      items={WORLD_NEWS_DATA}
    />
  );
}
