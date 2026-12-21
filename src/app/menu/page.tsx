"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { BAR_MENU_ITEMS, BarMenuCategory, formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { GoFoodBadge } from "@/components/MarketplaceLogos";

const CATEGORIES: ("ALL" | BarMenuCategory)[] = [
  "ALL",
  "ESPRESSO & MILK",
  "MANUAL BREW & COLD",
  "CEREMONIAL TEA",
];

export default function BarMenuPage() {
  const brand = getBrandIdentity();
  const [category, setCategory] = useState<"ALL" | BarMenuCategory>("ALL");

  const filtered = useMemo(() => {
    if (category === "ALL") return BAR_MENU_ITEMS;
    return BAR_MENU_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <div className="bg-white">
      <SubpageBanner
        title="IN-STORE BAR MENU"
        subtitle="DISAJIKAN LANGSUNG DI JL. BKR NO. 155 BANDUNG · DINE-IN & GOFOOD"
        variant="tall-slanted"
      />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1160px]">
          {/* Editorial Underline Filter + GoFood Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5ded0] mb-10">
            <div className="flex items-center gap-7 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={[
                      "relative pb-3.5 text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.08em] whitespace-nowrap transition-colors cursor-pointer",
                      active ? "text-[#0a1f16]" : "text-[#7a827d] hover:text-[#0a1f16]",
                    ].join(" ")}
                  >
                    {cat === "ALL" ? "SEMUA" : cat}
                    {active && (
                      <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#ff6002]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pb-2.5">
              <GoFoodBadge href={brand.marketplaces.gofood} variant="compact" />
            </div>
          </div>

          {/* 2-Column Clean Editorial Menu List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 divide-y lg:divide-y-0 divide-[#ece6dc]">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="py-6 border-b border-[#ece6dc] flex items-start justify-between gap-5 group"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <h2 className="text-[20px] font-bold text-[#0a1f16] group-hover:text-[#ff6002] transition-colors">
                      {item.name}
                    </h2>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7a827d]">
                      {item.serve.join(" / ")}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#2d7a4f]">
                    {item.beanUsed}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#4c544f]">
                    {item.description}
                  </p>
                </div>

                <span className="text-[19px] font-bold text-[#0a1f16] tabular-nums shrink-0 pt-0.5">
                  {formatRupiah(item.price)}
                </span>
              </div>
            ))}
          </div>

          {/* Quiet CTA back to Beans */}
          <div className="mt-12 pt-8 border-t border-[#e5ded0] flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px] text-[#46504a]">
              Mau seduh rasa yang sama di rumah? Semua house blend &amp; single origin di atas
              tersedia dalam kemasan 200g – 1kg.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.1em] text-[#ff6002] hover:text-[#0e291e]"
            >
              <span>KE KATALOG BIJI KOPI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
