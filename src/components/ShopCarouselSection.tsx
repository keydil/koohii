"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { formatRupiah, SHOP_PRODUCTS } from "@/data/fnbContent";
import { SkewedButton } from "./SkewedButton";
import { useCart } from "./CartContext";

export function ShopCarouselSection() {
  const { addItem } = useCart();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollByCards = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * 350, behavior: "smooth" });
  };

  return (
    <section
      id="shop-showcase"
      className="relative py-12 lg:py-16 overflow-x-clip"
    >
      {/* Roasted coffee beans & green tea leaf backdrop blended from white to deep forest */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(/images/calendar-bg.jpg)` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/45 to-[#0e291e]/92" />
      </div>

      <div className="wc-container relative z-10">
        <div className="flex flex-wrap items-center gap-5 lg:gap-8 mb-8 lg:mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#0a1f16]">
            BEANS, MATCHA &amp; MERCH
          </h2>
          <SkewedButton href="/shop">VISIT SHOP</SkewedButton>
        </div>

        <div className="relative wc-overflow-right">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous products"
            className="hidden lg:flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canScrollRight}
            aria-label="Next products"
            className="hidden lg:flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 disabled:opacity-25 shadow-lg transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pr-12 lg:pr-24 -mr-4 md:-mr-6 lg:-mr-12 pb-2"
          >
            {SHOP_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group shrink-0 snap-start w-[285px] sm:w-[310px] lg:w-[330px] bg-white text-[#0a1f16] rounded-lg overflow-hidden shadow-[0_8px_28px_rgba(10,31,22,0.2)] hover:-translate-y-1 transition-transform duration-200 flex flex-col"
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
                    <h3 className="mt-1 text-[20px] font-bold text-[#0a1f16] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-[#767d78]">
                      {product.weightOrSize}
                    </p>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#4c524e]">
                      {product.notes}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#e8e1d5] flex items-center justify-between gap-3">
                    <span className="text-[20px] font-bold text-[#ff6002]">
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#0e291e] hover:bg-[#ff6002] text-white text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2.8} />
                      <span>ADD TO BAG</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
