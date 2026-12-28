"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ReceiptText,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { useCart } from "@/components/CartContext";
import { formatRupiah, ROASTERY_BEANS } from "@/data/javanicaContent";
import { getLatestLocalTransaction, TransactionRecord } from "@/lib/transactions";
import { useLanguage } from "@/components/LanguageContext";

export default function CartPage() {
  const { items, totalCount, subtotal, updateQty, removeItem, clearBag } = useCart();
  const { pick } = useLanguage();
  const [latestTx, setLatestTx] = useState<TransactionRecord | null>(null);

  useEffect(() => {
    setLatestTx(getLatestLocalTransaction());
  }, []);

  const featuredBeans = ROASTERY_BEANS.filter((b) => b.featured).slice(0, 4);

  return (
    <div className={`bg-[#f9f7f2] min-h-[70vh] ${items.length > 0 ? "pb-24 lg:pb-0" : ""}`}>
      <SubpageBanner title={pick("KERANJANG", "CART")} theme="silver" />

      <section className="py-10 lg:py-14">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div>
              <div className="max-w-lg mx-auto text-center py-10 px-6 rounded-2xl bg-white border border-[#e5ded0]">
                <div className="w-14 h-14 rounded-full bg-[#f5f1e8] text-[#2c4330] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h2 className="mt-4 text-[22px] sm:text-[26px] font-bold text-[#1e3122]">
                  {pick("Keranjang masih kosong", "Your cart is empty")}
                </h2>
                <p className="mt-2 text-[14px] text-[#5c6961] leading-relaxed">
                  {pick(
                    "Belum ada biji kopi yang dipilih. Pilih house blend atau single origin Jawa Barat favoritmu dulu yuk.",
                    "No coffee beans added yet. Browse our West Java house blends and single origins."
                  )}
                </p>
                <div className="mt-6">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[13.5px] uppercase tracking-[0.06em] transition-colors"
                  >
                    <span>{pick("Lihat Katalog Kopi", "Browse Coffee Shop")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Quiet single-line link ONLY visible if user has a previous transaction */}
                {latestTx && (
                  <div className="mt-5 pt-4 border-t border-[#efe9dc]">
                    <Link
                      href={`/transaksi/${encodeURIComponent(latestTx.orderCode)}`}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#55635a] hover:text-[#ff6002] transition-colors"
                    >
                      <ReceiptText className="w-3.5 h-3.5 text-[#3f6b47]" />
                      <span>
                        {pick("Lihat transaksi terakhirmu:", "View your latest transaction:")}{" "}
                        <strong className="font-mono text-[#1e3122]">{latestTx.orderCode}</strong> →
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Recommendations */}
              <div className="mt-12">
                <div className="flex items-end justify-between gap-4 mb-5">
                  <h3 className="text-[19px] sm:text-[22px] font-bold text-[#1e3122]">
                    {pick("Paling Banyak Dicari", "Popular Roasts")}
                  </h3>
                  <Link
                    href="/shop"
                    className="text-[13px] font-bold text-[#2c4330] hover:text-[#ff6002]"
                  >
                    {pick("Semua kopi →", "All coffee →")}
                  </Link>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {featuredBeans.map((bean) => (
                    <Link
                      key={bean.id}
                      href={`/produk/${bean.slug}`}
                      className="group flex flex-col rounded-[14px] bg-white border border-[#e5ded0] hover:border-[#2c4330]/45 hover:shadow-md transition-all p-2 sm:p-2.5"
                    >
                      <div className="relative w-full aspect-square rounded-[10px] overflow-hidden bg-[#f4efe7]">
                        <img
                          src={bean.image}
                          alt={bean.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-1 pt-2.5 pb-1">
                        <span className="text-[10px] font-bold uppercase text-[#6d7871]">
                          {bean.category}
                        </span>
                        <h4 className="mt-0.5 text-[15px] font-bold text-[#1e3122] group-hover:text-[#ff6002] transition-colors">
                          {bean.name}
                        </h4>
                        <span className="mt-1 block text-[14.5px] font-bold text-[#2c4330] tabular-nums">
                          {formatRupiah(bean.basePrice200g)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Clean 2-Column Dedicated Cart Page (No Floating Bar!) */
            <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.95fr] gap-6 lg:gap-8 items-start">
              {/* LEFT: Cart Items */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[17px] sm:text-[19px] font-bold text-[#1e3122]">
                    {pick("Produk di Keranjang", "Items in Cart")} ({totalCount})
                  </h2>
                  <button
                    type="button"
                    onClick={clearBag}
                    className="text-[12.5px] font-semibold text-[#7a857e] hover:text-red-600 transition-colors cursor-pointer"
                  >
                    {pick("Kosongkan", "Clear all")}
                  </button>
                </div>

                <div className="space-y-3">
                  {items.map((item) => {
                    const key = `${item.id}-${item.variant ?? "default"}`;
                    const productHref = item.slug ? `/produk/${item.slug}` : "/shop";

                    return (
                      <div
                        key={key}
                        className="rounded-2xl bg-white border border-[#e5ded0] p-4 sm:p-5 flex items-start gap-4"
                      >
                        <Link
                          href={productHref}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#f4efe7] shrink-0 border border-[#ece5d9]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <Link
                                href={productHref}
                                className="text-[16px] sm:text-[18px] font-bold text-[#1e3122] hover:text-[#ff6002] transition-colors block truncate"
                              >
                                {item.name}
                              </Link>
                              {item.variant && (
                                <span className="mt-1 inline-block px-2.5 py-0.5 rounded-full bg-[#f5f1e8] text-[11.5px] font-semibold text-[#3d4741]">
                                  {item.variant}
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id, item.variant)}
                              aria-label={`Hapus ${item.name}`}
                              className="p-1.5 text-[#8a948e] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-xl border border-[#dcd5c9] bg-white">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, item.variant, -1)}
                                aria-label="Kurangi jumlah"
                                className="w-8 h-8 flex items-center justify-center text-[#1e3122] hover:bg-[#f7f4ee] hover:text-[#ff6002] cursor-pointer rounded-l-xl"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-9 text-center text-[14px] font-bold text-[#1e3122] tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, item.variant, 1)}
                                aria-label="Tambah jumlah"
                                className="w-8 h-8 flex items-center justify-center text-[#1e3122] hover:bg-[#f7f4ee] hover:text-[#ff6002] cursor-pointer rounded-r-xl"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              {item.qty > 1 && (
                                <span className="block text-[11px] text-[#7a857e] tabular-nums">
                                  {formatRupiah(item.price)} / pack
                                </span>
                              )}
                              <span className="text-[16.5px] sm:text-[18px] font-bold text-[#1e3122] tabular-nums">
                                {formatRupiah(item.price * item.qty)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#2c4330] hover:text-[#ff6002] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{pick("Tambah kopi lainnya", "Continue shopping")}</span>
                  </Link>
                </div>
              </div>

              {/* RIGHT: Clean Sticky Order Summary -> Proceeds to /checkout */}
              <div className="lg:sticky lg:top-[120px] rounded-2xl bg-white border border-[#e5ded0] p-6 shadow-[0_6px_24px_rgba(30,49,34,0.04)]">
                <h3 className="text-[16px] font-bold text-[#1e3122] pb-4 border-b border-[#efe9dc]">
                  {pick("Ringkasan Belanja", "Order Summary")}
                </h3>

                <div className="py-4 space-y-2.5 text-[14px]">
                  <div className="flex items-center justify-between text-[#55635a]">
                    <span>
                      Subtotal ({totalCount} {pick("item", "items")})
                    </span>
                    <span className="font-semibold text-[#1e3122] tabular-nums">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#55635a]">
                    <span>{pick("Pengiriman", "Delivery")}</span>
                    <span className="text-[13px] text-[#6d7871]">
                      {pick("Dipilih saat checkout", "Selected at checkout")}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#efe9dc] flex items-baseline justify-between">
                  <span className="text-[14px] font-bold text-[#1e3122]">
                    {pick("Total", "Total")}
                  </span>
                  <span className="text-[22px] font-bold text-[#ff6002] tabular-nums">
                    {formatRupiah(subtotal)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-5 w-full h-12 px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[14px] uppercase tracking-[0.05em] inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <span>{pick("Lanjut ke Checkout", "Proceed to Checkout")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="mt-4 pt-4 border-t border-[#efe9dc] flex items-center gap-2 text-[12px] text-[#5c6961]">
                  <ShieldCheck className="w-4 h-4 text-[#3f6b47] shrink-0" />
                  <span>
                    {pick(
                      "Pembayaran via QRIS & Transfer Bank + upload bukti transaksi.",
                      "Payment via QRIS & Bank Transfer with proof of payment upload."
                    )}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      {/* Clean Mobile Docked Bottom Bar on /keranjang (only < lg; desktop uses sticky summary card) */}
      {items.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-[#e0d9cc] px-4 py-3 shadow-[0_-4px_18px_rgba(30,49,34,0.06)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] font-semibold text-[#647169]">
                Total ({totalCount} {pick("item", "items")})
              </span>
              <span className="text-[18px] font-extrabold text-[#1e3122] tabular-nums leading-tight">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="h-[44px] px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[13px] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>{pick("Lanjut ke checkout", "Checkout")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
