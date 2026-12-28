"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AlbumPhotoItem, ArchivePhotoAlbum } from "@/data/subpagesData";
import { CoffeeBeanBackdrop } from "@/components/CoffeeBeanBackdrop";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { getBrandIdentity } from "@/lib/brandConfig";
import { useLanguage } from "@/components/LanguageContext";

/**
 * 11-photo zero-hole 5-col × 4-row mosaic blueprint matching worldclimbing.com/photos/[slug]:
 * Row 1: [0: 1x1] [1: 2x2    ] [2: 1x1] [3: 1x1]
 * Row 2: [4: 1x1] [1: (2x2)  ] [5: 2x2         ]
 * Row 3: [6: 2x2         ] [7] [5: (2x2)       ]
 * Row 4: [6: (2x2)       ] [8] [9: 1x1] [10:1x1]
 *
 * On mobile (< lg, 2 cols): indices 0, 5, 10 span 2 cols so all 11 items form 7 full rows with 0 gaps.
 */
const DESKTOP_TILE_SPANS: string[] = [
  "col-span-2 aspect-[16/10] lg:aspect-auto lg:col-start-1 lg:col-span-1 lg:row-start-1 lg:row-span-1",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-2",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-4 lg:col-span-1 lg:row-start-1 lg:row-span-1",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-5 lg:col-span-1 lg:row-start-1 lg:row-span-1",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-1 lg:col-span-1 lg:row-start-2 lg:row-span-1",
  "col-span-2 aspect-[16/10] lg:aspect-auto lg:col-start-4 lg:col-span-2 lg:row-start-2 lg:row-span-2",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-1 lg:col-span-2 lg:row-start-3 lg:row-span-2",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-3 lg:col-span-1 lg:row-start-3 lg:row-span-1",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-3 lg:col-span-1 lg:row-start-4 lg:row-span-1",
  "col-span-1 aspect-[4/3] lg:aspect-auto lg:col-start-4 lg:col-span-1 lg:row-start-4 lg:row-span-1",
  "col-span-2 aspect-[16/10] lg:aspect-auto lg:col-start-5 lg:col-span-1 lg:row-start-4 lg:row-span-1",
];

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function PhotoAlbumDetailClient({ album }: { album: ArchivePhotoAlbum }) {
  const brand = getBrandIdentity();
  const { pick } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos: AlbumPhotoItem[] = album.photos;
  const total = photos.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, goPrev, goNext]);

  const blocks = chunkArray(photos, 11);
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <div className="bg-white">
      {/* Reference-style Full-Width Dark Hero Banner (no breadcrumb, no subtitle, no share bar) */}
      <section className="relative w-full min-h-[190px] sm:min-h-[230px] lg:min-h-[280px] flex items-center overflow-hidden bg-[#2c4330]">
        <CoffeeBeanBackdrop variant="section" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(20, 32, 23, 0.88) 0%, rgba(44, 67, 48, 0.65) 55%, rgba(235, 224, 190, 0.22) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="wc-container relative z-10 py-10 lg:py-12">
          <h1 className="text-[24px] sm:text-[34px] lg:text-[44px] font-bold uppercase leading-[112%] tracking-[-0.01em] text-white max-w-5xl">
            {album.title}
          </h1>
        </div>
      </section>

      {/* Full-Bleed Edge-to-Edge 5-Column Mosaic Photo Grid */}
      <section className="w-full mt-5">
        <div className="flex flex-col gap-0.5 w-full">
          {blocks.map((block, blockIdx) => (
            <div
              key={blockIdx}
              className="grid grid-cols-2 lg:grid-cols-5 gap-0.5 w-full lg:auto-rows-[170px] xl:auto-rows-[195px] 2xl:auto-rows-[225px]"
            >
              {block.map((photo, localIdx) => {
                const globalIdx = blockIdx * 11 + localIdx;
                const spanClass =
                  DESKTOP_TILE_SPANS[localIdx] ??
                  "col-span-1 aspect-[4/3] lg:aspect-auto";

                return (
                  <button
                    key={`${photo.src}-${globalIdx}`}
                    type="button"
                    onClick={() => setActiveIndex(globalIdx)}
                    aria-label={photo.caption}
                    className={`relative block w-full h-full overflow-hidden bg-[#2c4330]/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6002] ${spanClass}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading={globalIdx < 6 ? "eager" : "lazy"}
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Reference-style Editorial Usage Note */}
        <div className="wc-container py-12 lg:py-14">
          <p className="max-w-3xl mx-auto text-center italic text-[13.5px] sm:text-[14px] leading-relaxed text-[#5b6961]">
            {pick(
              "Seluruh dokumentasi foto di halaman ini merupakan arsip editorial resmi",
              "All photographs in this gallery are official editorial archives of"
            )}{" "}
            <strong>Javanica Coffee &amp; Roastery</strong> ({album.location}).{" "}
            {pick(
              "Untuk kebutuhan liputan media, kolaborasi, atau izin penggunaan komersial, hubungi",
              "For press inquiries, collaborations, or commercial usage requests, please contact"
            )}{" "}
            <a
              href={`mailto:${brand.email}`}
              className="text-[#3f6b47] underline hover:text-[#ff6002]"
            >
              {brand.email}
            </a>
            .
          </p>
        </div>
      </section>

      <PartnersSection />

      {/* Clean Fancybox-style Individual Photo Lightbox (Close X + Prev/Next Chevrons + Caption) */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-[80] bg-[#0f0f0f]/92 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          {/* Close Button (Top Right) */}
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={pick("Tutup foto", "Close photo")}
            className="fixed top-3 right-3 sm:top-5 sm:right-5 z-20 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.75]" />
          </button>

          {/* Previous Button (Left Edge) */}
          {total > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label={pick("Foto sebelumnya", "Previous photo")}
              className="fixed left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.75]" />
            </button>
          )}

          {/* Next Button (Right Edge) */}
          {total > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label={pick("Foto berikutnya", "Next photo")}
              className="fixed right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.75]" />
            </button>
          )}

          {/* Centered Image + Caption */}
          <div
            className="relative max-w-[90vw] sm:max-w-[82vw] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="max-h-[76vh] max-w-full w-auto object-contain select-none shadow-2xl"
            />
            <p className="text-center text-[13px] sm:text-[14px] leading-relaxed text-white/90 max-w-3xl px-4">
              {activePhoto.caption} © Javanica Coffee &amp; Roastery.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
