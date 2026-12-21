"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import {
  AccentTone,
  CONVERSATIONS_DATA,
  SOCIAL_POSTS,
  SplitNewsCard,
  WORLD_NEWS_DATA,
} from "@/data/siteContent";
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

export function SocialMediaSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="social-media" className="py-12 lg:py-16 bg-white">
      <div className="wc-container">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#0a1f16]">
            SOCIAL MEDIA
          </h2>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Previous social posts"
              className="w-10 h-10 rounded-full bg-[#f7f4ee] hover:bg-[#e8dec8] text-[#0e291e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Next social posts"
              className="w-10 h-10 rounded-full bg-[#f7f4ee] hover:bg-[#e8dec8] text-[#0e291e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4-Column Horizontal Carousel of Instagram-style Social Cards */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {SOCIAL_POSTS.map((post) => (
            <article
              key={post.id}
              className="shrink-0 snap-start w-[290px] sm:w-[320px] lg:w-[calc((100%-48px)/4)] min-w-[290px] bg-white border border-[#e8e2d7] rounded-lg overflow-hidden shadow-sm flex flex-col"
            >
              {/* Social Header */}
              <div className="px-3.5 py-3 flex items-center justify-between border-b border-[#f2ede4]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#ff6002] via-[#ffb347] to-[#2d7a4f] p-[2px] shrink-0">
                    <span className="w-full h-full rounded-full bg-[#0e291e] flex items-center justify-center text-[10px] font-bold text-[#ff6002]">
                      KH
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#0a1f16] truncate">
                      {post.handle}
                    </p>
                    <p className="text-[11px] text-[#767d78] truncate">{post.location}</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#2d7a4f] shrink-0">
                  Follow
                </span>
              </div>

              {/* Post Photo */}
              <div className="relative aspect-[4/5] bg-[#0e291e] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.location}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Action Icons & Caption */}
              <div className="p-3.5 flex flex-col gap-2 flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between text-[#0a1f16] mb-2">
                    <div className="flex items-center gap-3.5">
                      <Heart className="w-5 h-5 hover:text-[#ff6002] cursor-pointer transition-colors" />
                      <MessageCircle className="w-5 h-5 hover:text-[#2d7a4f] cursor-pointer transition-colors" />
                      <Send className="w-5 h-5 hover:text-[#2d7a4f] cursor-pointer transition-colors" />
                    </div>
                    <Bookmark className="w-5 h-5 hover:text-[#ff6002] cursor-pointer transition-colors" />
                  </div>
                  <p className="text-[13px] font-bold text-[#0a1f16]">{post.likes} likes</p>
                  <p className="mt-1 text-[13px] leading-[145%] text-[#35463d] line-clamp-3">
                    <span className="font-bold text-[#0a1f16] mr-1.5">{post.handle}</span>
                    {post.caption}
                  </p>
                </div>
                <time className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#767d78] pt-1">
                  {post.timeAgo}
                </time>
              </div>
            </article>
          ))}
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
    <section id={id} className="py-10 lg:py-12 bg-white">
      <div className="wc-container">
        <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
          <h2 className="text-[30px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#0a1f16]">
            {heading}
          </h2>
          <SkewedButton href={ctaHref}>{ctaLabel}</SkewedButton>
        </div>

        {/* Equal 3-Column Horizontal Split Cards with .wc-cutter-right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article key={item.id} className="group">
              <Link href={ctaHref} className="flex items-stretch h-full">
                {/* Left 50%: 4:3 image with slanted right edge revealing accent wedge */}
                <div className={`w-1/2 shrink-0 aspect-[4/3] ${ACCENT_BG[item.accent]}`}>
                  <figure className="w-full h-full overflow-hidden wc-cutter-right">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </figure>
                </div>

                {/* Right 50%: Category, Semibold Title, Pinned Bottom Date */}
                <div className="w-1/2 pl-4 pt-2 pb-1 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <span
                      className={`text-[13px] xl:text-[15px] font-bold uppercase tracking-[0.1em] ${ACCENT_TEXT[item.accent]}`}
                    >
                      {item.category}
                    </span>
                    <h3 className="text-[17px] xl:text-[21px] font-semibold leading-[125%] text-[#171513] group-hover:text-[#ff6002] transition-colors line-clamp-3">
                      {item.title}
                    </h3>
                  </div>

                  <time className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#4c524e]">
                    {item.date}
                  </time>
                </div>
              </Link>
            </article>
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
  return (
    <SplitNewsSection
      id="world-climbing-news"
      heading="KOOHII JOURNAL"
      ctaLabel="MORE STORIES"
      ctaHref="/news/world-climbing-news"
      items={WORLD_NEWS_DATA}
    />
  );
}
