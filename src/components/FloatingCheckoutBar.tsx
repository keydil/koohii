"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { formatRupiah } from "@/data/javanicaContent";

/**
 * Floating Checkout Pill Bar (ala Shopee / GoFood)
 * Muncul otomatis di bagian bawah layar saat ada item di keranjang.
 * Otomatis sembunyi di halaman /produk/[slug] (punya bar Shopee sendiri) & /keranjang.
 */
export function FloatingCheckoutBar() {
  const pathname = usePathname();
  const { items, totalCount, subtotal } = useCart();

  if (totalCount === 0) return null;
  if (pathname.startsWith("/produk/") || pathname === "/keranjang") return null;

  const latestItem = items[items.length - 1];
  const extraCount = items.length - 1;

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 px-3 sm:px-4 pointer-events-none">
      <div className="max-w-[540px] mx-auto pointer-events-auto animate-float-in">
        <Link
          href="/keranjang"
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#0e291e]/95 backdrop-blur-md text-white shadow-[0_12px_34px_rgba(10,31,22,0.38)] border border-white/15 hover:border-[#ff6002]/60 transition-all group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="relative w-10 h-10 rounded-xl bg-[#ff6002]/15 text-[#ff6002] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" strokeWidth={2.2} />
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff6002] text-white text-[10px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            </span>

            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-[15px] sm:text-[16px] font-bold text-white tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
                <span className="text-[11px] font-medium text-[#e8dec8]/80">
                  ({totalCount} item)
                </span>
              </div>
              {latestItem && (
                <p className="text-[11.5px] text-[#e8dec8]/75 truncate">
                  {latestItem.name}
                  {latestItem.variant ? ` · ${latestItem.variant}` : ""}
                  {extraCount > 0 ? ` +${extraCount} lainnya` : ""}
                </p>
              )}
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ff6002] group-hover:bg-[#ff7f33] text-white text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.07em] transition-colors shrink-0">
            <span>CHECKOUT</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
