"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, GraduationCap, Mountain, Users } from "lucide-react";
import { SkewedButton } from "./SkewedButton";
import { ScrollReveal } from "./ScrollReveal";
import { COFFEE_ORIGIN_EVENTS, POST_HARVEST_LEVELS } from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { useLanguage } from "./LanguageContext";

export function EventsShowcaseSection() {
  const { pick } = useLanguage();
  const originStartPrice = Math.min(...COFFEE_ORIGIN_EVENTS.map((e) => e.openPricePerPerson));
  const harvestStartPrice = Math.min(...POST_HARVEST_LEVELS.map((l) => l.pricePerPerson));

  return (
    <section id="events" className="py-14 lg:py-20 bg-[#f9f7f2] border-y border-[#ebe4d7]">
      <div className="wc-container">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-9 lg:mb-11">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#3f6b47]">
                {pick("ORIGIN TRIP & KELAS KOPI BANDUNG", "ORIGIN TRIPS & COFFEE CLASSES")}
              </span>
              <h2 className="mt-1.5 text-[30px] lg:text-[44px] font-bold uppercase leading-[112%] text-[#1e3122]">
                {pick("EVENTS & EXPERIENCES", "EVENTS & EXPERIENCES")}
              </h2>
            </div>

            <SkewedButton href="/events">
              {pick("LIHAT SEMUA EVENT", "VIEW ALL EVENTS")}
            </SkewedButton>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          {/* Card 1: Coffee Origin Experience */}
          <ScrollReveal>
            <Link
              href="/events/coffee-origin-experience"
              className="group flex flex-col h-full rounded-2xl bg-white border border-[#e3dcd0] hover:border-[#2c4330]/45 hover:shadow-[0_12px_32px_rgba(30,49,34,0.08)] transition-all overflow-hidden"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#2c4330]">
                <img
                  src="/images/events/origin-brew.png"
                  alt="Coffee Origin Experience Javanica"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#2c4330]/90 text-[#ebe0be] text-[11px] font-bold uppercase tracking-[0.06em]">
                    OPEN (10 Person)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#bd4800] text-white text-[11px] font-bold uppercase tracking-[0.06em]">
                    PRIVATE (Max 3 Person)
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                    <Mountain className="w-4 h-4" />
                    <span>WEST JAVA HIGHLANDS</span>
                  </span>
                  <h3 className="mt-1.5 text-[22px] sm:text-[25px] font-bold text-[#1e3122] group-hover:text-[#bd4800] transition-colors">
                    Coffee Origin Experience
                  </h3>
                  <p className="mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-[#55635a]">
                    {pick(
                      "Kunjungan langsung ke kebun kopi Jawa Barat (Manglayang, Papandayan, Sumedang), download proposal, pilih jadwal OPEN dari Javanica atau tanggal sendiri untuk PRIVATE.",
                      "Visit West Java highland coffee farms (Manglayang, Papandayan, Sumedang), download proposal, pick Javanica's OPEN schedule or choose your own PRIVATE date."
                    )}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#efe9dc] flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] text-[#75817a]">
                      {pick("Mulai dari", "Starting from")}
                    </span>
                    <span className="text-[19px] font-bold text-[#1e3122] tabular-nums">
                      {formatRupiah(originStartPrice)}
                      <span className="text-[12px] font-normal text-[#6d7871]"> /org</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#bd4800]">
                    <span>{pick("Pilih & Apply", "Explore & Apply")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Card 2: Post Harvest Processing (Open) */}
          <ScrollReveal delay={100}>
            <Link
              href="/events/post-harvest-processing"
              className="group flex flex-col h-full rounded-2xl bg-white border border-[#e3dcd0] hover:border-[#2c4330]/45 hover:shadow-[0_12px_32px_rgba(30,49,34,0.08)] transition-all overflow-hidden"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#2c4330]">
                <img
                  src="/images/events/post-harvest-sorting.png"
                  alt="Post Harvest Processing Class Javanica"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#2c4330]/90 text-[#ebe0be] text-[11px] font-bold uppercase tracking-[0.06em]">
                    OPEN CLASS · BASIC
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#bd4800] text-white text-[11px] font-bold uppercase tracking-[0.06em]">
                    INTERMEDIATE
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                    <GraduationCap className="w-4 h-4" />
                    <span>OPEN CLASS · JADWAL JAVANICA</span>
                  </span>
                  <h3 className="mt-1.5 text-[22px] sm:text-[25px] font-bold text-[#1e3122] group-hover:text-[#bd4800] transition-colors">
                    Post Harvest Processing (Open)
                  </h3>
                  <p className="mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-[#55635a]">
                    {pick(
                      "Kelas praktik pengolahan pascapanen kopi pilihan level Basic & Intermediate — mulai dari Washed, Honey, Natural hingga kontrol fermentasi & kurva pengeringan.",
                      "Hands-on open coffee processing classes in Basic & Intermediate levels — from Washed, Honey, and Natural fundamentals to fermentation & drying curve mastery."
                    )}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 text-[12px] text-[#55635a]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#3f6b47]" />
                      {pick("Jadwal resmi Javanica", "Scheduled by Javanica")}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#3f6b47]" />
                      {pick("Kuota 10 peserta", "10 seats / batch")}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#efe9dc] flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] text-[#75817a]">
                      {pick("Mulai dari", "Starting from")}
                    </span>
                    <span className="text-[19px] font-bold text-[#1e3122] tabular-nums">
                      {formatRupiah(harvestStartPrice)}
                      <span className="text-[12px] font-normal text-[#6d7871]"> /org</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#bd4800]">
                    <span>{pick("Pilih Level & Apply", "Choose Level & Apply")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
