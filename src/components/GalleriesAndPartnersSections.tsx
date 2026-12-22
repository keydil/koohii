"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { PHOTO_GALLERIES, PhotoGallery } from "@/data/siteContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { SkewedButton } from "./SkewedButton";
import {
  CikajangLogo,
  GunungManikLogo,
  ManglayangLogo,
  PapandayanLogo,
  SumedangLogo,
} from "./OriginLogos";
import { GoFoodBadge, ShopeeBadge, TokopediaBadge } from "./MarketplaceLogos";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";

export function PhotoGalleriesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedGallery, setSelectedGallery] = useState<PhotoGallery | null>(null);

  const scrollByCards = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 500, behavior: "smooth" });
  };

  return (
    <section id="photo-galleries" className="py-10 lg:py-14 bg-white">
      {/* Header inside container */}
      <div className="wc-container mb-8 lg:mb-10">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-5 lg:gap-8">
            <h2 className="text-[28px] lg:text-[36px] font-semibold uppercase leading-[115%] text-[#0a1f16]">
              PHOTO GALLERIES
            </h2>
            <SkewedButton href="/photos/index">ALL GALLERIES</SkewedButton>
          </div>
        </ScrollReveal>
      </div>

      {/* Edge-to-edge full-bleed horizontal carousel */}
      <div className="relative w-full">
        <button
          type="button"
          onClick={() => scrollByCards(-1)}
          aria-label="Previous galleries"
          className="hidden lg:flex items-center justify-center absolute left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 shadow-lg transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCards(1)}
          aria-label="Next galleries"
          className="hidden lg:flex items-center justify-center absolute right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#0e291e] opacity-85 hover:opacity-100 shadow-lg transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 md:px-6"
        >
          {PHOTO_GALLERIES.map((gal, idx) => (
            <motion.button
              key={gal.id}
              type="button"
              onClick={() => setSelectedGallery(gal)}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.08, 0.32),
                ease: EDITORIAL_EASE,
              }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="group relative shrink-0 snap-start w-[300px] sm:w-[380px] lg:w-[460px] 2xl:w-[560px] aspect-[3/4] 2xl:aspect-[5/6] rounded-lg overflow-hidden bg-[#0e291e] cursor-pointer"
            >
              <img
                src={gal.image}
                alt={gal.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8 flex flex-col items-center text-center gap-2">
                <h3 className="text-white text-[17px] lg:text-[20px] font-bold leading-[130%] max-w-[90%]">
                  {gal.title}
                </h3>
                <span className="text-[#e8dec8] text-[14px] lg:text-[15px] font-medium">
                  {gal.photoCount}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedGallery && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedGallery(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0e291e] rounded-lg overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedGallery.image}
              alt={selectedGallery.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 flex items-center justify-between text-white">
              <div>
                <h3 className="font-bold text-lg">{selectedGallery.title}</h3>
                <p className="text-sm text-[#e8dec8]">{selectedGallery.photoCount}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                aria-label="Close gallery preview"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff6002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function PartnersSection() {
  const brand = getBrandIdentity();

  return (
    <section id="partners" className="py-12 lg:py-16 bg-white">
      <div className="wc-container">
        <ScrollReveal>
          <h2 className="text-center text-[20px] lg:text-[24px] font-semibold uppercase tracking-[0.04em] text-[#0a1f16] mb-8 lg:mb-10">
            WEST JAVA ORIGINS &amp; OFFICIAL CHANNELS
          </h2>

          {/* Mobile & Tablet: Clean Symmetrical 2-Column Grid (8 logos = 4x2) */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:gap-x-6 sm:gap-y-5 max-w-[560px] mx-auto lg:hidden">
            <ManglayangLogo />
            <PapandayanLogo />
            <CikajangLogo />
            <GunungManikLogo />
            <SumedangLogo />
            <TokopediaBadge
              href={brand.marketplaces.tokopedia}
              variant="bare"
              subtitle="Coffee Mart"
            />
            <ShopeeBadge
              href={brand.marketplaces.shopee}
              variant="bare"
              subtitle="Roasted Beans"
            />
            <GoFoodBadge
              href={brand.marketplaces.gofood}
              variant="bare"
              subtitle="Bar BKR 155"
            />
          </div>

          {/* Desktop (lg+): Classic Reference 5 + 3 Centered Strip */}
          <div className="hidden lg:block">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 max-w-[1260px] mx-auto">
              <ManglayangLogo />
              <PapandayanLogo />
              <CikajangLogo />
              <GunungManikLogo />
              <SumedangLogo />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 max-w-[900px] mx-auto">
              <TokopediaBadge
                href={brand.marketplaces.tokopedia}
                variant="bare"
                subtitle="Javanica Coffee Mart"
              />
              <ShopeeBadge
                href={brand.marketplaces.shopee}
                variant="bare"
                subtitle="Roasted Coffee Beans"
              />
              <GoFoodBadge
                href={brand.marketplaces.gofood}
                variant="bare"
                subtitle="Bar Jl. BKR 155"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
