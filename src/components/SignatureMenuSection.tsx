"use client";

import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { AccentKey, formatRupiah, MENU_ITEMS, MenuCategory } from "@/data/fnbContent";
import { SkewedButton } from "./SkewedButton";
import { useCart } from "./CartContext";

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#2d7a4f]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

const QUICK_TABS: ("ALL" | MenuCategory)[] = [
  "ALL",
  "SIGNATURE",
  "ESPRESSO & COFFEE",
  "TEA & MATCHA",
  "COLD BREW",
  "PASTRY",
];

export function SignatureMenuSection() {
  const { addItem } = useCart();
  const [activeTab, setActiveTab] = useState<"ALL" | MenuCategory>("ALL");

  const visibleDrinks = useMemo(() => {
    if (activeTab === "ALL") {
      return MENU_ITEMS.filter((item) => item.featured).slice(0, 8);
    }
    return MENU_ITEMS.filter((item) => item.category === activeTab).slice(0, 8);
  }, [activeTab]);

  return (
    <section id="signature-menu" className="py-12 lg:py-16 bg-white">
      <div className="wc-container">
        {/* Header + Full Menu CTA */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#2d7a4f]">
              HANDCRAFTED DAILY
            </span>
            <h2 className="mt-1 text-[32px] lg:text-[48px] font-bold uppercase leading-[112%] text-[#0a1f16]">
              SIGNATURE MENU
            </h2>
          </div>

          <SkewedButton href="/menu">EXPLORE FULL MENU</SkewedButton>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 border-b border-[#e8e1d5]">
          {QUICK_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={[
                  "px-4 py-2 rounded text-[13px] font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer",
                  active
                    ? "bg-[#0e291e] text-white"
                    : "bg-[#f7f4ee] text-[#35463d] hover:bg-[#e8dec8]",
                ].join(" ")}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 4-Column F&B Menu Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleDrinks.map((item) => (
            <article
              key={item.id}
              className="group bg-white rounded-lg border border-[#ebe4d9] overflow-hidden shadow-[0_4px_20px_rgba(14,41,30,0.05)] hover:shadow-[0_12px_28px_rgba(14,41,30,0.11)] transition-all flex flex-col"
            >
              {/* Photo with signature angled bottom wedge */}
              <div className={`relative aspect-[4/3] ${ACCENT_BG[item.accent]}`}>
                <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </figure>

                {item.badge && (
                  <span
                    className={[
                      "absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white rounded-xs shadow",
                      item.badge === "BEST SELLER" ? "bg-[#ff6002]" : "bg-[#0e291e]",
                    ].join(" ")}
                  >
                    {item.badge}
                  </span>
                )}

                <div className="absolute top-3 right-3 flex gap-1">
                  {item.serve.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 text-[10px] font-bold uppercase bg-white/90 text-[#0a1f16] rounded-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#2d7a4f]">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-medium text-[#767d78]">
                      {item.jpName}
                    </span>
                  </div>
                  <h3 className="mt-1 text-[19px] font-bold text-[#0a1f16] leading-snug group-hover:text-[#ff6002] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#4c524e] line-clamp-2">
                    {item.description}
                  </p>

                  {/* Tasting note tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="px-2 py-0.5 text-[11px] font-semibold rounded bg-[#f7f4ee] text-[#35463d]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price + Add to Order Bag */}
                <div className="pt-3 border-t border-[#f0eae0] flex items-center justify-between gap-2">
                  <span className="text-[18px] font-bold text-[#0a1f16]">
                    {formatRupiah(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        variant: item.serve.includes("ICED") ? "ICED" : "HOT",
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#0e291e] hover:bg-[#ff6002] text-white text-[12px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={2.8} />
                    <span>ADD</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
