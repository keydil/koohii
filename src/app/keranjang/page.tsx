"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Plus,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { formatRupiah, ROASTERY_BEANS } from "@/data/javanicaContent";
import { getLatestLocalTransaction, TransactionRecord } from "@/lib/transactions";
import { useLanguage } from "@/components/LanguageContext";

const GRIND_OPTIONS = [
  "Whole Bean",
  "Pour-Over (V60)",
  "Espresso",
  "French Press",
] as const;

function normalizeGrindLabel(raw?: string): string {
  if (!raw) return "Whole Bean";
  const lower = raw.toLowerCase();
  if (lower.includes("whole") || lower.includes("biji")) return "Whole Bean";
  if (lower.includes("v60") || lower.includes("pour") || lower.includes("medium") || lower.includes("sedang")) {
    return "Pour-Over (V60)";
  }
  if (lower.includes("espresso") || lower.includes("fine") || lower.includes("halus")) {
    return "Espresso";
  }
  if (lower.includes("french") || lower.includes("coarse") || lower.includes("kasar") || lower.includes("tubruk")) {
    return "French Press";
  }
  return raw;
}

function parseBagVariant(variant?: string): { weight: string; grind: string } {
  if (!variant) return { weight: "200g", grind: "Whole Bean" };
  const parts = variant
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return {
      weight: parts[0],
      grind: normalizeGrindLabel(parts.slice(1).join(" · ")),
    };
  }
  if (/\d+\s*(g|gr|gram|kg)/i.test(parts[0] || "")) {
    return { weight: parts[0], grind: "Whole Bean" };
  }
  return { weight: "200g", grind: normalizeGrindLabel(parts[0]) };
}

function composeBagVariant(weight: string, grind: string): string {
  return `${weight} · ${grind}`;
}

export default function CartPage() {
  const { items, totalCount, subtotal, updateQty, updateVariant, removeItem } = useCart();
  const { pick } = useLanguage();
  const [latestTx, setLatestTx] = useState<TransactionRecord | null>(null);

  useEffect(() => {
    setLatestTx(getLatestLocalTransaction());
  }, []);

  const featuredBeans = ROASTERY_BEANS.filter((b) => b.featured).slice(0, 4);

  return (
    <div className="bg-[#f9f7f2] text-[#1e3122] min-h-[75vh]">
      {/* Breadcrumb Bar (Matches Stitch Desktop & Mobile 1:1) */}
      <div className="border-b border-[#e3dcd0] bg-[#f4f1ea]">
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1e3122] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{pick("Lanjut Belanja", "Continue Shopping")}</span>
          </Link>
          <span className="hidden sm:inline text-[12px] font-semibold text-[#5c6961]">
            / {pick("Keranjang Belanja", "Shopping Bag")}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <section className="max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-14 sm:pb-16">
        {/* Editorial Heading */}
        <div className="flex flex-col gap-0.5 sm:gap-1 sm:pb-6 sm:border-b sm:border-[#e3dcd0]">
          <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#bd4800]">
            {pick("TAHAP 1 · PESANAN LANGSUNG", "STEP 1 · DIRECT ORDER")}
          </span>
          <h1 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#1e3122]">
            {pick("Keranjangmu", "Your Bag")}
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="pt-6 sm:pt-8">
            <div className="max-w-lg mx-auto text-center py-10 px-6 rounded-[6px] bg-white border border-[#dfd9cd]">
              <div className="w-12 h-12 rounded-full bg-[#f4f1ea] text-[#345039] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h2 className="font-editorial mt-4 text-[22px] sm:text-[24px] font-bold text-[#1e3122]">
                {pick("Keranjang masih kosong", "Your bag is currently empty")}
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
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-[#bd4800] hover:bg-[#a33e00] text-white font-semibold text-[14px] transition-colors"
                >
                  <span>{pick("Lihat Katalog Kopi", "Browse Roasted Beans")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {latestTx && (
                <div className="mt-5 pt-4 border-t border-[#e3dcd0]">
                  <Link
                    href={`/transaksi/${encodeURIComponent(latestTx.orderCode)}`}
                    className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[12.5px] font-semibold text-[#55635a] hover:text-[#bd4800] transition-colors"
                  >
                    <ReceiptText className="w-4 h-4 text-[#345039] shrink-0" />
                    <span>{pick("Transaksi terakhirmu:", "Latest transaction:")}</span>
                    <span className="font-mono font-semibold text-[#1e3122] whitespace-nowrap">
                      {latestTx.orderCode} →
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Popular Roasts */}
            <div className="mt-10 sm:mt-12">
              <div className="flex items-end justify-between gap-4 mb-4">
                <h3 className="font-editorial text-[20px] sm:text-[22px] font-bold text-[#1e3122]">
                  {pick("Paling Banyak Dicari", "Popular Roasts")}
                </h3>
                <Link
                  href="/shop"
                  className="text-[13px] font-semibold text-[#345039] hover:text-[#bd4800]"
                >
                  {pick("Semua kopi →", "All coffee →")}
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {featuredBeans.map((bean) => (
                  <Link
                    key={bean.id}
                    href={`/produk/${bean.slug}`}
                    className="group flex flex-col rounded-[6px] bg-white border border-[#dfd9cd] hover:border-[#345039] transition-colors p-2 sm:p-2.5"
                  >
                    <div className="relative w-full aspect-square rounded-[4px] overflow-hidden bg-[#f4efe7]">
                      <img
                        src={bean.image}
                        alt={bean.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-1 pt-2.5 pb-1">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#6d7871]">
                        {bean.category}
                      </span>
                      <h4 className="mt-0.5 text-[14.5px] font-semibold text-[#1e3122] group-hover:text-[#bd4800] transition-colors">
                        {bean.name}
                      </h4>
                      <span className="mt-1 block font-mono text-[13.5px] font-medium text-[#1e3122] tabular-nums">
                        {formatRupiah(bean.basePrice200g)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="pt-4 sm:pt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            {/* LEFT 7 COLS: Bag Items Card + Add More Link */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-col divide-y divide-[#e3dcd0] border border-[#dfd9cd] rounded-[6px] bg-white px-4">
                {items.map((item) => {
                  const key = `${item.id}-${item.variant ?? "default"}`;
                  const productHref = item.slug ? `/produk/${item.slug}` : "/shop";
                  const { weight, grind } = parseBagVariant(item.variant);
                  const grindChoices = GRIND_OPTIONS.includes(
                    grind as (typeof GRIND_OPTIONS)[number]
                  )
                    ? GRIND_OPTIONS
                    : [grind, ...GRIND_OPTIONS];

                  return (
                    <div key={key} className="py-4 flex items-start gap-3 sm:gap-4">
                      <Link
                        href={productHref}
                        className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-[6px] overflow-hidden border border-[#e3dcd0] bg-[#f4efe7]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-col min-w-0">
                            <Link
                              href={productHref}
                              className="text-[15px] font-semibold text-[#1e3122] hover:text-[#bd4800] leading-snug transition-colors"
                            >
                              {item.name}
                            </Link>
                            <span className="font-mono text-[13px] text-[#5c6961] tabular-nums">
                              {weight} · {formatRupiah(item.price)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.variant)}
                            className="text-[12px] font-semibold text-[#5c6961] hover:text-[#bd4800] shrink-0 transition-colors cursor-pointer"
                          >
                            {pick("Hapus", "Remove")}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 sm:gap-3">
                          <div className="flex items-center gap-2 flex-1 sm:flex-none min-w-0">
                            <label
                              htmlFor={`grind-${key}`}
                              className="hidden sm:inline text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961] shrink-0"
                            >
                              {pick("GILINGAN", "GRIND")}
                            </label>
                            <div className="relative flex-1 sm:flex-none">
                              <select
                                id={`grind-${key}`}
                                aria-label={pick("Ukuran gilingan", "Grind size")}
                                value={grind}
                                onChange={(e) =>
                                  updateVariant(
                                    item.id,
                                    item.variant,
                                    composeBagVariant(weight, e.target.value)
                                  )
                                }
                                className="w-full sm:w-auto appearance-none rounded-[6px] border border-[#cfc9bd] bg-white text-[13.5px] text-[#1e3122] py-1.5 pl-2.5 pr-8 focus:outline-none focus:border-[#345039] cursor-pointer"
                              >
                                {grindChoices.map((g) => (
                                  <option key={g} value={g}>
                                    {g}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="w-3.5 h-3.5 text-[#5c6961] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                            </div>
                          </div>

                          <div className="inline-flex items-center rounded-[6px] border border-[#cfc9bd] bg-white shrink-0">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, item.variant, -1)}
                              aria-label={pick("Kurangi jumlah", "Decrease quantity")}
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[15px] text-[#1e3122] hover:bg-[#f4f1ea] rounded-l-[6px] cursor-pointer"
                            >
                              −
                            </button>
                            <span className="font-mono text-[13px] w-6 sm:w-7 text-center tabular-nums text-[#1e3122]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, item.variant, 1)}
                              aria-label={pick("Tambah jumlah", "Increase quantity")}
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[15px] text-[#1e3122] hover:bg-[#f4f1ea] rounded-r-[6px] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/shop"
                className="self-start inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1e3122] hover:text-[#bd4800] hover:underline transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{pick("Tambah biji kopi lainnya", "Add more beans or gear")}</span>
              </Link>
            </div>

            {/* RIGHT 5 COLS: Warm Tinted Order Summary (No Floating Mobile Bar!) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[116px] p-4 sm:p-6 rounded-[6px] border border-[#d8d2c6] bg-[#f4f1ea] flex flex-col gap-3 sm:gap-4">
              <h2 className="hidden lg:block font-editorial text-[22px] font-semibold text-[#1e3122] border-b border-[#dfd9cd] pb-2.5">
                {pick("Ringkasan Pesanan", "Order Summary")}
              </h2>

              <dl className="flex flex-col gap-1.5 sm:gap-2">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[14px] text-[#5c6961]">
                    {pick("Item", "Items")} ({totalCount})
                  </dt>
                  <dd className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                    {formatRupiah(subtotal)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[14px] text-[#5c6961]">
                    {pick("Pengiriman", "Shipping")}
                  </dt>
                  <dd className="text-[12px] font-semibold text-[#bd4800] text-right">
                    {pick("Dihitung saat checkout", "Calculated at checkout")}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#dfd9cd]">
                  <dt className="text-[18px] font-semibold text-[#1e3122]">Subtotal</dt>
                  <dd className="font-mono text-[18px] font-bold text-[#1e3122] tabular-nums whitespace-nowrap">
                    {formatRupiah(subtotal)}
                  </dd>
                </div>
              </dl>

              <p className="text-[12px] font-medium text-[#5c6961] leading-relaxed">
                {pick(
                  "Ongkos kirim dihitung tim kami setelah checkout, atau pilih ambil gratis di roastery Jl. BKR 155, Bandung.",
                  "Shipping fee calculated by our team at checkout, or choose free roastery pickup at Jl. BKR 155, Bandung."
                )}
              </p>

              {/* ORANGE CTA BUTTON per user request */}
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-[#bd4800] hover:bg-[#a33e00] text-white font-semibold text-[14px] transition-colors"
              >
                <span>{pick("Lanjut ke Checkout", "Proceed to Checkout")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {latestTx && (
                <Link
                  href={`/transaksi/${encodeURIComponent(latestTx.orderCode)}`}
                  className="pt-2 border-t border-[#e3dcd0] inline-flex flex-wrap items-center justify-center gap-1.5 text-[12px] font-semibold text-[#55635a] hover:text-[#bd4800] transition-colors"
                >
                  <ReceiptText className="w-3.5 h-3.5 text-[#345039] shrink-0" />
                  <span>{pick("Transaksi terakhir:", "Latest transaction:")}</span>
                  <span className="font-mono text-[#1e3122] whitespace-nowrap">
                    {latestTx.orderCode} →
                  </span>
                </Link>
              )}
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
