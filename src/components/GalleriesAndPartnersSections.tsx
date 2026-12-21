"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PARTNERS_LIST, PHOTO_GALLERIES, PhotoGallery } from "@/data/siteContent";
import { SkewedButton } from "./SkewedButton";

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
        <div className="flex flex-wrap items-center gap-5 lg:gap-8">
          <h2 className="text-[28px] lg:text-[36px] font-semibold uppercase leading-[115%] text-[#0a1f16]">
            PHOTO GALLERIES
          </h2>
          <SkewedButton href="/photos/index">ALL GALLERIES</SkewedButton>
        </div>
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
          {PHOTO_GALLERIES.map((gal) => (
            <button
              key={gal.id}
              type="button"
              onClick={() => setSelectedGallery(gal)}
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
            </button>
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
  return (
    <section id="partners" className="py-12 lg:py-16 bg-white">
      <div className="wc-container">
        <h2 className="text-center text-[20px] lg:text-[24px] font-semibold uppercase tracking-[0.04em] text-[#0a1f16] mb-8 lg:mb-10">
          KOOHII CRAFT PARTNERS
        </h2>

        {/* Centered Flex-Wrap Strip (5 + 3 at 1440px) */}
        <div className="flex flex-row justify-center flex-wrap gap-4 max-w-[1240px] mx-auto">
          {PARTNERS_LIST.map((partner) => (
            <div
              key={partner.name}
              className="w-[228px] h-[58px] px-4 rounded flex flex-col items-center justify-center border border-[#e8e1d5] bg-[#faf8f4] hover:border-[#2d7a4f] hover:bg-white transition-all select-none group"
            >
              <span className="text-[16px] font-extrabold tracking-[0.14em] text-[#0e291e] group-hover:text-[#ff6002] transition-colors">
                {partner.name}
              </span>
              <span className="text-[9px] font-semibold tracking-[0.22em] text-[#6d7670] uppercase">
                {partner.tagline}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
