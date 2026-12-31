"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coffee,
  Flame,
  MapPin,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
} from "lucide-react";
import {
  BeanProduct,
  calcBeanPrice,
  formatRupiah,
  GRIND_OPTIONS,
  ROASTED_WEIGHT_OPTIONS,
  WeightOption,
} from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { trackAddToCart, trackContact, trackViewContent } from "@/lib/metaPixel";
import { useCart } from "./CartContext";
import { ShopeeBadge, TokopediaBadge } from "./MarketplaceLogos";
import { useLanguage } from "./LanguageContext";

function getRoastLevelStep(level: BeanProduct["roastLevel"]): number {
  switch (level) {
    case "Unroasted":
      return 0;
    case "Light-Medium":
      return 2;
    case "Medium":
      return 3;
    case "Medium-Dark":
      return 4;
    case "Dark":
      return 5;
  }
}

interface BeanDetailClientProps {
  bean: BeanProduct;
  relatedBeans: BeanProduct[];
}

export function BeanDetailClient({ bean, relatedBeans }: BeanDetailClientProps) {
  const router = useRouter();
  const brand = getBrandIdentity();
  const { addItem } = useCart();
  const { pick } = useLanguage();

  const [weight, setWeight] = useState<WeightOption["id"]>("200g");
  const [grind, setGrind] = useState<string>("whole");
  const [qty, setQty] = useState<number>(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    trackViewContent({
      id: bean.id,
      name: bean.name,
      category: bean.category,
      value: bean.basePrice200g,
    });
  }, [bean.id, bean.name, bean.category, bean.basePrice200g]);

  const unitPrice = calcBeanPrice(bean.basePrice200g, weight, bean.isGreenBean);
  const totalPrice = unitPrice * qty;
  const activeGrindObj = GRIND_OPTIONS.find((g) => g.id === grind) || GRIND_OPTIONS[0];
  const roastStep = getRoastLevelStep(bean.roastLevel);

  const weightLabel = (id: WeightOption["id"]) => {
    if (!bean.isGreenBean) return id;
    if (id === "200g") return "500g";
    if (id === "500g") return "1kg";
    return "5kg";
  };

  const currentVariantLabel = bean.isGreenBean
    ? `${weightLabel(weight)} · Raw Green Bean`
    : `${weightLabel(weight)} · ${activeGrindObj.shortLabel}`;

  const handleAction = (goToCheckout: boolean) => {
    addItem(
      {
        id: bean.id,
        slug: bean.slug,
        name: bean.name,
        price: unitPrice,
        image: bean.image,
        variant: currentVariantLabel,
      },
      qty
    );

    trackAddToCart({
      id: bean.id,
      name: bean.name,
      variant: currentVariantLabel,
      value: totalPrice,
      qty,
    });

    if (goToCheckout) {
      router.push("/checkout");
      return;
    }

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 3200);
  };

  const waAskUrl = `https://wa.me/${brand.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Halo ${brand.brandTop}, saya mau tanya tentang biji kopi ${bean.name} (${currentVariantLabel}).`
  )}`;

  return (
    <div className="bg-[#f9f7f2] pb-24">
      {/* Clean Top Back Bar */}
      <div className="bg-white border-b border-[#eae3d6]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f5f1e8] hover:bg-[#ece5d7] text-[12.5px] font-semibold text-[#2c4330] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{pick("Semua Kopi", "All Coffee")}</span>
          </Link>

          <span className="text-[12px] font-medium text-[#75817a] truncate">
            {bean.category} · {bean.roastLevel}
          </span>
        </div>
      </div>

      {/* Main Product Showcase (Clean 2-Column, Zero Floating Bar) */}
      <section className="py-7 sm:py-10 lg:py-12">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-7 lg:gap-12 items-start">
            {/* LEFT COLUMN: Clean Square Product Card + Taste & Origin Passport */}
            <div className="lg:sticky lg:top-[120px] space-y-5">
              <div className="rounded-2xl bg-white border border-[#e5ded0] p-3 sm:p-4 shadow-[0_6px_24px_rgba(30,49,34,0.04)]">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#f4efe7]">
                  <img
                    src={bean.image}
                    alt={bean.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Profil Rasa & Origin Card */}
              <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#efe9dc]">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#bd4800]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#55635a]">
                      {pick("TINGKAT SANGRAI", "ROAST PROFILE")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <span
                          key={step}
                          className={`h-2 w-5 rounded-full ${
                            step <= roastStep
                              ? step >= 4
                                ? "bg-[#2c4330]"
                                : "bg-[#bd4800]"
                              : "bg-[#e5ded0]"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[12px] font-bold text-[#2c4330]">
                      {bean.roastLevel}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#7a857e]">
                        Origin
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        {bean.origin}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Coffee className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#7a857e]">
                        Process
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        {bean.process}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Flame className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#7a857e]">
                        {pick("Cocok Untuk", "Best For")}
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        {bean.recommendedFor}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <PackageCheck className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#7a857e]">
                        {pick("Kemasan", "Packaging")}
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        One-Way Valve · Roast Bandung
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Clean Inline Variant Configurator & Direct Actions */}
            <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-7 lg:p-8 shadow-[0_6px_24px_rgba(30,49,34,0.04)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#2c4330] text-[#ebe0be] text-[10.5px] font-bold uppercase tracking-[0.08em]">
                  {bean.category}
                </span>
                {bean.badge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#fff0e6] text-[#bd4800] text-[10.5px] font-bold uppercase tracking-[0.08em]">
                    {bean.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-[28px] sm:text-[36px] font-bold leading-[112%] text-[#1e3122] tracking-tight">
                {bean.name}
              </h1>

              <p className="mt-1 text-[14.5px] font-medium text-[#5c6961]">{bean.subtitle}</p>

              {/* Dynamic Price */}
              <div className="mt-5 pb-5 border-b border-[#efe9dc] flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[28px] sm:text-[34px] font-bold text-[#bd4800] tabular-nums leading-none">
                  {formatRupiah(totalPrice)}
                </span>
                <span className="text-[13px] font-medium text-[#6f7b74]">
                  / {qty > 1 ? `${qty} × ` : ""}
                  {weightLabel(weight)}
                </span>
              </div>

              {/* Tasting Notes */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {bean.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f7f4ee] border border-[#e8e1d3] text-[12px] font-semibold text-[#2c4330]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#bd4800]" aria-hidden="true" />
                    {note}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-[14.5px] leading-[165%] text-[#3d4741]">
                {bean.description}
              </p>

              {/* STEP 1: Pilih Berat */}
              <div className="mt-6">
                <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#55635a] mb-2.5">
                  {pick("Pilih berat", "Choose weight")}
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {ROASTED_WEIGHT_OPTIONS.map((w) => {
                    const selected = weight === w.id;
                    const optPrice = calcBeanPrice(bean.basePrice200g, w.id, bean.isGreenBean);
                    const isBestValue = w.id === "1kg";
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setWeight(w.id)}
                        className={[
                          "relative rounded-xl p-3 border text-left transition-all cursor-pointer",
                          selected
                            ? "border-[#2c4330] bg-[#2c4330] text-white shadow-xs"
                            : "border-[#dfd8cb] bg-white text-[#1e3122] hover:border-[#2c4330]/50",
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[14.5px] sm:text-[15.5px] font-bold">
                            {weightLabel(w.id)}
                          </span>
                          {isBestValue && (
                            <span
                              className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
                                selected
                                  ? "bg-[#bd4800] text-white"
                                  : "bg-[#fff0e6] text-[#bd4800]"
                              }`}
                            >
                              {pick("HEMAT", "SAVE")}
                            </span>
                          )}
                        </div>
                        <span
                          className={`block text-[11.5px] mt-1 font-medium tabular-nums ${
                            selected ? "text-[#ebe0be]" : "text-[#6d7871]"
                          }`}
                        >
                          {formatRupiah(optPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2: Pilih Gilingan */}
              {!bean.isGreenBean && (
                <div className="mt-6">
                  <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#55635a] mb-2.5">
                    {pick("Pilih gilingan", "Choose grind size")}
                  </span>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {GRIND_OPTIONS.map((g) => {
                      const selected = grind === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGrind(g.id)}
                          className={[
                            "rounded-xl px-3 py-2.5 border text-[12.5px] font-semibold transition-all cursor-pointer text-center",
                            selected
                              ? "border-[#2c4330] bg-[#2c4330] text-white"
                              : "border-[#dfd8cb] bg-white text-[#232b26] hover:border-[#2c4330]/50",
                          ].join(" ")}
                        >
                          {g.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 rounded-xl bg-[#f7f4ee] px-3.5 py-2.5 text-[12.5px] text-[#3d4741]">
                    <strong className="text-[#2c4330]">{activeGrindObj.label}:</strong>{" "}
                    {activeGrindObj.recommendedFor}
                  </p>
                </div>
              )}

              {/* STEP 3: Jumlah */}
              <div className="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-[#efe9dc]">
                <div>
                  <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#55635a]">
                    {pick("Jumlah", "Quantity")}
                  </span>
                  <span className="text-[12.5px] text-[#75817a]">
                    {currentVariantLabel}
                  </span>
                </div>

                <div className="inline-flex items-center justify-between rounded-xl border border-[#dcd5c9] h-11 w-[124px] px-1.5 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1e3122] hover:bg-[#f7f4ee] hover:text-[#bd4800] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-[15px] font-bold text-[#1e3122] tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Tambah jumlah"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1e3122] hover:bg-[#f7f4ee] hover:text-[#bd4800] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Payment & Ask WA Info */}
              <div className="mt-6 pt-5 border-t border-[#efe9dc] flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#5c6961]">
                <span>
                  {pick("Pembayaran: ", "Payment: ")}
                  <strong className="text-[#1e3122]">QRIS &amp; Transfer Bank</strong>
                </span>
                <a
                  href={waAskUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackContact(`WhatsApp Product: ${bean.name}`)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2c4330] hover:text-[#bd4800] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{pick("Tanya via WhatsApp", "Ask via WhatsApp")}</span>
                </a>
              </div>

              {/* Quiet Marketplace Alternatives */}
              <div className="mt-5 pt-4 border-t border-[#efe9dc]">
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#7a857e] mb-2.5">
                  {pick("Atau order di Official Store", "Or order on Official Store")}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <TokopediaBadge
                    href={bean.tokopediaUrl || brand.marketplaces.tokopedia}
                    variant="light"
                    subtitle="Javanica Coffee Mart"
                  />
                  <ShopeeBadge
                    href={brand.marketplaces.shopee}
                    variant="light"
                    subtitle="Roasted Coffee Beans"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Beans Section (Matching New Clean Card Design) */}
      <section className="py-12 lg:py-16 bg-white border-t border-[#e8e1d5]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-7">
            <h2 className="text-[22px] lg:text-[28px] font-bold uppercase leading-[115%] text-[#1e3122]">
              {pick("Kopi Lainnya", "More Coffee Beans")}
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#2c4330] hover:text-[#bd4800] transition-colors"
            >
              <span>{pick("Lihat semua", "View all")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {relatedBeans.map((rel) => (
              <Link
                key={rel.id}
                href={`/produk/${rel.slug}`}
                className="group flex flex-col min-w-0 rounded-[14px] bg-[#f9f7f2] border border-[#e6dfd3] hover:border-[#2c4330]/45 hover:bg-white hover:shadow-md transition-all p-2 sm:p-2.5"
              >
                <div className="relative w-full aspect-square rounded-[10px] overflow-hidden bg-[#f4efe7] shrink-0">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="px-1 pt-2.5 pb-1 flex flex-col flex-1 justify-between gap-2 min-w-0">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#6d7871]">
                      {rel.category}
                    </span>
                    <h3 className="mt-0.5 text-[15px] sm:text-[16px] font-bold text-[#1e3122] leading-snug group-hover:text-[#bd4800] transition-colors line-clamp-2">
                      {rel.name}
                    </h3>
                  </div>

                  <span className="text-[14.5px] sm:text-[16px] font-bold text-[#2c4330] tabular-nums">
                    {formatRupiah(rel.basePrice200g)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Ephemeral Pill Toast above Docked Buybar (matching kopibing.id) */}
      {justAdded && (
        <div className="fixed bottom-[90px] left-1/2 -translate-x-1/2 z-50 pointer-events-auto animate-float-in">
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#2c4330] text-white text-[13px] font-semibold shadow-lg whitespace-nowrap">
            <Check className="w-4 h-4 text-[#ff7f33]" strokeWidth={2.8} />
            <span>{pick("Masuk keranjang", "Added to cart")}</span>
            <Link
              href="/keranjang"
              className="text-[#ff7f33] hover:text-white font-bold pl-1 border-l border-white/20"
            >
              {pick("Lihat →", "View →")}
            </Link>
          </div>
        </div>
      )}

      {/* Restrained Docked Buybar ONLY on PDP (kopibing.id style: centered 640px card on desktop, clean full-width on mobile) */}
      <div className="fixed bottom-0 left-0 right-0 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[640px] z-40 bg-white border-t md:border md:border-b-0 border-[#e0d9cc] md:rounded-t-[14px] px-4 py-3 shadow-[0_-4px_18px_rgba(30,49,34,0.06)]">
        <div className="flex items-center justify-between gap-2.5 sm:gap-3">
          {/* Selected Variant & Live Price */}
          <div className="flex-1 min-w-0">
            <span className="block text-[11px] font-semibold text-[#647169] truncate">
              {currentVariantLabel}
              {qty > 1 ? ` · ×${qty}` : ""}
            </span>
            <span className="block text-[16px] sm:text-[19px] font-extrabold text-[#1e3122] tabular-nums leading-tight">
              {formatRupiah(totalPrice)}
            </span>
          </div>

          {/* 2 Clean Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleAction(false)}
              className={[
                "h-[44px] sm:h-[46px] px-3 sm:px-4 rounded-xl border-[1.5px] font-bold text-[12.5px] sm:text-[13.5px] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap",
                justAdded
                  ? "border-[#2f6f44] bg-[#2f6f44] text-white"
                  : "border-[#2c4330] bg-white hover:bg-[#f5f1e8] text-[#2c4330]",
              ].join(" ")}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2.8} />
                  <span>{pick("Ditambahkan", "Added")}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>{pick("+ Keranjang", "+ Cart")}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleAction(true)}
              className="h-[44px] sm:h-[46px] px-3.5 sm:px-5 rounded-xl bg-[#bd4800] hover:bg-[#a33e00] text-white font-bold text-[12.5px] sm:text-[13.5px] inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
            >
              {pick("Beli langsung", "Buy now")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
