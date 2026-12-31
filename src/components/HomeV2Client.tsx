"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import {
  BeanProduct,
  formatRupiah,
  ROASTERY_BEANS,
} from "@/data/javanicaContent";
import { useCart } from "@/components/CartContext";
import { useLanguage } from "@/components/LanguageContext";

interface HeroSlide {
  id: string;
  image: string;
  eyebrowId: string;
  eyebrowEn: string;
  titleId: string;
  titleEn: string;
  ctaId: string;
  ctaEn: string;
  href: string;
  align: "bottom-left" | "center-right";
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-roastery",
    image: "/images/hero.jpg",
    eyebrowId: "BANDUNG ROASTERY · JL. BKR NO. 155",
    eyebrowEn: "BANDUNG ROASTERY · JL. BKR NO. 155",
    titleId: "BIJI KOPI JAWA BARAT DISANGRAI SEGAR",
    titleEn: "FRESHLY ROASTED WEST JAVA BEANS",
    ctaId: "BELANJA SEKARANG",
    ctaEn: "SHOP NOW",
    href: "/shop",
    align: "bottom-left",
  },
  {
    id: "slide-events",
    image: "/images/events/origin-highland.png",
    eyebrowId: "WISATA KEBUN DATARAN TINGGI & CUPPING TABLE",
    eyebrowEn: "HIGHLAND FARM IMMERSION & CUPPING TABLE",
    titleId: "COFFEE ORIGIN EXPERIENCE",
    titleEn: "COFFEE ORIGIN EXPERIENCE",
    ctaId: "LIHAT EVENT",
    ctaEn: "VIEW EVENTS",
    href: "/events",
    align: "center-right",
  },
  {
    id: "slide-bar",
    image: "/images/hero-matcha-latte.jpg",
    eyebrowId: "ESPRESSO BAR · POUR-OVER · CEREMONIAL MATCHA",
    eyebrowEn: "ESPRESSO BAR · POUR-OVER · CEREMONIAL MATCHA",
    titleId: "FLAGSHIP ROASTERY & BAR BANDUNG",
    titleEn: "BANDUNG FLAGSHIP ROASTERY & BAR",
    ctaId: "KUNJUNGI BKR 155",
    ctaEn: "VISIT BKR 155",
    href: "/outlets",
    align: "bottom-left",
  },
];

interface SecondarySlide {
  id: string;
  image: string;
  headlineId: string;
  headlineEn: string;
  ctaId: string;
  ctaEn: string;
  href: string;
}

const SECONDARY_SLIDES: SecondarySlide[] = [
  {
    id: "sec-single-origin",
    image: "/images/calendar-bg.jpg",
    headlineId: "SINGLE ORIGIN KOPI JAWA BARAT DISANGRAI DI BANDUNG",
    headlineEn: "SINGLE ORIGIN WEST JAVA COFFEE ROASTED IN BANDUNG",
    ctaId: "BELI SEKARANG",
    ctaEn: "BUY NOW",
    href: "/shop?category=SINGLE+ORIGIN",
  },
  {
    id: "sec-roastery",
    image: "/images/news-1.jpg",
    headlineId: "DISANGRAI SESUAI PESANAN · AMBIL LANGSUNG DI JL. BKR 155",
    headlineEn: "ROASTED TO ORDER · PICK UP AT JL. BKR NO. 155 BANDUNG",
    ctaId: "KUNJUNGI ROASTERY",
    ctaEn: "VISIT ROASTERY",
    href: "/outlets",
  },
];

const SECONDARY_HOVER_IMAGES = [
  "/images/news-1.jpg",
  "/images/news-3.jpg",
  "/images/video-1.jpg",
  "/images/video-3.jpg",
];

export function HomeV2Client() {
  const { pick } = useLanguage();
  const { addItem } = useCart();

  // Hero 1 slideshow state
  const [heroIdx, setHeroIdx] = useState(0);
  // Hero 2 (secondary banner) slideshow state
  const [secIdx, setSecIdx] = useState(0);
  // Quick-add feedback per product id
  const [addedId, setAddedId] = useState<string | null>(null);
  // Featured coffee carousel scroll container ref
  const carouselRef = useRef<HTMLDivElement>(null);
  // Events 5-card collage scroll-into-view fan-out trigger
  const collageRef = useRef<HTMLDivElement>(null);
  const [collageVisible, setCollageVisible] = useState(false);

  useEffect(() => {
    const el = collageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCollageVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setSecIdx((prev) => (prev + 1) % SECONDARY_SLIDES.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.78);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleQuickAdd = (e: React.MouseEvent, bean: BeanProduct) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = bean.isGreenBean ? "500g · Green Bean" : "200g · Whole Bean";
    addItem(
      {
        id: bean.id,
        slug: bean.slug,
        name: bean.name,
        price: bean.basePrice200g,
        image: bean.image,
        variant: defaultVariant,
      },
      1
    );
    setAddedId(bean.id);
    setTimeout(() => {
      setAddedId((cur) => (cur === bean.id ? null : cur));
    }, 1500);
  };

  return (
    <div className="bg-[#F9F7F2] text-[#171513]">
      {/* ===================================================================== */}
      {/* SECTION 1: FULL-BLEED HERO SLIDESHOW (Under Transparent Mode 1 Header) */}
      {/* ===================================================================== */}
      <section className="relative w-full h-[460px] sm:h-[580px] lg:h-[660px] bg-[#1e3122]">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === heroIdx;
          const isRight = slide.align === "center-right";

          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={[
                "absolute inset-0 transition-opacity duration-700 ease-out",
                active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
              ].join(" ")}
            >
              <img
                src={slide.image}
                alt={pick(slide.titleId, slide.titleEn)}
                className="w-full h-full object-cover"
              />
              {/* Bottom & Top Editorial Scrim for Crisp Readability */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.14) 38%, rgba(0,0,0,0.68) 100%)",
                }}
              />

              <div
                className={[
                  "absolute inset-0 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 flex",
                  isRight
                    ? "items-end pb-12 sm:pb-16 lg:items-center lg:pb-0 lg:justify-end"
                    : "items-end pb-12 sm:pb-16 lg:pb-20 justify-start",
                ].join(" ")}
              >
                <div
                  className={[
                    "max-w-[580px] text-white",
                    isRight ? "lg:text-right lg:items-end" : "text-left",
                  ].join(" ")}
                >
                  <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] text-white/90">
                    {pick(slide.eyebrowId, slide.eyebrowEn)}
                  </p>
                  {idx === 0 ? (
                    <h1 className="mt-2.5 text-[28px] sm:text-[40px] lg:text-[48px] font-extrabold uppercase tracking-[0.02em] leading-[1.1] text-white">
                      {pick(slide.titleId, slide.titleEn)}
                    </h1>
                  ) : (
                    <h2 className="mt-2.5 text-[28px] sm:text-[40px] lg:text-[48px] font-extrabold uppercase tracking-[0.02em] leading-[1.1] text-white">
                      {pick(slide.titleId, slide.titleEn)}
                    </h2>
                  )}
                  <div className="mt-6">
                    <Link
                      href={slide.href}
                      className="btn-slide-arrow btn-slide-arrow--inverse border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#171513] text-[12px] font-bold uppercase tracking-[0.16em]"
                    >
                      <span>{pick(slide.ctaId, slide.ctaEn)}</span>
                      <ArrowRight
                        className="btn-slide-arrow__icon w-[18px] h-[18px]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slide Indicator Dots (Bottom Left on Desktop) */}
        <div className="hidden sm:flex items-center gap-2 absolute bottom-6 left-8 lg:left-14 z-20">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setHeroIdx(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={[
                "h-1.5 rounded-full transition-all cursor-pointer",
                idx === heroIdx ? "w-7 bg-white" : "w-2 bg-white/45 hover:bg-white/75",
              ].join(" ")}
            />
          ))}
        </div>

        {/* Signature Colombia Coffee Circular White < > Arrows Straddling Bottom Seam */}
        <div className="absolute -bottom-5 right-5 sm:right-8 lg:right-14 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label={pick("Slide sebelumnya", "Previous slide")}
            className="w-10 h-10 rounded-full bg-white text-[#171513] hover:bg-[#2c4330] hover:text-white border border-[#e6e2da] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label={pick("Slide berikutnya", "Next slide")}
            className="w-10 h-10 rounded-full bg-white text-[#171513] hover:bg-[#2c4330] hover:text-white border border-[#e6e2da] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: MOST POPULAR COFFEES (4-Col Desktop / 2-Col Mobile Slider) */}
      {/* ===================================================================== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 sm:pt-20 pb-14 sm:pb-16">
        <div className="text-center">
          <span className="block text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#5c6961]">
            {pick("PALING POPULER", "MOST POPULAR")}
          </span>
          <h2 className="mt-1.5 inline-block text-[26px] sm:text-[32px] font-extrabold uppercase tracking-[0.04em] text-[#171513] border-b-2 border-[#171513] pb-1">
            {pick("KOPI KAMI", "COFFEES")}
          </h2>
        </div>

        {/* Horizontal Carousel */}
        <div className="relative mt-9 sm:mt-11">
          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2"
          >
            {ROASTERY_BEANS.map((bean, idx) => {
              const secondaryImg =
                SECONDARY_HOVER_IMAGES[idx % SECONDARY_HOVER_IMAGES.length];
              const isAdded = addedId === bean.id;

              return (
                <div
                  key={bean.id}
                  className="snap-start shrink-0 w-[calc(50%-8px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] group"
                >
                  <Link href={`/produk/${bean.slug}`} className="block">
                    <div className="relative w-full aspect-square bg-[#f6f3ee] overflow-hidden">
                      <img
                        src={bean.image}
                        alt={bean.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {/* Desktop Hover Secondary Lifestyle Cross-fade */}
                      <img
                        src={secondaryImg}
                        alt=""
                        aria-hidden="true"
                        className="hidden lg:block absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />

                      {/* Desktop Hover Circular Quick Add Badge */}
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, bean)}
                        aria-label={pick(`Tambah ${bean.name} ke keranjang`, `Quick add ${bean.name}`)}
                        className={[
                          "hidden lg:inline-flex items-center justify-center gap-1 absolute top-3 right-3 px-3 h-9 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] shadow-md transition-all duration-200 cursor-pointer",
                          isAdded
                            ? "opacity-100 bg-[#2c4330] text-white"
                            : "opacity-0 group-hover:opacity-100 bg-[#171513] hover:bg-[#bd4800] text-white",
                        ].join(" ")}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{pick("Masuk", "Added")}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>{pick("Keranjang", "Quick add")}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="pt-3.5">
                      <h3 className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#171513] group-hover:text-[#bd4800] transition-colors leading-snug">
                        {bean.name}
                      </h3>
                      <p className="mt-0.5 text-[13px] sm:text-[13.5px] text-[#647169] tabular-nums">
                        {pick("mulai", "from")} {formatRupiah(bean.basePrice200g)}
                      </p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Floating Dark Carousel Arrows */}
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label={pick("Geser produk ke kiri", "Scroll coffees left")}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#171513]/90 hover:bg-[#bd4800] text-white shadow-md absolute -left-3 lg:-left-4 top-[38%] -translate-y-1/2 z-10 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label={pick("Geser produk ke kanan", "Scroll coffees right")}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#171513]/90 hover:bg-[#bd4800] text-white shadow-md absolute -right-2 sm:-right-3 lg:-right-4 top-[36%] sm:top-[38%] -translate-y-1/2 z-10 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Centered Rimba Green -> Orange Hover VIEW ALL CTA with Slide-In Arrow */}
        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/shop"
            className="btn-slide-arrow bg-[#345039] hover:bg-[#bd4800] text-white text-[12px] font-bold uppercase tracking-[0.16em]"
          >
            <span>{pick("LIHAT SEMUA", "VIEW ALL")}</span>
            <ArrowRight
              className="btn-slide-arrow__icon w-[18px] h-[18px]"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: COFFEE EVENTS COLLAGE CALLOUT ("VIEW EVENTS" — Exact Match) */}
      {/* ===================================================================== */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-24 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: 5-Card Fan-Out Collage (Non-clickable decorative showcase — exact match to reference!) */}
          <div ref={collageRef} className="lg:col-span-6 flex justify-center">
            <div
              className={`events-callout-images select-none ${collageVisible ? "is-visible" : ""}`}
            >
              <div className="events-callout-centered">
                {/* Card 1: Center-Front Hero Card (z-2, anchors the stack) */}
                <div className="events-callout-card events-callout-card--1 aspect-square">
                  <img
                    src="/images/events/origin-highland.png"
                    alt="Coffee Origin Experience"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[54%] bg-[#2c4330]/90 px-2.5 sm:px-5 py-2 sm:py-4 flex flex-col justify-between text-center text-white">
                    <span className="font-editorial text-[11px] sm:text-[19px] uppercase tracking-[0.06em] leading-[1.2] mt-0.5">
                      COFFEE ORIGIN EXPERIENCE
                    </span>
                    <span className="border-t border-white/35 pt-1 sm:pt-2 text-[7.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[#ebe0be]">
                      OPEN &amp; PRIVATE
                    </span>
                  </div>
                </div>

                {/* Card 2: Top-Left (fans out to -128px, -40px on desktop / -64px, -30px on mobile) */}
                <div className="events-callout-card events-callout-card--2 aspect-square">
                  <img
                    src="/images/events/origin-brew.png"
                    alt="Origin Open Trip"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[58%] bg-[#2c4330]/88 px-1.5 sm:px-2.5 py-1.5 sm:py-2 flex flex-col justify-between text-center text-white">
                    <span className="font-editorial text-[8px] sm:text-[13px] uppercase tracking-[0.06em] leading-tight mt-0.5">
                      ORIGIN OPEN TRIP
                    </span>
                    <span className="border-t border-white/35 pt-0.5 sm:pt-1 text-[6.5px] sm:text-[10px] uppercase tracking-[0.12em] text-[#ebe0be]">
                      MANGLAYANG
                    </span>
                  </div>
                </div>

                {/* Card 3: Bottom-Right (fans out to +120px, +13% on desktop / +64px, +13% on mobile) */}
                <div className="events-callout-card events-callout-card--3 aspect-square">
                  <img
                    src="/images/news-3.jpg"
                    alt="Private Charter"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[56%] bg-[#7a2f00]/88 px-1.5 sm:px-2 py-1 sm:py-1.5 flex flex-col justify-between text-center text-white">
                    <span className="font-editorial text-[7.5px] sm:text-[12px] uppercase tracking-[0.06em] leading-tight mt-0.5">
                      PRIVATE CHARTER
                    </span>
                    <span className="border-t border-white/35 pt-0.5 sm:pt-1 text-[6px] sm:text-[9.5px] uppercase tracking-[0.12em] text-white/90">
                      MAX 3 GUESTS
                    </span>
                  </div>
                </div>

                {/* Card 4: Bottom-Left (fans out to -100px, +80px on desktop / -50px, +40px on mobile) */}
                <div className="events-callout-card events-callout-card--4 aspect-square">
                  <img
                    src="/images/events/post-harvest-sorting.png"
                    alt="Post Harvest Basic Class"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[56%] bg-[#7a2f00]/86 px-1.5 sm:px-2.5 py-1.5 sm:py-2 flex flex-col justify-between text-center text-white">
                    <span className="font-editorial text-[8px] sm:text-[13px] uppercase tracking-[0.06em] leading-tight mt-0.5">
                      POST HARVEST CLASS
                    </span>
                    <span className="border-t border-white/35 pt-0.5 sm:pt-1 text-[6.5px] sm:text-[10px] uppercase tracking-[0.12em] text-white/90">
                      BASIC LEVEL
                    </span>
                  </div>
                </div>

                {/* Card 5: Top-Right Small Card (fans out to +84px, +36px on desktop / +40px, +10px on mobile) */}
                <div className="events-callout-card events-callout-card--5 aspect-square">
                  <img
                    src="/images/events/post-harvest-lab.png"
                    alt="Fermentation Lab"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[62%] bg-[#2c4330]/88 px-1 sm:px-1.5 py-1 sm:py-1.5 flex flex-col justify-between text-center text-white">
                    <span className="font-editorial text-[6.5px] sm:text-[10px] uppercase tracking-[0.05em] leading-tight">
                      LAB CLASS
                    </span>
                    <span className="border-t border-white/30 pt-0.5 text-[5.5px] sm:text-[8.5px] uppercase tracking-[0.1em] text-[#ebe0be]">
                      BKR 155
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Heading + Description + VIEW EVENTS CTA */}
          <div className="lg:col-span-6 flex flex-col items-start max-w-[460px] mx-auto lg:mx-0">
            <h2 className="text-[28px] sm:text-[36px] font-extrabold uppercase tracking-[0.02em] leading-[1.12] text-[#171513]">
              {pick("COFFEE", "COFFEE")}
              <br />
              {pick("EVENTS & CLASSES", "EVENTS")}
            </h2>
            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#454a47]">
              {pick(
                "Selain biji kopi Jawa Barat yang disangrai segar setiap minggu, ikuti tim sourcing dan roaster kami menyusuri kebun dataran tinggi hingga belajar langsung pengolahan pascapanen di Bandung.",
                "As well as freshly roasted West Java specialty beans, join our sourcing and roasting team on full-day highland origin trips or hands-on post-harvest processing workshops in Bandung."
              )}
            </p>
            <Link
              href="/events"
              className="btn-slide-arrow mt-6 sm:mt-7 bg-[#345039] hover:bg-[#bd4800] text-white text-[12px] font-bold uppercase tracking-[0.16em]"
            >
              <span>{pick("LIHAT EVENT", "VIEW EVENTS")}</span>
              <ArrowRight
                className="btn-slide-arrow__icon w-[18px] h-[18px]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: ARTISAN COFFEE ROAST (Centered Narrow Brand Story)         */}
      {/* ===================================================================== */}
      <section className="max-w-[740px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 text-center border-t border-[#E5DFD3]">
        <h2 className="text-[24px] sm:text-[30px] font-extrabold uppercase tracking-[0.04em] text-[#171513]">
          {pick("ROASTERY KOPI ARTISAN BANDUNG", "ARTISAN COFFEE ROAST")}
        </h2>
        <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16.5px] leading-[1.8] text-[#454a47]">
          {pick(
            "Javanica Coffee & Roastery menyangrai biji kopi pilihan dari kebun mitra Jawa Barat — mulai dari Gunung Manglayang, Papandayan, Cikajang Garut, hingga Sumedang. Setiap batch disangrai segar di Jl. BKR No. 155, Bandung agar karakter rasa manis, bersih, dan aromatiknya selalu terjaga sampai ke cangkirmu.",
            "Javanica Coffee & Roastery roasts small-batch specialty lots sourced directly from partner West Java highland farms — from Gunung Manglayang and Papandayan to Cikajang Garut and Sumedang. Roasted fresh at Jl. BKR No. 155, Bandung for clean sweetness in every cup."
          )}
        </p>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5: SECONDARY FULL-BLEED SLIDESHOW                             */}
      {/* ===================================================================== */}
      <section className="relative w-full h-[300px] sm:h-[460px] lg:h-[600px] bg-[#1e3122]">
        {SECONDARY_SLIDES.map((slide, idx) => {
          const active = idx === secIdx;
          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={[
                "absolute inset-0 transition-opacity duration-700 ease-out",
                active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
              ].join(" ")}
            >
              <img
                src={slide.image}
                alt={pick(slide.headlineId, slide.headlineEn)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/48" />
              <div className="absolute inset-0 max-w-[920px] mx-auto px-6 flex flex-col items-center justify-center text-center text-white">
                <p className="text-[14px] sm:text-[18px] lg:text-[22px] font-bold uppercase tracking-[0.16em] leading-[1.45] text-white">
                  {pick(slide.headlineId, slide.headlineEn)}
                </p>
                <Link
                  href={slide.href}
                  className="btn-slide-arrow btn-slide-arrow--inverse mt-6 border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#171513] text-[12px] font-bold uppercase tracking-[0.16em]"
                >
                  <span>{pick(slide.ctaId, slide.ctaEn)}</span>
                  <ArrowRight
                    className="btn-slide-arrow__icon w-[18px] h-[18px]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          );
        })}

        {/* Circular White < > Arrows Straddling Bottom Edge */}
        <div className="absolute -bottom-5 right-5 sm:right-8 lg:right-14 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setSecIdx((prev) => (prev - 1 + SECONDARY_SLIDES.length) % SECONDARY_SLIDES.length)
            }
            aria-label={pick("Banner sebelumnya", "Previous banner")}
            className="w-10 h-10 rounded-full bg-white text-[#171513] hover:bg-[#2c4330] hover:text-white border border-[#e6e2da] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={() => setSecIdx((prev) => (prev + 1) % SECONDARY_SLIDES.length)}
            aria-label={pick("Banner berikutnya", "Next banner")}
            className="w-10 h-10 rounded-full bg-white text-[#171513] hover:bg-[#2c4330] hover:text-white border border-[#e6e2da] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: EXPERIENCE JAVANICA 3-CARD EDITORIAL GRID                  */}
      {/* ===================================================================== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 sm:pt-20 pb-16 sm:pb-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[24px] sm:text-[30px] font-extrabold uppercase tracking-[0.04em] text-[#171513]">
            {pick("JELAJAHI JAVANICA COFFEE ROASTERY", "EXPERIENCE JAVANICA COFFEE ROASTERY")}
          </h2>
          <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#5c6961]">
            {pick(
              "Dari lereng kebun kopi Jawa Barat hingga meja seduh di Jl. BKR No. 155, Bandung.",
              "From West Java highland coffee terraces to our roastery bar at Jl. BKR No. 155, Bandung."
            )}
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 text-center">
          {/* Card 1 */}
          <div className="flex flex-col items-center">
            <Link
              href="/events/coffee-origin-experience"
              className="group block w-full aspect-square overflow-hidden bg-[#f6f3ee]"
            >
              <img
                src="/images/events/origin-highland.png"
                alt="Coffee Origin Experience"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </Link>
            <h3 className="mt-6 text-[18px] sm:text-[20px] font-extrabold uppercase tracking-[0.03em] text-[#171513]">
              {pick("COFFEE ORIGIN TRIPS", "COFFEE ORIGIN TRIPS")}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#55635a] max-w-[340px]">
              {pick(
                "Kunjungi langsung kebun mitra di Manglayang, Papandayan, dan Sumedang bersama tim sourcing Javanica — tersedia Open Trip & Private Charter.",
                "Walk our partner farms across Manglayang, Papandayan, and Sumedang with Javanica's sourcing team — available as Open Trip or Private Charter."
              )}
            </p>
            <Link
              href="/events/coffee-origin-experience"
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 border border-[#d6d0c4] hover:border-[#171513] hover:bg-[#171513] hover:text-white text-[#171513] text-[11px] font-bold uppercase tracking-[0.15em] transition-colors"
            >
              {pick("SELENGKAPNYA", "FIND OUT MORE")}
            </Link>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center">
            <Link
              href="/events/post-harvest-processing"
              className="group block w-full aspect-square overflow-hidden bg-[#f6f3ee]"
            >
              <img
                src="/images/events/post-harvest-lab.png"
                alt="Post Harvest Processing Classes"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </Link>
            <h3 className="mt-6 text-[18px] sm:text-[20px] font-extrabold uppercase tracking-[0.03em] text-[#171513]">
              {pick("KELAS PASCAPANEN", "POST-HARVEST CLASSES")}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#55635a] max-w-[340px]">
              {pick(
                "Pelajari sortasi ceri, fermentasi washed, honey, hingga anaerobic secara praktik langsung di lab fermentasi kami di Bandung.",
                "Master cherry sorting, washed, honey, and anaerobic fermentation hands-on at our Bandung roastery fermentation lab."
              )}
            </p>
            <Link
              href="/events/post-harvest-processing"
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 border border-[#d6d0c4] hover:border-[#171513] hover:bg-[#171513] hover:text-white text-[#171513] text-[11px] font-bold uppercase tracking-[0.15em] transition-colors"
            >
              {pick("LIHAT KELAS", "VIEW CLASSES")}
            </Link>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center">
            <Link
              href="/outlets"
              className="group block w-full aspect-square overflow-hidden bg-[#f6f3ee]"
            >
              <img
                src="/images/news-2.jpg"
                alt="Javanica Flagship Roastery Bandung"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </Link>
            <h3 className="mt-6 text-[18px] sm:text-[20px] font-extrabold uppercase tracking-[0.03em] text-[#171513]">
              {pick("ROASTERY & BAR BKR 155", "BKR 155 ROASTERY & BAR")}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#55635a] max-w-[340px]">
              {pick(
                "Mampir ke Jl. BKR No. 155, Bandung untuk menikmati pour-over, espresso blend andalan, atau ambil langsung biji kopi gilingan segar.",
                "Drop by Jl. BKR No. 155, Bandung for fresh pour-over, signature espresso blends, or free pickup of freshly roasted beans."
              )}
            </p>
            <Link
              href="/outlets"
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 border border-[#d6d0c4] hover:border-[#171513] hover:bg-[#171513] hover:text-white text-[#171513] text-[11px] font-bold uppercase tracking-[0.15em] transition-colors"
            >
              {pick("KUNJUNGI KAMI", "VISIT ROASTERY")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
