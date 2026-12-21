"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { AccentKey, formatRupiah, MENU_ITEMS, MenuCategory } from "@/data/fnbContent";
import { useCart } from "@/components/CartContext";

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#2d7a4f]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

const CATEGORIES: ("ALL" | MenuCategory)[] = [
  "ALL",
  "SIGNATURE",
  "ESPRESSO & COFFEE",
  "TEA & MATCHA",
  "COLD BREW",
  "PASTRY",
];

function MenuCatalogContent() {
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const initialCat = (searchParams.get("category") || "ALL") as "ALL" | MenuCategory;
  const [category, setCategory] = useState<"ALL" | MenuCategory>(
    CATEGORIES.includes(initialCat) ? initialCat : "ALL"
  );
  const [query, setQuery] = useState("");
  const [selectedServe, setSelectedServe] = useState<Record<string, "HOT" | "ICED">>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (category !== "ALL" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tastingNotes.some((n) => n.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="bg-white">
      <SubpageBanner
        title="OUR MENU"
        subtitle="SPECIALTY ESPRESSO · CEREMONIAL UJI MATCHA · SLOW DRIP · FRESH PASTRIES"
        theme="boulder"
        variant="tall-slanted"
      />

      <section className="py-10 lg:py-14">
        <div className="wc-container">
          {/* Category Filter Tabs + Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#e8e1d5]">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={[
                      "px-4 py-2 rounded text-[13px] font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer",
                      active
                        ? "bg-[#0e291e] text-white"
                        : "bg-[#f7f4ee] text-[#35463d] hover:bg-[#e8dec8]",
                    ].join(" ")}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#5b6961] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search drinks or notes..."
                className="w-full h-10 pl-10 pr-4 rounded border border-[#d6cfc3] text-sm text-[#0a1f16] focus:outline-none focus:border-[#ff6002]"
              />
            </div>
          </div>

          {/* Menu Grid */}
          {filtered.length === 0 ? (
            <div className="py-16 text-center bg-[#f7f4ee] rounded-lg border border-[#e8e1d5]">
              <p className="text-lg font-bold text-[#0a1f16]">No menu items found.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("ALL");
                  setQuery("");
                }}
                className="mt-2 text-sm font-semibold text-[#2d7a4f] underline cursor-pointer"
              >
                Show all menu items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item) => {
                const currentServe =
                  selectedServe[item.id] ||
                  (item.serve.includes("ICED") ? "ICED" : "HOT");

                return (
                  <article
                    key={item.id}
                    className="group bg-white rounded-lg border border-[#ebe4d9] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                  >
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
                            "absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white rounded-xs",
                            item.badge === "BEST SELLER" ? "bg-[#ff6002]" : "bg-[#0e291e]",
                          ].join(" ")}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#2d7a4f]">
                            {item.category}
                          </span>
                          <span className="text-[11px] text-[#767d78]">{item.jpName}</span>
                        </div>
                        <h2 className="mt-1 text-[19px] font-bold text-[#0a1f16] leading-snug">
                          {item.name}
                        </h2>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#4c524e]">
                          {item.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.tastingNotes.map((note) => (
                            <span
                              key={note}
                              className="px-2 py-0.5 text-[11px] font-semibold bg-[#f7f4ee] text-[#35463d] rounded"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 pt-3 border-t border-[#f0eae0]">
                        {item.serve.length > 1 && (
                          <div className="flex items-center gap-1.5">
                            {item.serve.map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() =>
                                  setSelectedServe((prev) => ({ ...prev, [item.id]: s }))
                                }
                                className={[
                                  "px-2.5 py-1 text-[11px] font-bold uppercase rounded cursor-pointer transition-colors",
                                  currentServe === s
                                    ? "bg-[#2d7a4f] text-white"
                                    : "bg-[#f7f4ee] text-[#5b6961] hover:bg-[#e8dec8]",
                                ].join(" ")}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[19px] font-bold text-[#0a1f16]">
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
                                variant: currentServe,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#0e291e] hover:bg-[#ff6002] text-white text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2.8} />
                            <span>ADD TO BAG</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <MenuCatalogContent />
    </Suspense>
  );
}
