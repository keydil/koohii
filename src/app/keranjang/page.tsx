"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { useCart } from "@/components/CartContext";
import { AccentKey, formatRupiah, ROASTERY_BEANS } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { ShopeeBadge, TokopediaBadge } from "@/components/MarketplaceLogos";

type DeliveryMethod = "pickup" | "instant" | "ekspedisi";

const DELIVERY_OPTIONS: {
  id: DeliveryMethod;
  title: string;
  desc: string;
  badge: string;
}[] = [
  {
    id: "pickup",
    title: "Ambil di Roastery (Jl. BKR 155)",
    desc: "Bisa sekalian lihat gilingan fresh & ngopi di bar Bandung",
    badge: "GRATIS",
  },
  {
    id: "instant",
    title: "Kurir Instan Bandung",
    desc: "GoSend / GrabExpress Same Day area Kota Bandung",
    badge: "VIA WA",
  },
  {
    id: "ekspedisi",
    title: "Ekspedisi Luar Kota",
    desc: "JNE / J&T / Paxel ke seluruh Indonesia (packing valve aman)",
    badge: "VIA WA",
  },
];

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#2d7a4f]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

export default function CartPage() {
  const brand = getBrandIdentity();
  const { items, totalCount, subtotal, updateQty, removeItem, clearBag } = useCart();

  const [delivery, setDelivery] = useState<DeliveryMethod>("pickup");
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");

  const featuredBeans = ROASTERY_BEANS.filter((b) => b.featured).slice(0, 4);

  const buildWhatsAppCheckoutUrl = () => {
    const selectedDelivery =
      DELIVERY_OPTIONS.find((d) => d.id === delivery)?.title || "Ambil di Roastery";
    const lines = [
      `Halo ${brand.brandTop} ${brand.brandBottom}, saya mau order biji kopi:`,
      "",
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${item.variant ? ` (${item.variant})` : ""} × ${item.qty} — ${formatRupiah(
            item.price * item.qty
          )}`
      ),
      "",
      `Subtotal: ${formatRupiah(subtotal)}`,
      `Pengiriman: ${selectedDelivery}`,
      ...(customerName.trim() ? [`Nama: ${customerName.trim()}`] : []),
      ...(notes.trim() ? [`Catatan / Alamat: ${notes.trim()}`] : []),
      "",
      "Mohon konfirmasi total & pembayarannya ya. Terima kasih!",
    ];

    const phone = brand.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div className={`bg-white ${items.length > 0 ? "pb-24 lg:pb-0" : ""}`}>
      <SubpageBanner
        title="KERANJANG BELANJA"
        subtitle="FRESHLY ROASTED IN BANDUNG · PICKUP JL. BKR 155 ATAU KIRIM KE SELURUH INDONESIA"
        theme="boulder"
      />

      <section className="py-10 lg:py-16">
        <div className="wc-container">
          {items.length === 0 ? (
            /* Empty Cart State + Quick Recommended Beans */
            <div>
              <div className="max-w-xl mx-auto text-center py-8 sm:py-12 px-6 rounded-lg bg-[#f7f4ee] border border-[#e7dfd1]">
                <div className="w-14 h-14 rounded-full bg-[#0e291e] text-[#ff6002] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h2 className="mt-4 text-[24px] sm:text-[28px] font-bold uppercase text-[#0a1f16]">
                  KERANJANG MASIH KOSONG
                </h2>
                <p className="mt-2 text-[14.5px] text-[#555e58] leading-relaxed">
                  Belum ada biji kopi yang dipilih. Yuk cek koleksi house blend dan single origin
                  Jawa Barat kami — bisa pilih Whole Bean atau langsung giling sesuai alat seduhmu.
                </p>
                <div className="mt-6">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#ff6002] hover:bg-[#e85500] text-white font-bold uppercase text-[13px] tracking-[0.1em] transition-colors"
                  >
                    <span>LIHAT KATALOG BIJI KOPI</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Quick Recommendations */}
              <div className="mt-14">
                <div className="flex items-end justify-between gap-4 mb-6">
                  <h3 className="text-[20px] lg:text-[26px] font-bold uppercase text-[#0a1f16]">
                    PALING BANYAK DICARI
                  </h3>
                  <Link
                    href="/shop"
                    className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0e291e] hover:text-[#ff6002]"
                  >
                    SEMUA BIJI KOPI →
                  </Link>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-x-6">
                  {featuredBeans.map((bean) => (
                    <article key={bean.id} className="group flex flex-col min-w-0">
                      <Link href={`/produk/${bean.slug}`} className="flex flex-col flex-1 min-w-0">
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
                        <div className="pt-3">
                          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#6d7670]">
                            {bean.category}
                          </span>
                          <h4 className="mt-0.5 text-[15px] sm:text-[18px] font-bold text-[#0a1f16] group-hover:text-[#ff6002] transition-colors">
                            {bean.name}
                          </h4>
                          <span className="mt-1 block text-[14px] sm:text-[16px] font-bold text-[#0a1f16]">
                            {formatRupiah(bean.basePrice200g)}
                          </span>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Populated 2-Column Full-Page Cart & Checkout */
            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-8 lg:gap-12 items-start">
              {/* LEFT: Daftar Biji Kopi di Keranjang */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b-2 border-[#0e291e]">
                  <h2 className="text-[18px] sm:text-[20px] font-bold uppercase tracking-[0.04em] text-[#0a1f16]">
                    DAFTAR PESANAN ({totalCount} ITEM)
                  </h2>
                  <button
                    type="button"
                    onClick={clearBag}
                    className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7a827d] hover:text-red-600 transition-colors cursor-pointer"
                  >
                    Kosongkan
                  </button>
                </div>

                <ul className="divide-y divide-[#ece5d9]">
                  {items.map((item) => {
                    const key = `${item.id}-${item.variant ?? "default"}`;
                    const productHref = item.slug ? `/produk/${item.slug}` : "/shop";

                    return (
                      <li
                        key={key}
                        className="py-5 sm:py-6 flex items-start gap-4 sm:gap-5"
                      >
                        <Link
                          href={productHref}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-md overflow-hidden bg-[#f7f4ee] shrink-0 border border-[#e7dfd1]"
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
                                className="text-[17px] sm:text-[19px] font-bold text-[#0a1f16] hover:text-[#ff6002] transition-colors block truncate"
                              >
                                {item.name}
                              </Link>
                              {item.variant && (
                                <span className="mt-1 inline-block px-2.5 py-0.5 rounded bg-[#f7f4ee] border border-[#e7dfd1] text-[11.5px] font-semibold text-[#3d4741]">
                                  {item.variant}
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id, item.variant)}
                              aria-label={`Hapus ${item.name}`}
                              className="p-1.5 text-[#8c948f] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded border border-[#dcd5c9] bg-white">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, item.variant, -1)}
                                aria-label="Kurangi jumlah"
                                className="w-8 h-8 flex items-center justify-center text-[#0a1f16] hover:bg-[#f7f4ee] hover:text-[#ff6002] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-9 text-center text-[14px] font-bold text-[#0a1f16] tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, item.variant, 1)}
                                aria-label="Tambah jumlah"
                                className="w-8 h-8 flex items-center justify-center text-[#0a1f16] hover:bg-[#f7f4ee] hover:text-[#ff6002] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              {item.qty > 1 && (
                                <span className="block text-[11px] text-[#7a827d] tabular-nums">
                                  {formatRupiah(item.price)} / pack
                                </span>
                              )}
                              <span className="text-[17px] sm:text-[18px] font-bold text-[#0a1f16] tabular-nums">
                                {formatRupiah(item.price * item.qty)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-5 border-t border-[#ece5d9]">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.09em] text-[#0e291e] hover:text-[#ff6002] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>TAMBAH BIJI KOPI LAINNYA</span>
                  </Link>
                </div>
              </div>

              {/* RIGHT: Sticky Ringkasan & Checkout Panel */}
              <div className="lg:sticky lg:top-[120px] rounded-lg overflow-hidden border border-[#e5ded0] bg-[#f7f4ee]">
                <div className="bg-[#0e291e] text-white px-6 py-4 flex items-center justify-between">
                  <span className="text-[14px] font-bold uppercase tracking-[0.12em]">
                    RINGKASAN CHECKOUT
                  </span>
                  <span className="text-[12px] text-[#e8dec8] font-medium">
                    JL. BKR 155 · BANDUNG
                  </span>
                </div>

                <div className="p-6 space-y-6">
                  {/* Metode Pengambilan / Kirim */}
                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#555e58] mb-2.5">
                      <Truck className="w-3.5 h-3.5 text-[#2d7a4f]" />
                      <span>1. METODE PENGAMBILAN / KIRIM</span>
                    </span>
                    <div className="space-y-2">
                      {DELIVERY_OPTIONS.map((opt) => {
                        const active = delivery === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDelivery(opt.id)}
                            className={[
                              "w-full text-left rounded-md p-3.5 border transition-all cursor-pointer",
                              active
                                ? "border-[#0e291e] bg-white shadow-xs"
                                : "border-[#e2dbd0] bg-white/60 hover:bg-white",
                            ].join(" ")}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13.5px] font-bold text-[#0a1f16]">
                                {opt.title}
                              </span>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                  active
                                    ? "bg-[#0e291e] text-[#ff7f33]"
                                    : "bg-[#ece5d9] text-[#555e58]"
                                }`}
                              >
                                {opt.badge}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[12px] text-[#6d7670]">{opt.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Detail Pemesan */}
                  <div className="space-y-3">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#555e58]">
                      <MapPin className="w-3.5 h-3.5 text-[#2d7a4f]" />
                      <span>2. DETAIL PEMESAN (OPSIONAL)</span>
                    </span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nama lengkap kamu"
                      className="w-full h-11 px-3.5 rounded-md border border-[#dcd5c9] bg-white text-[14px] text-[#0a1f16] placeholder:text-[#8c948f] focus:outline-none focus:border-[#0e291e]"
                    />
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        delivery === "pickup"
                          ? "Jam rencana ambil di BKR 155 / catatan gilingan..."
                          : "Alamat kirim lengkap + catatan gilingan..."
                      }
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#dcd5c9] bg-white text-[14px] text-[#0a1f16] placeholder:text-[#8c948f] focus:outline-none focus:border-[#0e291e] resize-none"
                    />
                  </div>

                  {/* Ringkasan Harga */}
                  <div className="pt-4 border-t border-[#e2dbd0] space-y-2">
                    <div className="flex items-center justify-between text-[13.5px] text-[#555e58]">
                      <span>Subtotal ({totalCount} item)</span>
                      <span className="font-semibold text-[#0a1f16] tabular-nums">
                        {formatRupiah(subtotal)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[13.5px] text-[#555e58]">
                      <span>Ongkir / Pickup</span>
                      <span className="font-semibold text-[#2d7a4f]">
                        {delivery === "pickup" ? "Gratis (Pickup)" : "Konfirmasi di WA"}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-[#e2dbd0] flex items-baseline justify-between">
                      <span className="text-[14px] font-bold uppercase tracking-[0.06em] text-[#0a1f16]">
                        ESTIMASI TOTAL
                      </span>
                      <span className="text-[24px] font-bold text-[#0a1f16] tabular-nums">
                        {formatRupiah(subtotal)}
                      </span>
                    </div>
                  </div>

                  {/* Primary WhatsApp Checkout CTA */}
                  <a
                    href={buildWhatsAppCheckoutUrl()}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      trackInitiateCheckout({
                        contentIds: items.map((i) => i.id),
                        numItems: totalCount,
                        value: subtotal,
                      })
                    }
                    className="w-full h-[52px] px-6 rounded-md bg-[#ff6002] hover:bg-[#e85500] text-white font-bold uppercase text-[13.5px] tracking-[0.09em] inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>CHECKOUT VIA WHATSAPP</span>
                  </a>

                  {/* Marketplace Alternatives */}
                  <div className="pt-4 border-t border-[#e2dbd0]">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7a827d] mb-2.5 text-center">
                      ATAU CHECKOUT LEWAT OFFICIAL MARKETPLACE
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <TokopediaBadge href={brand.marketplaces.tokopedia} variant="compact" />
                      <ShopeeBadge href={brand.marketplaces.shopee} variant="compact" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mobile Floating Bottom Checkout Bar on /keranjang (ala Shopee) */}
      {items.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#e5ded0] shadow-[0_-8px_24px_rgba(10,31,22,0.1)] px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] font-semibold text-[#6d7670]">
                Total ({totalCount} item)
              </span>
              <span className="text-[19px] font-bold text-[#ff6002] tabular-nums leading-tight">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <a
              href={buildWhatsAppCheckoutUrl()}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackInitiateCheckout({
                  contentIds: items.map((i) => i.id),
                  numItems: totalCount,
                  value: subtotal,
                })
              }
              className="h-11 px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold uppercase text-[12.5px] tracking-[0.07em] inline-flex items-center gap-2 shadow-sm shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Checkout WA</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
