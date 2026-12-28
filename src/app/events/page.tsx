"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Download, GraduationCap, Mountain, Users } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ScrollReveal } from "@/components/ScrollReveal";
import { COFFEE_ORIGIN_EVENTS, POST_HARVEST_LEVELS } from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { useLanguage } from "@/components/LanguageContext";

export default function EventsListingPage() {
  const { pick } = useLanguage();
  const originStartPrice = Math.min(...COFFEE_ORIGIN_EVENTS.map((e) => e.openPricePerPerson));
  const harvestStartPrice = Math.min(...POST_HARVEST_LEVELS.map((l) => l.pricePerPerson));

  return (
    <div className="bg-[#f9f7f2]">
      <SubpageBanner title={pick("EVENTS", "EVENTS")} theme="silver" />

      <section className="py-10 sm:py-14 lg:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Program 1 Card: Coffee Origin Experience */}
            <ScrollReveal>
              <Link
                href="/events/coffee-origin-experience"
                className="group flex flex-col h-full rounded-2xl bg-white border border-[#e3dcd0] hover:border-[#2c4330]/50 hover:shadow-[0_14px_34px_rgba(30,49,34,0.09)] hover:-translate-y-0.5 transition-all overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2c4330]">
                  <img
                    src="/images/news-3.jpg"
                    alt="Coffee Origin Experience Javanica"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#2c4330]/90 text-[#ebe0be] text-[11px] font-bold uppercase tracking-[0.06em]">
                      OPEN (10 Person)
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#ff6002] text-white text-[11px] font-bold uppercase tracking-[0.06em]">
                      PRIVATE (Max 3 Person)
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                      <Mountain className="w-4 h-4" />
                      <span>WEST JAVA ORIGIN TRIP</span>
                    </span>
                    <h2 className="mt-1.5 text-[24px] sm:text-[28px] font-bold text-[#1e3122] group-hover:text-[#ff6002] transition-colors leading-tight">
                      Coffee Origin Experience
                    </h2>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#55635a]">
                      {pick(
                        "Kunjungan langsung ke kebun kopi dataran tinggi Jawa Barat bersama tim Javanica. Tersedia opsi OPEN (jadwal Javanica) dan PRIVATE (pilih tanggal sendiri), lengkap dengan proposal PDF.",
                        "Explore West Java highland coffee farms with the Javanica team. Available in OPEN (scheduled by Javanica) and PRIVATE (choose your own date), complete with downloadable PDF proposal."
                      )}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {COFFEE_ORIGIN_EVENTS.map((ev) => (
                        <span
                          key={ev.id}
                          className="px-2.5 py-1 rounded-full bg-[#f5f1e8] text-[11.5px] font-semibold text-[#2c4330]"
                        >
                          {ev.name.replace("Coffee Origin Experience — ", "")}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#efe9dc] flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] text-[#75817a]">
                        {pick("Mulai dari", "Starting from")}
                      </span>
                      <span className="text-[20px] font-bold text-[#1e3122] tabular-nums">
                        {formatRupiah(originStartPrice)}
                        <span className="text-[12.5px] font-normal text-[#6d7871]"> /org</span>
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2c4330] group-hover:bg-[#ff6002] text-white text-[13px] font-bold uppercase tracking-[0.05em] transition-colors">
                      <span>{pick("Pilih & Apply", "View & Apply")}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            {/* Program 2 Card: Post Harvest Processing (Open) */}
            <ScrollReveal delay={100}>
              <Link
                href="/events/post-harvest-processing"
                className="group flex flex-col h-full rounded-2xl bg-white border border-[#e3dcd0] hover:border-[#2c4330]/50 hover:shadow-[0_14px_34px_rgba(30,49,34,0.09)] hover:-translate-y-0.5 transition-all overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2c4330]">
                  <img
                    src="/images/video-4.jpg"
                    alt="Post Harvest Processing Class Javanica"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#2c4330]/90 text-[#ebe0be] text-[11px] font-bold uppercase tracking-[0.06em]">
                      OPEN CLASS
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#ff6002] text-white text-[11px] font-bold uppercase tracking-[0.06em]">
                      BASIC &amp; INTERMEDIATE
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                      <GraduationCap className="w-4 h-4" />
                      <span>COFFEE PROCESSING CLASS</span>
                    </span>
                    <h2 className="mt-1.5 text-[24px] sm:text-[28px] font-bold text-[#1e3122] group-hover:text-[#ff6002] transition-colors leading-tight">
                      Post Harvest Processing (Open)
                    </h2>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#55635a]">
                      {pick(
                        "Kelas praktik pascapanen kopi terbuka untuk umum dengan pilihan level Basic dan Intermediate. Jadwal batch ditentukan resmi oleh Javanica Bandung.",
                        "Hands-on open coffee post-harvest processing classes available in Basic and Intermediate levels. Batch dates are officially scheduled by Javanica Bandung."
                      )}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-[12px] text-[#55635a]">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f5f1e8] font-semibold text-[#2c4330]">
                        <Calendar className="w-3.5 h-3.5 text-[#3f6b47]" />
                        {pick("Jadwal resmi Javanica", "Scheduled by Javanica")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f5f1e8] font-semibold text-[#2c4330]">
                        <Users className="w-3.5 h-3.5 text-[#3f6b47]" />
                        {pick("Kuota 10 orang / batch", "10 seats / batch")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f5f1e8] font-semibold text-[#2c4330]">
                        <Download className="w-3.5 h-3.5 text-[#3f6b47]" />
                        Proposal PDF
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#efe9dc] flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] text-[#75817a]">
                        {pick("Mulai dari", "Starting from")}
                      </span>
                      <span className="text-[20px] font-bold text-[#1e3122] tabular-nums">
                        {formatRupiah(harvestStartPrice)}
                        <span className="text-[12.5px] font-normal text-[#6d7871]"> /org</span>
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2c4330] group-hover:bg-[#ff6002] text-white text-[13px] font-bold uppercase tracking-[0.05em] transition-colors">
                      <span>{pick("Pilih Level & Apply", "Choose Level & Apply")}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
