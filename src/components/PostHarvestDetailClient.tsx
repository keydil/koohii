"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Download,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  EVENT_BOOKING_STORAGE_KEY,
  EventBookingDraft,
  POST_HARVEST_LEVELS,
} from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { useLanguage } from "@/components/LanguageContext";

export function PostHarvestDetailClient() {
  const router = useRouter();
  const { lang, pick } = useLanguage();

  const [selectedLevelId, setSelectedLevelId] = useState<"basic" | "intermediate">("basic");
  const [harvestScheduleByLevel, setHarvestScheduleByLevel] = useState<Record<string, string>>({
    basic: POST_HARVEST_LEVELS[0].openSchedules[0].id,
    intermediate: POST_HARVEST_LEVELS[1].openSchedules[0].id,
  });
  const [harvestPax, setHarvestPax] = useState(1);

  const activeLevel =
    POST_HARVEST_LEVELS.find((l) => l.id === selectedLevelId) || POST_HARVEST_LEVELS[0];

  const activeHarvestSchedule =
    activeLevel.openSchedules.find((s) => s.id === harvestScheduleByLevel[activeLevel.id]) ||
    activeLevel.openSchedules[0];

  const harvestTotal = activeLevel.pricePerPerson * harvestPax;

  const handleApplyPostHarvest = () => {
    const draft: EventBookingDraft = {
      bookingType: "post-harvest-processing",
      eventId: `post-harvest-${activeLevel.id}`,
      eventTitle: activeLevel.title,
      subLabel: `OPEN Class · Level ${activeLevel.levelLabel} · ${harvestPax} ${pick("orang", "pax")}`,
      mode: "OPEN",
      level: activeLevel.levelLabel as "Basic" | "Intermediate",
      scheduledDate: `${activeHarvestSchedule.dateLabel} (${activeHarvestSchedule.timeLabel}) — Jadwal JAVANICA`,
      participants: harvestPax,
      unitPrice: activeLevel.pricePerPerson,
      totalPrice: harvestTotal,
      pricingNote: `${formatRupiah(activeLevel.pricePerPerson)} × ${harvestPax} ${pick("orang", "pax")}`,
      location: "Javanica Coffee & Roastery, Jl. BKR No. 155, Bandung",
      image: activeLevel.image,
    };

    try {
      window.localStorage.setItem(EVENT_BOOKING_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore storage errors
    }

    router.push("/checkout?type=event");
  };

  return (
    <div className="bg-[#f9f7f2]">
      {/* Clean Top Back Bar */}
      <div className="bg-white border-b border-[#eae3d6]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f5f1e8] hover:bg-[#ece5d7] text-[12.5px] font-semibold text-[#2c4330] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{pick("Semua Events", "All Events")}</span>
          </Link>

          <Link
            href="/events/coffee-origin-experience"
            className="text-[12.5px] font-semibold text-[#5c6961] hover:text-[#ff6002] transition-colors"
          >
            Coffee Origin Experience →
          </Link>
        </div>
      </div>

      <section className="py-8 sm:py-12">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#3f6b47]">
                <GraduationCap className="w-4 h-4" />
                <span>OPEN CLASS · JADWAL JAVANICA</span>
              </span>
              <h1 className="mt-1.5 text-[28px] sm:text-[38px] font-bold uppercase leading-[110%] text-[#1e3122]">
                POST HARVEST PROCESSING{" "}
                <span className="text-[#ff6002]">(OPEN)</span>
              </h1>
            </div>

            <a
              href="/proposals/proposal-post-harvest-processing.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2c4330] bg-white text-[#2c4330] hover:bg-[#2c4330] hover:text-white text-[13px] font-bold transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{pick("Download Proposal (PDF)", "Download Proposal (PDF)")}</span>
            </a>
          </div>

          {/* Step 1: Pilih Level Basic / Intermediate */}
          <div className="mb-6">
            <span className="block text-[12px] font-bold uppercase tracking-[0.1em] text-[#55635a] mb-2.5">
              {pick("1. Pilih Level Kelas", "1. Choose Class Level")}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {POST_HARVEST_LEVELS.map((lvl) => {
                const active = lvl.id === activeLevel.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setSelectedLevelId(lvl.id)}
                    className={[
                      "rounded-2xl p-5 sm:p-6 border text-left transition-all cursor-pointer",
                      active
                        ? "border-[#2c4330] bg-[#2c4330] text-white shadow-md"
                        : "border-[#e3dcd0] bg-white hover:border-[#2c4330]/50 text-[#1e3122]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] ${
                          active ? "bg-[#ff6002] text-white" : "bg-[#2c4330] text-[#ebe0be]"
                        }`}
                      >
                        OPEN · {lvl.levelLabel}
                      </span>
                      <span
                        className={`text-[18px] sm:text-[20px] font-bold tabular-nums ${
                          active ? "text-[#ff7f33]" : "text-[#2c4330]"
                        }`}
                      >
                        {formatRupiah(lvl.pricePerPerson)}
                        <span className="text-[12px] font-normal opacity-80"> /org</span>
                      </span>
                    </div>

                    <h2 className="mt-3 text-[20px] sm:text-[22px] font-bold leading-snug">
                      {lvl.title}
                    </h2>
                    <p
                      className={`mt-1.5 text-[13.5px] leading-relaxed ${
                        active ? "text-[#ebe0be]/90" : "text-[#55635a]"
                      }`}
                    >
                      {lang === "id" ? lvl.summaryId : lvl.summaryEn}
                    </p>
                    <p
                      className={`mt-3 text-[12px] font-semibold ${
                        active ? "text-white/80" : "text-[#3f6b47]"
                      }`}
                    >
                      {lang === "id" ? lvl.durationId : lvl.durationEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curriculum + JAVANICA Open Dates + Apply */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-6 lg:gap-8 items-start">
            <div className="rounded-2xl bg-white border border-[#e5ded0] overflow-hidden shadow-[0_6px_24px_rgba(30,49,34,0.04)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#2c4330]">
                <img
                  src={activeLevel.image}
                  alt={activeLevel.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ff6002] text-white text-[10.5px] font-bold uppercase tracking-[0.08em]">
                    OPEN CLASS · {activeLevel.levelLabel}
                  </span>
                  <h3 className="mt-2 text-[20px] sm:text-[24px] font-bold leading-tight">
                    {activeLevel.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <span className="block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                  {pick("MATERI YANG DIPELAJARI", "CLASS CURRICULUM")}
                </span>
                <ul className="space-y-2.5">
                  {(lang === "id" ? activeLevel.curriculumId : activeLevel.curriculumEn).map(
                    (item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#3d4741]"
                      >
                        <Check className="w-4 h-4 text-[#ff6002] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>

                <div className="pt-4 border-t border-[#efe9dc] flex flex-wrap gap-4 text-[13px] text-[#55635a]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#3f6b47]" />
                    Javanica Roastery, Jl. BKR No. 155, Bandung
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#3f6b47]" />
                    {pick(
                      `Kuota ${activeLevel.quota} peserta / batch`,
                      `Max ${activeLevel.quota} seats / batch`
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6 lg:p-7 shadow-[0_6px_24px_rgba(30,49,34,0.04)] space-y-5">
              <div>
                <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#55635a] mb-2.5">
                  <Calendar className="w-4 h-4 text-[#3f6b47]" />
                  <span>
                    {pick(
                      "2. Jadwal OPEN (Ditentukan oleh JAVANICA)",
                      "2. OPEN Dates (Scheduled by JAVANICA)"
                    )}
                  </span>
                </span>
                <div className="space-y-2">
                  {activeLevel.openSchedules.map((sch) => {
                    const selected = sch.id === activeHarvestSchedule.id;
                    return (
                      <button
                        key={sch.id}
                        type="button"
                        onClick={() =>
                          setHarvestScheduleByLevel((prev) => ({
                            ...prev,
                            [activeLevel.id]: sch.id,
                          }))
                        }
                        className={[
                          "w-full rounded-xl px-4 py-3 border text-left transition-all cursor-pointer flex items-center justify-between gap-3",
                          selected
                            ? "border-[#2c4330] bg-[#2c4330] text-white"
                            : "border-[#e3dcd0] bg-[#faf8f3] hover:border-[#2c4330]/50 text-[#1e3122]",
                        ].join(" ")}
                      >
                        <div>
                          <span className="block text-[14px] font-bold">{sch.dateLabel}</span>
                          <span
                            className={`block text-[12px] ${
                              selected ? "text-[#ebe0be]" : "text-[#6d7871]"
                            }`}
                          >
                            {sch.timeLabel}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                            selected
                              ? "bg-[#ff6002] text-white"
                              : "bg-[#e7efe8] text-[#2c4330]"
                          }`}
                        >
                          {pick(`Sisa ${sch.slotsLeft} slot`, `${sch.slotsLeft} slots left`)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2c4330]">
                  <Users className="w-4 h-4 text-[#3f6b47]" />
                  <span>{pick("Jumlah Peserta", "Participants")}</span>
                </span>
                <select
                  value={harvestPax}
                  onChange={(e) => setHarvestPax(Number(e.target.value))}
                  className="h-10 px-3 rounded-xl border border-[#dcd5c9] bg-white text-[14px] font-bold text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                >
                  {Array.from(
                    { length: Math.min(10, activeHarvestSchedule.slotsLeft) },
                    (_, idx) => idx + 1
                  ).map((n) => (
                    <option key={n} value={n}>
                      {n} {pick("Orang", n > 1 ? "Persons" : "Person")}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-[#efe9dc] space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                      {pick("Total Biaya", "Total Fee")}
                    </span>
                    <span className="text-[12px] text-[#75817a]">
                      {formatRupiah(activeLevel.pricePerPerson)} × {harvestPax}{" "}
                      {pick("orang", "pax")}
                    </span>
                  </div>
                  <span className="text-[24px] font-bold text-[#ff6002] tabular-nums">
                    {formatRupiah(harvestTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleApplyPostHarvest}
                  className="w-full h-12 px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[14px] uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
                >
                  <span>
                    {pick(
                      `Apply Kelas ${activeLevel.levelLabel}`,
                      `Apply ${activeLevel.levelLabel} Class`
                    )}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
