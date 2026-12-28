"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { SkewedButton } from "@/components/SkewedButton";
import { VIDEOS_ARCHIVE } from "@/data/subpagesData";
import { useLanguage } from "@/components/LanguageContext";

const PER_PAGE = 9;

export default function VideosArchivePage() {
  const { pick } = useLanguage();
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(VIDEOS_ARCHIVE.length / PER_PAGE));
  const start = (page - 1) * PER_PAGE;
  const pageVideos = VIDEOS_ARCHIVE.slice(start, start + PER_PAGE);

  const featured = pageVideos[0];
  const restVideos = pageVideos.slice(1);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white">
      <SubpageBanner title="VIDEOS" theme="silver" />

      <section className="py-10 lg:py-14">
        <div className="wc-container">
          {/* Unified 4-Column Bento Grid matching worldclimbing.com/videos/index */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-6 gap-y-6 lg:gap-y-10 items-start">
            {/* Featured 2x2 Left Video Card */}
            {featured && (
              <article className="lg:col-span-2 lg:row-span-2 group">
                <Link
                  href={`/videos/${featured.slug}`}
                  className="w-full text-left flex flex-col"
                >
                  <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-[#ff6002]">
                    <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                      <img
                        src={featured.image}
                        alt={featured.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </figure>
                    <span className="absolute bottom-3 left-3 lg:bottom-5 lg:left-4 z-10 w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-black/25 border-2 border-white text-white flex items-center justify-center group-hover:bg-[#ff6002] group-hover:border-[#ff6002] transition-colors">
                      <Play className="w-3.5 h-3.5 lg:w-5 lg:h-5 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="mt-3.5 lg:mt-5 flex flex-col gap-2.5 lg:gap-3.5">
                    <h2 className="text-[18px] sm:text-[22px] lg:text-[28px] font-semibold leading-[128%] text-[#171513] group-hover:text-[#ff6002] transition-colors">
                      {featured.title}
                    </h2>
                    <p className="hidden lg:block text-[18px] xl:text-[20px] leading-[145%] text-[#4c524e] font-medium">
                      {featured.summary}
                    </p>
                    <div className="pt-0.5 flex flex-col gap-2.5">
                      <time className="text-[12px] lg:text-[15px] font-bold uppercase tracking-[0.1em] text-[#555e58]">
                        {featured.date}
                      </time>
                      <span className="wc-slant-bar bg-[#ff6002]" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </article>
            )}

            {/* Remaining Landscape 16:9 Video Cards (4 right of featured + 4-col row below) */}
            {restVideos.map((vid) => (
              <article key={vid.id} className="group">
                <Link
                  href={`/videos/${vid.slug}`}
                  className="w-full text-left flex flex-col"
                >
                  <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-[#ff6002]">
                    <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                      <img
                        src={vid.image}
                        alt={vid.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </figure>
                    <span className="absolute bottom-3 left-3 lg:bottom-4 lg:left-3.5 z-10 w-7 h-7 lg:w-10 lg:h-10 rounded-full bg-black/25 border-[1.75px] border-white text-white flex items-center justify-center group-hover:bg-[#ff6002] group-hover:border-[#ff6002] transition-colors">
                      <Play className="w-3 h-3 lg:w-4 lg:h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="mt-3 lg:mt-3.5 flex flex-col gap-2">
                    <h3 className="text-[16px] lg:text-[20px] font-semibold leading-[130%] text-[#171513] group-hover:text-[#ff6002] transition-colors line-clamp-3">
                      {vid.title}
                    </h3>
                    <div className="pt-0.5 flex flex-col gap-2.5">
                      <time className="text-[12px] lg:text-[14px] font-bold uppercase tracking-[0.1em] text-[#555e58]">
                        {vid.date}
                      </time>
                      <span className="wc-slant-bar bg-[#ff6002]" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Exact Reference Left/Right Skewed Previous / Next Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-row w-full items-center justify-between mt-10 mb-2">
              <div>
                {page > 1 && (
                  <SkewedButton onClick={() => goToPage(page - 1)}>
                    {pick("Sebelumnya", "Previous")}
                  </SkewedButton>
                )}
              </div>
              <div>
                {page < totalPages && (
                  <SkewedButton onClick={() => goToPage(page + 1)}>
                    {pick("Selanjutnya", "Next")}
                  </SkewedButton>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
