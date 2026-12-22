"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArchivePhotoAlbum, PHOTO_ALBUMS_ARCHIVE } from "@/data/subpagesData";
import { getBrandIdentity } from "@/lib/brandConfig";

function GalleryCard({
  album,
  onSelect,
}: {
  album: ArchivePhotoAlbum;
  onSelect: (a: ArchivePhotoAlbum) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(album)}
      className="group relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#2c4330] text-left shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer block"
    >
      <img
        src={album.image}
        alt={album.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/90 via-black/45 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col gap-1.5">
        <h2 className="text-white text-[17px] sm:text-[21px] lg:text-[22px] font-bold leading-[116%] tracking-[-0.01em] line-clamp-3">
          {album.title}
        </h2>
        <time className="text-white/95 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em]">
          {album.date}
        </time>
      </div>
    </button>
  );
}

export default function PhotoGalleriesPage() {
  const brand = getBrandIdentity();
  const [visibleCount, setVisibleCount] = useState(8);
  const [selected, setSelected] = useState<ArchivePhotoAlbum | null>(null);

  const visibleAlbums = PHOTO_ALBUMS_ARCHIVE.slice(0, visibleCount);
  const hasMore = visibleCount < PHOTO_ALBUMS_ARCHIVE.length;

  // True interlocking columns for Mobile/Tablet (2 cols: col 2 staggered downward)
  const mobileCols: ArchivePhotoAlbum[][] = [[], []];
  visibleAlbums.forEach((album, idx) => {
    mobileCols[idx % 2].push(album);
  });

  // True interlocking columns for Desktop (4 cols: cols 2 & 4 staggered downward)
  const desktopCols: ArchivePhotoAlbum[][] = [[], [], [], []];
  visibleAlbums.forEach((album, idx) => {
    desktopCols[idx % 4].push(album);
  });

  return (
    <div className="bg-white">
      <SubpageBanner
        title="PHOTO GALLERIES"
        subtitle="ROASTERY MOMENTS · WEST JAVA ORIGINS · JL. BKR 155 BANDUNG"
        theme="silver"
      />

      <section className="py-10 lg:py-16">
        <div className="wc-container">
          {/* Mobile & Tablet: Staggered 2-Column Masonry matching reference */}
          <ScrollReveal>
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 items-start lg:hidden">
              <div className="flex flex-col gap-3.5 sm:gap-5">
                {mobileCols[0].map((album) => (
                  <GalleryCard key={album.id} album={album} onSelect={setSelected} />
                ))}
              </div>
              <div className="flex flex-col gap-3.5 sm:gap-5 mt-12 sm:mt-16">
                {mobileCols[1].map((album) => (
                  <GalleryCard key={album.id} album={album} onSelect={setSelected} />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Desktop: Staggered 4-Column Masonry matching reference */}
          <ScrollReveal>
            <div className="hidden lg:grid lg:grid-cols-4 gap-6 xl:gap-7 items-start">
              {desktopCols.map((col, colIdx) => (
                <div
                  key={colIdx}
                  className={[
                    "flex flex-col gap-6 xl:gap-7",
                    colIdx === 1 || colIdx === 3 ? "mt-14" : "",
                  ].join(" ")}
                >
                  {col.map((album) => (
                    <GalleryCard key={album.id} album={album} onSelect={setSelected} />
                  ))}
                </div>
              ))}
            </div>
          </ScrollReveal>

          {hasMore && (
            <div className="mt-14 lg:mt-16 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount(PHOTO_ALBUMS_ARCHIVE.length)}
                className="px-8 py-3 rounded border-2 border-[#2c4330] text-[#2c4330] font-bold uppercase text-[14px] sm:text-[15px] tracking-[0.06em] hover:bg-[#ff6002] hover:border-[#ff6002] hover:text-white transition-colors cursor-pointer"
              >
                Load more
              </button>
            </div>
          )}

          <p className="mt-12 max-w-3xl mx-auto text-center italic text-[13.5px] sm:text-[14px] leading-relaxed text-[#5b6961]">
            Dokumentasi keseharian roasting, origin kebun Jawa Barat, dan slow bar{" "}
            <strong>Javanica Coffee &amp; Roastery</strong> di Jl. BKR No. 155, Bandung. Untuk
            kebutuhan liputan atau kolaborasi, hubungi{" "}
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

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#2c4330] rounded-xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#ff7f33]">
                  {selected.date} · {selected.location}
                </p>
                <h3 className="font-bold text-lg mt-0.5">{selected.title}</h3>
                <p className="text-sm text-[#ebe0be]">{selected.photoCount}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff6002] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
