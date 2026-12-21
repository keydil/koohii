"use client";

import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { formatRupiah, SHOP_PRODUCTS, ShopProduct } from "@/data/fnbContent";
import { useCart } from "@/components/CartContext";

const SHOP_TABS: ("ALL" | ShopProduct["category"])[] = [
  "ALL",
  "COFFEE BEANS",
  "MATCHA & TEA",
  "CERAMICS & GEAR",
];

export default function ShopPage() {
  const { addItem } = useCart();
  const [tab, setTab] = useState<"ALL" | ShopProduct["category"]>("ALL");

  const items = useMemo(() => {
    if (tab === "ALL") return SHOP_PRODUCTS;
    return SHOP_PRODUCTS.filter((p) => p.category === tab);
  }, [tab]);

  return (
    <div className="bg-white">
      <SubpageBanner
        title="KOOHII SHOP"
        subtitle="SMALL-BATCH ROASTED BEANS · UJI MATCHA TINS · #FF6002 CERAMICS"
        theme="speed"
        variant="tall-slanted"
      />

      <section id="gear" className="py-10 lg:py-14">
        <div className="wc-container">
          <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#e8e1d5]">
            {SHOP_TABS.map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={[
                    "px-5 py-2 rounded text-[13px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#0e291e] text-white"
                      : "bg-[#f7f4ee] text-[#35463d] hover:bg-[#e8dec8]",
                  ].join(" ")}
                >
                  {t}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-lg border border-[#e8e1d5] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#0e291e] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#ff6002] text-white text-[10px] font-bold uppercase tracking-wider rounded-xs">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#2d7a4f]">
                      {product.category}
                    </span>
                    <h2 className="mt-1 text-[21px] font-bold text-[#0a1f16]">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-[#767d78]">
                      {product.weightOrSize}
                    </p>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#4c524e]">
                      {product.notes}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#f0eae0] flex items-center justify-between gap-3">
                    <span className="text-[21px] font-bold text-[#ff6002]">
                      {formatRupiah(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          variant: product.weightOrSize.split("·")[0].trim(),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[#0e291e] hover:bg-[#ff6002] text-white text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" strokeWidth={2.8} />
                      <span>ADD TO BAG</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
