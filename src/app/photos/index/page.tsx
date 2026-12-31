"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SkewedButton } from "@/components/SkewedButton";
import { ArchivePhotoAlbum, PHOTO_ALBUMS_ARCHIVE } from "@/data/subpagesData";
import { getBrandIdentity } from "@/lib/brandConfig";
import { useLanguage } from "@/components/LanguageContext";

function GalleryCard({ album }: { album: ArchivePhotoAlbum }) {
  return (
    <Link
      href={`/photos/${album.slug}`}
      className="group relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#2c4330] text-left shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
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
    </Link>
  );
}

export default function PhotoGalleriesPage() {
  const brand = getBrandIdentity();
  const { pick } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(8);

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
        title={pick("GALERI FOTO", "PHOTO GALLERIES")}
        theme="silver"
      />

      <section className="py-10 lg:py-16">
        <div className="wc-container">
          {/* Mobile & Tablet: Staggered 2-Column Masonry matching reference (56px col-2 offset) */}
          <ScrollReveal>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-5 items-start lg:hidden">
              <div className="flex flex-col gap-2.5 sm:gap-5">
                {mobileCols[0].map((album) => (
                  <GalleryCard key={album.id} album={album} />
                ))}
              </div>
              <div className="flex flex-col gap-2.5 sm:gap-5 mt-14">
                {mobileCols[1].map((album) => (
                  <GalleryCard key={album.id} album={album} />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Desktop: Staggered 4-Column Masonry matching reference (24px gap, 56px even-col offset) */}
          <ScrollReveal>
            <div className="hidden lg:grid lg:grid-cols-4 gap-6 items-start">
              {desktopCols.map((col, colIdx) => (
                <div
                  key={colIdx}
                  className={[
                    "flex flex-col gap-6",
                    colIdx === 1 || colIdx === 3 ? "mt-14" : "",
                  ].join(" ")}
                >
                  {col.map((album) => (
                    <GalleryCard key={album.id} album={album} />
                  ))}
                </div>
              ))}
            </div>
          </ScrollReveal>

          {hasMore && (
            <div className="mt-16 flex justify-center">
              <SkewedButton onClick={() => setVisibleCount(PHOTO_ALBUMS_ARCHIVE.length)}>
                {pick("MUAT LEBIH BANYAK", "LOAD MORE")}
              </SkewedButton>
            </div>
          )}

          <p className="mt-12 max-w-3xl mx-auto text-center italic text-[13.5px] sm:text-[14px] leading-relaxed text-[#5b6961]">
            Dokumentasi keseharian roasting, origin kebun Jawa Barat, dan slow bar{" "}
            <strong>Javanica Coffee &amp; Roastery</strong> di Jl. BKR No. 155, Bandung. Untuk
            kebutuhan liputan atau kolaborasi, hubungi{" "}
            <a
              href={`mailto:${brand.email}`}
              className="text-[#3f6b47] underline hover:text-[#bd4800]"
            >
              {brand.email}
            </a>
            .
          </p>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
