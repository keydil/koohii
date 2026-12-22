"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import {
  AccentKey,
  BeanCategory,
  formatRupiah,
  ROASTERY_BEANS,
} from "@/data/javanicaContent";
import { SkewedButton } from "./SkewedButton";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#2d7a4f]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

const TABS: ("ALL" | BeanCategory)[] = [
  "ALL",
  "HOUSE BLEND",
  "SINGLE ORIGIN",
  "GREEN BEANS",
];

interface BeansCatalogSectionProps {
  mode?: "homepage" | "fullpage";
  initialCategory?: "ALL" | BeanCategory;
}

export function BeansCatalogSection({
  mode = "homepage",
  initialCategory = "ALL",
}: BeansCatalogSectionProps) {
  const [category, setCategory] = useState<"ALL" | BeanCategory>(initialCategory);
  const [query, setQuery] = useState("");

  const visibleBeans = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ROASTERY_BEANS.filter((b) => {
      if (category !== "ALL" && b.category !== category) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        b.origin.toLowerCase().includes(q) ||
        b.tastingNotes.some((n) => n.toLowerCase().includes(q))
      );
    });
    if (mode === "homepage" && category === "ALL" && !q) {
      return list.filter((b) => b.featured).slice(0, 8);
    }
    return list;
  }, [category, query, mode]);

  return (
    <section id="roasted-beans" className="py-14 lg:py-20 bg-white">
      <div className="wc-container">
        {mode === "homepage" && (
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#2d7a4f]">
                  FRESHLY ROASTED · WHOLE BEAN ATAU CUSTOM GRIND
                </span>
                <h2 className="mt-1.5 text-[32px] lg:text-[48px] font-bold uppercase leading-[112%] text-[#0a1f16]">
                  ROASTED BEANS
                </h2>
              </div>

              <SkewedButton href="/shop">SEMUA BIJI KOPI</SkewedButton>
            </div>
          </ScrollReveal>
        )}

        {/* Editorial Underline Filter Bar with Framer Motion Sliding Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e5ded0] mb-7 sm:mb-10">
          <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={[
                    "relative pb-3.5 text-[12px] sm:text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.08em] whitespace-nowrap transition-colors cursor-pointer",
                    active ? "text-[#0a1f16]" : "text-[#7a827d] hover:text-[#0a1f16]",
                  ].join(" ")}
                >
                  {tab === "ALL" ? "SEMUA" : tab}
                  {active && (
                    <motion.span
                      layoutId={`beans-active-tab-${mode}`}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#ff6002]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {mode === "fullpage" && (
            <div className="relative w-full sm:w-64 pb-3">
              <Search className="w-4 h-4 text-[#7a827d] absolute left-3 top-[10px]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari Full Moon, Garut..."
                className="w-full h-9 pl-9 pr-3 border-b border-[#d4ccc0] text-sm text-[#0a1f16] bg-transparent focus:outline-none focus:border-[#ff6002]"
              />
            </div>
          )}
        </div>

        {/* Staggered Framer Motion Card-by-Card Gallery Grid */}
        <motion.div
          key={`${category}-${query}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.065 },
            },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:gap-x-7 lg:gap-y-12"
        >
          {visibleBeans.map((bean) => (
            <motion.article
              key={bean.id}
              variants={{
                hidden: { opacity: 0, y: 28, scale: 0.96 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.52, ease: EDITORIAL_EASE },
                },
              }}
              whileHover={{ y: -5, transition: { duration: 0.22, ease: "easeOut" } }}
              className="group flex flex-col min-w-0"
            >
              <Link
                href={`/produk/${bean.slug}`}
                className="text-left flex flex-col flex-1 min-w-0"
              >
                <div
                  className={`relative w-full aspect-[4/3] overflow-hidden shrink-0 ${ACCENT_BG[bean.accent]}`}
                >
                  <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                    <img
                      src={bean.image}
                      alt={bean.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </figure>
                </div>

                <div className="pt-3 sm:pt-4 flex flex-col flex-1 justify-between gap-3 sm:gap-4 min-w-0">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#6d7670]">
                      <span className="truncate">{bean.category}</span>
                      <span className="hidden sm:inline shrink-0">{bean.roastLevel}</span>
                    </div>

                    <h3 className="mt-1 sm:mt-1.5 text-[15px] sm:text-[20px] lg:text-[22px] font-bold text-[#0a1f16] leading-tight group-hover:text-[#ff6002] transition-colors line-clamp-2">
                      {bean.name}
                    </h3>

                    <p className="mt-1 text-[11.5px] sm:text-[13px] text-[#555e58] leading-snug line-clamp-2">
                      {bean.tastingNotes.join(" · ")}
                    </p>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-[#ece6dc] flex items-end justify-between gap-1.5">
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-[11px] text-[#7a827d] block leading-none mb-0.5">
                        Mulai {bean.isGreenBean ? "500g" : "200g"}
                      </span>
                      <span className="text-[14px] sm:text-[18px] font-bold text-[#0a1f16] whitespace-nowrap">
                        {formatRupiah(bean.basePrice200g)}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-0.5 sm:gap-1 text-[10.5px] sm:text-[12px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#0e291e] group-hover:text-[#ff6002] transition-colors shrink-0">
                      <span>PILIH</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
