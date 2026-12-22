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
  AccentKey,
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

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#3f6b47]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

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
  const { addItem, totalCount } = useCart();

  const [weight, setWeight] = useState<WeightOption["id"]>("200g");
  const [grind, setGrind] = useState<string>("whole");
  const [qty, setQty] = useState<number>(1);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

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

  const handleAction = (goToCart: boolean) => {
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

    if (goToCart) {
      router.push("/keranjang");
      return;
    }

    setToastMsg(`${qty}× ${bean.name} (${currentVariantLabel}) masuk keranjang`);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const waAskUrl = `https://wa.me/${brand.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Halo ${brand.brandTop}, saya mau tanya tentang biji kopi ${bean.name} (${currentVariantLabel}).`
  )}`;

  return (
    <div className="bg-white pb-24">
      {/* Slim Flush Breadcrumb Bar */}
      <div className="bg-[#f7f4ee] border-b border-[#e8e1d5]">
        <div className="wc-container py-3.5 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.11em] text-[#6d7670]"
          >
            <Link href="/" className="hover:text-[#2c4330] transition-colors">
              HOME
            </Link>
            <span className="text-[#c0b7a8]">/</span>
            <Link href="/shop" className="hover:text-[#2c4330] transition-colors">
              ROASTED BEANS
            </Link>
            <span className="text-[#c0b7a8]">/</span>
            <span className="text-[#2c4330] font-bold">{bean.name}</span>
          </nav>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.1em] text-[#2c4330] hover:text-[#ff6002] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>KATALOG</span>
          </Link>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-8 lg:py-12">
        <div className="wc-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] gap-8 lg:gap-12 xl:gap-16 items-start">
            {/* LEFT COLUMN: Framed Product Visual + Roast Passport Card */}
            <div className="lg:sticky lg:top-[120px]">
              <div
                className={`relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-sm ${ACCENT_BG[bean.accent]}`}
              >
                <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                  <img
                    src={bean.image}
                    alt={bean.name}
                    className="w-full h-full object-cover"
                  />
                </figure>
              </div>

              {/* Visual Roast & Origin Passport Card */}
              <div className="mt-5 rounded-lg bg-[#f7f4ee] border border-[#e7dfd1] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#e5ddd0]">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#ff6002]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#555e58]">
                      ROAST PROFILE
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <span
                          key={step}
                          className={`h-2 w-5 sm:w-6 rounded-full transition-colors ${
                            step <= roastStep
                              ? step >= 4
                                ? "bg-[#2c4330]"
                                : "bg-[#ff6002]"
                              : "bg-[#dcd4c6]"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2c4330]">
                      {bean.roastLevel}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a827d]">
                        ORIGIN
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        {bean.origin}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Coffee className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a827d]">
                        PROCESS
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        {bean.process}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Flame className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a827d]">
                        COCOK UNTUK
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        {bean.recommendedFor}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <PackageCheck className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a827d]">
                        KEMASAN
                      </span>
                      <span className="text-[13px] font-semibold text-[#1e3122] leading-snug">
                        One-Way Valve · Roast Bandung
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Direct Inline Variant Configurator (Mobile & Desktop) */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#2c4330] text-[#ebe0be] text-[10px] font-bold uppercase tracking-[0.14em]">
                  {bean.category}
                </span>
                {bean.badge && (
                  <span className="px-2.5 py-1 rounded bg-[#fff1e8] text-[#ff6002] text-[10px] font-bold uppercase tracking-[0.14em]">
                    {bean.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-bold uppercase leading-[108%] text-[#1e3122] tracking-tight">
                {bean.name}
              </h1>

              <p className="mt-1.5 text-[15px] font-medium text-[#5b6961]">{bean.subtitle}</p>

              {/* Price Lockup */}
              <div className="mt-5 pb-5 border-b border-[#ece5d9] flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-[30px] sm:text-[36px] font-bold text-[#ff6002] tabular-nums leading-none">
                  {formatRupiah(totalPrice)}
                </span>
                <span className="text-[13px] font-medium text-[#6d7670]">
                  / {qty > 1 ? `${qty} × ` : ""}
                  {weightLabel(weight)}
                </span>
              </div>

              {/* Tasting Notes */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {bean.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f7f4ee] border border-[#e7dfd1] text-[12px] font-semibold text-[#2c4330]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6002]" aria-hidden="true" />
                    {note}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-[14.5px] lg:text-[15.5px] leading-[165%] text-[#3d4741]">
                {bean.description}
              </p>

              {/* STEP 1: Berat Kemasan */}
              <div className="mt-7">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#5b6961] mb-2.5">
                  1. PILIH BERAT KEMASAN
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
                          "relative rounded-lg p-3 sm:p-3.5 border text-left transition-all cursor-pointer overflow-hidden",
                          selected
                            ? "border-[#2c4330] bg-[#2c4330] text-white shadow-sm"
                            : "border-[#e2dbd0] bg-white text-[#1e3122] hover:border-[#2c4330]/60",
                        ].join(" ")}
                      >
                        {selected && (
                          <span
                            className="absolute inset-x-0 top-0 h-[3px] bg-[#ff6002]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[15px] sm:text-[16px] font-bold uppercase tracking-wide">
                            {weightLabel(w.id)}
                          </span>
                          {isBestValue && (
                            <span
                              className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                selected
                                  ? "bg-[#ff6002] text-white"
                                  : "bg-[#fff1e8] text-[#ff6002]"
                              }`}
                            >
                              HEMAT
                            </span>
                          )}
                        </div>
                        <span
                          className={`block text-[11px] sm:text-[11.5px] mt-1 font-medium tabular-nums ${
                            selected ? "text-[#ebe0be]" : "text-[#6d7670]"
                          }`}
                        >
                          {formatRupiah(optPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2: Level Gilingan */}
              {!bean.isGreenBean && (
                <div className="mt-6">
                  <div className="flex items-baseline justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5b6961]">
                      2. PILIH LEVEL GILINGAN
                    </span>
                    <Link
                      href="/brew-guides"
                      className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#3f6b47] hover:text-[#ff6002] transition-colors"
                    >
                      PANDUAN →
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {GRIND_OPTIONS.map((g) => {
                      const selected = grind === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGrind(g.id)}
                          className={[
                            "rounded-lg px-3 py-2.5 border text-[12.5px] font-bold transition-all cursor-pointer text-center",
                            selected
                              ? "border-[#2c4330] bg-[#2c4330] text-white"
                              : "border-[#e2dbd0] bg-white text-[#232b26] hover:border-[#2c4330]/60",
                          ].join(" ")}
                        >
                          {g.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-2.5 rounded-lg bg-[#f7f4ee] border border-[#eae3d6] px-3.5 py-2.5">
                    <p className="text-[12px] sm:text-[12.5px] text-[#3d4741]">
                      <strong className="text-[#2c4330]">{activeGrindObj.label}:</strong>{" "}
                      {activeGrindObj.recommendedFor}
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 3: Jumlah */}
              <div className="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-[#ece5d9]">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#5b6961]">
                    {bean.isGreenBean ? "2." : "3."} JUMLAH PACK
                  </span>
                  <span className="text-[12px] text-[#7a827d]">
                    Subtotal: <strong className="text-[#1e3122]">{formatRupiah(totalPrice)}</strong>
                  </span>
                </div>

                <div className="inline-flex items-center justify-between rounded-lg border border-[#dcd5c9] h-11 w-[128px] px-1.5 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="w-8 h-8 rounded flex items-center justify-center text-[#1e3122] hover:bg-[#f7f4ee] hover:text-[#ff6002] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-[15px] font-bold text-[#1e3122] tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Tambah jumlah"
                    className="w-8 h-8 rounded flex items-center justify-center text-[#1e3122] hover:bg-[#f7f4ee] hover:text-[#ff6002] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quiet Official Marketplace Strip */}
              <div className="mt-7 pt-5 border-t border-[#ece5d9]">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6d7670] mb-3">
                  ATAU ORDER LANGSUNG DI OFFICIAL STORE
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <TokopediaBadge
                    href={brand.marketplaces.tokopedia}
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

      {/* Related Beans Section */}
      <section className="py-12 lg:py-16 bg-[#f7f4ee] border-t border-[#e5ded0]">
        <div className="wc-container">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-[24px] lg:text-[32px] font-bold uppercase leading-[115%] text-[#1e3122]">
              BIJI KOPI LAINNYA
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.1em] text-[#2c4330] hover:text-[#ff6002] transition-colors"
            >
              <span>SEMUA KATALOG</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-x-6 lg:gap-x-7">
            {relatedBeans.map((rel) => (
              <article key={rel.id} className="group flex flex-col min-w-0">
                <Link
                  href={`/produk/${rel.slug}`}
                  className="text-left flex flex-col flex-1 min-w-0"
                >
                  <div
                    className={`relative w-full aspect-[4/3] overflow-hidden shrink-0 ${ACCENT_BG[rel.accent]}`}
                  >
                    <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </figure>
                  </div>

                  <div className="pt-3 flex flex-col flex-1 justify-between gap-2.5 min-w-0">
                    <div>
                      <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.1em] text-[#6d7670]">
                        {rel.category}
                      </span>
                      <h3 className="mt-0.5 text-[15px] sm:text-[18px] font-bold text-[#1e3122] leading-tight group-hover:text-[#ff6002] transition-colors line-clamp-2">
                        {rel.name}
                      </h3>
                    </div>

                    <span className="text-[14px] sm:text-[16px] font-bold text-[#1e3122]">
                      {formatRupiah(rel.basePrice200g)}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Floating Toast right above Floating Bar when added */}
      {toastMsg && (
        <div className="fixed bottom-[86px] inset-x-0 z-40 px-4 pointer-events-none">
          <div className="max-w-[520px] mx-auto pointer-events-auto animate-float-in rounded-xl bg-[#2c4330] text-white px-4 py-3 shadow-xl border border-white/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-6 h-6 rounded-full bg-[#3f6b47] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span className="text-[12.5px] sm:text-[13px] text-[#f5efe4] truncate">
                {toastMsg}
              </span>
            </div>
            <Link
              href="/keranjang"
              className="text-[12px] font-bold uppercase tracking-wider text-[#ff7f33] hover:text-white shrink-0"
            >
              LIHAT →
            </Link>
          </div>
        </div>
      )}

      {/* FLOATING STICKY BOTTOM ACTION BAR (Direct 1-Tap — Zero Popup / Zero Sheet!) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#e5ded0] shadow-[0_-8px_28px_rgba(10,31,22,0.1)]">
        <div className="max-w-[1584px] mx-auto px-3 sm:px-6 lg:px-12 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Chat WA + (sm+) Cart Icon + (md+) Live Selected Variant & Price */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0 md:min-w-0 md:shrink">
            <a
              href={waAskUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContact(`WhatsApp Product: ${bean.name}`)}
              aria-label="Chat WhatsApp tentang produk ini"
              className="w-11 h-11 rounded-xl border border-[#e5ded0] hover:border-[#3f6b47] text-[#2c4330] hover:text-[#3f6b47] flex flex-col items-center justify-center transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-[9px] font-bold uppercase mt-0.5 leading-none">Chat</span>
            </a>

            {/* Shown on sm+ (mobile already has fixed Cart icon in top navbar to avoid crowding) */}
            <Link
              href="/keranjang"
              aria-label="Buka halaman keranjang"
              className="hidden sm:flex relative w-11 h-11 rounded-xl border border-[#e5ded0] hover:border-[#ff6002] text-[#2c4330] hover:text-[#ff6002] flex-col items-center justify-center transition-colors shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-[9px] font-bold uppercase mt-0.5 leading-none">Tas</span>
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff6002] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </Link>

            <div className="hidden md:flex items-center gap-3 pl-3 border-l border-[#e5ded0] min-w-0">
              <img
                src={bean.image}
                alt={bean.name}
                className="w-11 h-11 rounded-lg object-cover border border-[#e5ded0] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-[#1e3122] truncate">
                  {bean.name}{" "}
                  <span className="text-[#6d7670] font-medium">
                    ({currentVariantLabel} × {qty})
                  </span>
                </p>
                <p className="text-[15px] font-bold text-[#ff6002] tabular-nums leading-tight">
                  {formatRupiah(totalPrice)}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Direct 1-Click Actions (+ Keranjang & Beli Sekarang) */}
          <div className="grid grid-cols-2 sm:flex items-center gap-2 flex-1 md:flex-none justify-end min-w-0">
            <button
              type="button"
              onClick={() => handleAction(false)}
              className="h-11 sm:h-12 px-2 sm:px-5 rounded-xl border-2 border-[#ff6002] bg-[#fff4ee] hover:bg-[#ffe8db] text-[#ff6002] font-bold text-[11.5px] sm:text-[13px] uppercase tracking-[0.03em] sm:tracking-[0.06em] inline-flex items-center justify-center gap-1 sm:gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={2.6} />
              <span>Keranjang</span>
            </button>

            <button
              type="button"
              onClick={() => handleAction(true)}
              className="h-11 sm:h-12 px-2 sm:px-6 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[11.5px] sm:text-[13px] uppercase tracking-[0.03em] sm:tracking-[0.06em] inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>Beli Sekarang</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
