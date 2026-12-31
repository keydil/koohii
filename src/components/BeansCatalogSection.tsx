"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import {
  BeanCategory,
  calcBeanPrice,
  formatRupiah,
  ROASTERY_BEANS,
} from "@/data/javanicaContent";
import { SkewedButton } from "./SkewedButton";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";
import { useLanguage } from "./LanguageContext";

const TABS: { key: "ALL" | BeanCategory; labelId: string; labelEn: string }[] = [
  { key: "ALL", labelId: "Semua", labelEn: "All" },
  { key: "HOUSE BLEND", labelId: "House Blend", labelEn: "House Blend" },
  { key: "SINGLE ORIGIN", labelId: "Single Origin", labelEn: "Single Origin" },
  { key: "GREEN BEANS", labelId: "Green Beans", labelEn: "Green Beans" },
];

interface BeansCatalogSectionProps {
  mode?: "homepage" | "fullpage";
  initialCategory?: "ALL" | BeanCategory;
}

export function BeansCatalogSection({
  mode = "homepage",
  initialCategory = "ALL",
}: BeansCatalogSectionProps) {
  const { pick } = useLanguage();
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
    <section
      id="roasted-beans"
      className={mode === "fullpage" ? "py-10 lg:py-14 bg-[#f9f7f2]" : "py-14 lg:py-20 bg-[#f9f7f2]"}
    >
      <div className="wc-container">
        {mode === "homepage" && (
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6 mb-8 lg:mb-10">
              <div>
                <h2 className="text-[30px] lg:text-[44px] font-bold uppercase leading-[112%] text-[#1e3122]">
                  {pick("ROASTED BEANS", "ROASTED BEANS")}
                </h2>
                <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#55635a]">
                  {pick(
                    "Sangrai segar di Bandung — bisa pilih biji utuh atau giling sesuai alat seduhmu.",
                    "Freshly roasted in Bandung — choose whole bean or ground to match your brewer."
                  )}
                </p>
              </div>

              <SkewedButton href="/shop">
                {pick("LIHAT SEMUA", "VIEW ALL")}
              </SkewedButton>
            </div>
          </ScrollReveal>
        )}

        {/* Clean Pill Filter Bar + Search (inspired by kopibing.id) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 mb-7 lg:mb-9">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {TABS.map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className={[
                    "px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer border",
                    active
                      ? "bg-[#2c4330] text-white border-[#2c4330] shadow-xs"
                      : "bg-white text-[#2c4330] border-[#ded7c9] hover:border-[#2c4330]/50",
                  ].join(" ")}
                >
                  {pick(tab.labelId, tab.labelEn)}
                </button>
              );
            })}
          </div>

          {mode === "fullpage" && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#7a827d] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={pick("Cari biji kopi...", "Search coffee beans...")}
                className="w-full h-10 pl-10 pr-4 rounded-full border border-[#ded7c9] bg-white text-[13.5px] text-[#1e3122] placeholder:text-[#86918a] focus:outline-none focus:border-[#2c4330]"
              />
            </div>
          )}
        </div>

        {/* Clean Framed 2-col Mobile / 4-col Desktop Catalog Grid */}
        {visibleBeans.length === 0 ? (
          <div className="rounded-2xl border border-[#e5ded0] bg-white py-14 px-6 text-center">
            <p className="text-[15px] font-semibold text-[#1e3122]">
              {pick("Produk tidak ditemukan.", "No coffee beans found.")}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("ALL");
                setQuery("");
              }}
              className="mt-3 text-[13px] font-bold text-[#bd4800] hover:underline cursor-pointer"
            >
              {pick("Tampilkan semua kopi", "Show all beans")}
            </button>
          </div>
        ) : (
          <motion.div
            key={`${category}-${query}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.05 } },
            }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
          >
            {visibleBeans.map((bean) => {
              const price1kg = calcBeanPrice(
                bean.basePrice200g,
                bean.isGreenBean ? "500g" : "1kg",
                bean.isGreenBean
              );

              return (
                <motion.article
                  key={bean.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.42, ease: EDITORIAL_EASE },
                    },
                  }}
                  className="group flex flex-col min-w-0"
                >
                  <Link
                    href={`/produk/${bean.slug}`}
                    className="flex flex-col flex-1 min-w-0 rounded-[14px] bg-white border border-[#e3dcd0] hover:border-[#2c4330]/45 hover:shadow-[0_10px_28px_rgba(30,49,34,0.08)] hover:-translate-y-0.5 transition-all duration-250 p-2 sm:p-2.5"
                  >
                    {/* Clean Inset 1:1 Square Product Image */}
                    <div className="relative w-full aspect-square rounded-[10px] overflow-hidden bg-[#f4efe7] shrink-0">
                      <img
                        src={bean.image}
                        alt={bean.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Card Details */}
                    <div className="px-1 sm:px-1.5 pt-2.5 sm:pt-3 pb-1 flex flex-col flex-1 justify-between gap-2.5 min-w-0">
                      <div className="min-w-0">
                        {/* Compact Single-Row Pill Badges */}
                        <div className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap overflow-hidden">
                          <span
                            className={[
                              "px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.04em] shrink-0",
                              bean.category === "HOUSE BLEND"
                                ? "bg-[#2c4330] text-[#ebe0be]"
                                : bean.category === "SINGLE ORIGIN"
                                ? "bg-[#e7efe8] text-[#2c4330]"
                                : "bg-[#f3ece0] text-[#7a5228]",
                            ].join(" ")}
                          >
                            {bean.category === "HOUSE BLEND"
                              ? "Blend"
                              : bean.category === "SINGLE ORIGIN"
                              ? "Origin"
                              : "Green"}
                          </span>

                          {bean.badge && (
                            <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-[#fff0e6] text-[#bd4800] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.04em] truncate">
                              {bean.badge}
                            </span>
                          )}
                        </div>

                        {/* Product Name */}
                        <h3 className="mt-2 text-[15px] sm:text-[17px] font-bold text-[#1e3122] leading-[1.25] group-hover:text-[#bd4800] transition-colors line-clamp-2">
                          {bean.name}
                        </h3>

                        {/* 1-Line Tasting Notes */}
                        <p className="mt-1 text-[11.5px] sm:text-[12.5px] text-[#5c6961] truncate">
                          {bean.tastingNotes.join(" · ")}
                        </p>
                      </div>

                      {/* Price Hierarchy + Roast Footer */}
                      <div className="pt-2">
                        <div className="flex items-baseline gap-1 flex-wrap">
                          <span className="text-[15px] sm:text-[18px] font-bold text-[#2c4330] tabular-nums">
                            {formatRupiah(bean.basePrice200g)}
                          </span>
                          <span className="text-[11px] sm:text-[12px] text-[#7a857e]">
                            /{bean.isGreenBean ? "500g" : "200g"}
                          </span>
                        </div>

                        <p className="mt-0.5 text-[11px] sm:text-[12px] text-[#75817a] tabular-nums">
                          1 kg {formatRupiah(price1kg)}
                        </p>

                        <div className="mt-2.5 pt-2 border-t border-[#efeae0] flex items-center justify-between gap-2 text-[11px] text-[#6d7871]">
                          <span className="truncate">{bean.roastLevel}</span>
                          <span className="font-semibold text-[#2c4330] group-hover:text-[#bd4800] transition-colors shrink-0">
                            {pick("Detail →", "Details →")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
