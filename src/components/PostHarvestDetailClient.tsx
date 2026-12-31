"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, ChevronDown, Download } from "lucide-react";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  EVENT_BOOKING_STORAGE_KEY,
  EventBookingDraft,
  POST_HARVEST_LEVELS,
  POST_HARVEST_MODULES,
} from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { useLanguage } from "@/components/LanguageContext";

export function PostHarvestDetailClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, pick } = useLanguage();

  const [selectedLevelId, setSelectedLevelId] = useState<"basic" | "intermediate">(
    searchParams.get("level") === "intermediate" ? "intermediate" : "basic"
  );
  const [harvestScheduleByLevel, setHarvestScheduleByLevel] = useState<Record<string, string>>({
    basic: POST_HARVEST_LEVELS[0].openSchedules[0].id,
    intermediate: POST_HARVEST_LEVELS[1].openSchedules[0].id,
  });

  useEffect(() => {
    const lvl = searchParams.get("level");
    if (lvl === "basic" || lvl === "intermediate") {
      setSelectedLevelId(lvl);
    }
  }, [searchParams]);

  const activeLevel =
    POST_HARVEST_LEVELS.find((l) => l.id === selectedLevelId) || POST_HARVEST_LEVELS[0];

  const activeHarvestSchedule =
    activeLevel.openSchedules.find((s) => s.id === harvestScheduleByLevel[activeLevel.id]) ||
    activeLevel.openSchedules[0];

  const handleApplyPostHarvest = () => {
    const draft: EventBookingDraft = {
      bookingType: "post-harvest-processing",
      eventId: `post-harvest-${activeLevel.id}`,
      eventTitle: activeLevel.title,
      subLabel: `OPEN Class · Level ${activeLevel.levelLabel} · 1 ${pick("orang", "seat")}`,
      mode: "OPEN",
      level: activeLevel.levelLabel as "Basic" | "Intermediate",
      scheduledDate: `${activeHarvestSchedule.shortDate} · ${activeHarvestSchedule.timeLabel}`,
      participants: 1,
      maxParticipants: Math.min(10, activeHarvestSchedule.slotsLeft),
      unitPrice: activeLevel.pricePerPerson,
      totalPrice: activeLevel.pricePerPerson,
      pricingNote: `${formatRupiah(activeLevel.pricePerPerson)} × 1 ${pick("orang", "seat")}`,
      location: "Javanica Roastery, Bandung",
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
    <div className="bg-[#f9f7f2] text-[#1e3122]">
      <section className="pt-8 sm:pt-10 pb-14 sm:pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Back Link */}
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#55635a] hover:text-[#1e3122] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{pick("Kembali ke Events", "Back to Events")}</span>
          </Link>

          {/* Editorial Title + Schedule Meta */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                COFFEE PROCESSING CLASS
              </span>
              <h1 className="font-editorial mt-1 text-[34px] sm:text-[46px] font-bold tracking-tight leading-[106%] text-[#1e3122]">
                Post Harvest Processing (Open)
              </h1>
              <span className="mt-3 block h-[3px] w-10 bg-[#bd4800]" aria-hidden="true" />
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] text-[#55635a] max-w-xl leading-relaxed">
                {lang === "id" ? activeLevel.summaryId : activeLevel.summaryEn}
              </p>
            </div>

            <div className="hidden lg:block lg:text-right shrink-0">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#75817a]">
                {pick("JADWAL & LOKASI", "SCHEDULE & VENUE")}
              </span>
              <span className="mt-0.5 block text-[13px] font-mono font-semibold text-[#1e3122]">
                {lang === "id" ? activeLevel.durationId : activeLevel.durationEn}
              </span>
            </div>
          </div>

          {/* Wide Editorial Hero Photograph */}
          <div className="mt-7 relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-xl overflow-hidden bg-[#2c4330] shadow-sm">
            <img
              src={activeLevel.image}
              alt={activeLevel.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 2-Column Content Split: Left Modules & Levels | Right Sticky Seat Card */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN: Workshop Modules, Class Levels, Included (2nd on mobile, 1st on lg+) */}
            <div className="space-y-12 order-2 lg:order-1">
              {/* Workshop Modules */}
              <div>
                <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                  {pick("Modul Praktik", "Workshop Modules")}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#5c6961]">
                  {pick(
                    "Sesi laboratorium praktik dengan kuota maksimal 10 peserta per batch di Javanica Bandung.",
                    "Practical lab sessions capped at 10 participants per batch at Javanica Bandung."
                  )}
                </p>

                <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                  {POST_HARVEST_MODULES.map((mod) => (
                    <div
                      key={mod.time}
                      className="py-4 grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-1.5 sm:gap-5 items-baseline"
                    >
                      <span className="text-[12px] font-mono font-bold text-[#bd4800]">
                        {mod.time}
                      </span>
                      <div>
                        <h3 className="text-[14.5px] font-bold text-[#1e3122]">
                          {lang === "id" ? mod.titleId : mod.titleEn}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] text-[#55635a] leading-relaxed">
                          {lang === "id" ? mod.descId : mod.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Class Levels (Informational list matching Stitch) */}
              <div>
                <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                  {pick("Pilihan Level Kelas", "Class Levels")}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#5c6961]">
                  {pick(
                    "Pilih track yang sesuai dengan kebutuhan roastery, kebun, maupun baristamu.",
                    "Choose the track that fits your roastery, farm, or barista background."
                  )}
                </p>

                <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                  {POST_HARVEST_LEVELS.map((lvl) => (
                    <div key={lvl.id} className="py-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[14.5px] font-bold text-[#1e3122]">
                          {lvl.levelLabel} Level
                        </span>
                        <span className="text-[12.5px] font-mono font-medium text-[#5c6961] shrink-0 tabular-nums">
                          {formatRupiah(lvl.pricePerPerson)}
                          <span className="hidden sm:inline"> / {pick("org", "seat")}</span>
                        </span>
                      </div>
                      <p className="text-[13px] text-[#5c6961] leading-relaxed">
                        {lvl.id === "basic"
                          ? pick(
                              "Dasar proses Washed & Natural · Grading ceri, pulping, & penjemuran",
                              "Washed & Natural fundamentals · Cherry grading, pulping, and sun-drying basics"
                            )
                          : pick(
                              "Honey & Fermentasi Anaerob · Pencatatan pH/Brix & evaluasi cacat rasa",
                              "Honey & Anaerobic fermentation · pH/Brix logging, thermal control, and defect diagnostics"
                            )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included in Your Class */}
              <div>
                <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                  {pick("Sudah Termasuk", "Included in Your Class")}
                </h2>
                <div className="mt-4 pt-4 border-t border-[#e3dcd0] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(lang === "id" ? activeLevel.curriculumId : activeLevel.curriculumEn).map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#3d4741]"
                      >
                        <Check className="w-4 h-4 text-[#2c4330] shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Sticky Seat Reservation Card (1st on mobile right below photo, 2nd on lg+) */}
            <aside className="order-1 lg:order-2 lg:sticky lg:top-[116px] rounded-md bg-white border border-[#dfd9cd] p-5 sm:p-6 space-y-5">
              <div className="border-b border-[#ebe5d9] pb-4">
                <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800] mb-1">
                  {pick("RESERVASI KELAS", "RESERVE SEAT")}
                </span>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#1e3122] tabular-nums leading-none whitespace-nowrap shrink-0">
                    {formatRupiah(activeLevel.pricePerPerson)}
                  </span>
                  <span className="text-[12.5px] sm:text-[13px] text-[#5c6961] text-right">
                    / {pick("peserta", "seat")} ({activeLevel.levelLabel})
                  </span>
                </div>
              </div>

              {/* Level Toggle: Basic | Intermediate */}
              <div>
                <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("LEVEL KELAS", "CLASS LEVEL")}
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {POST_HARVEST_LEVELS.map((lvl) => {
                    const active = lvl.id === activeLevel.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setSelectedLevelId(lvl.id)}
                        className={[
                          "py-2.5 px-3.5 rounded-[6px] border text-[13.5px] font-semibold text-left transition-colors cursor-pointer",
                          active
                            ? "border-[#345039] bg-[#345039] text-white"
                            : "border-[#cfc9bd] bg-white text-[#1e3122] hover:bg-[#f7f4ee]",
                        ].join(" ")}
                      >
                        {lvl.levelLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scheduled Batch (By JAVANICA) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("JADWAL BATCH", "SCHEDULED BATCH")}
                </label>
                <div className="relative">
                  <select
                    value={activeHarvestSchedule.id}
                    onChange={(e) =>
                      setHarvestScheduleByLevel((prev) => ({
                        ...prev,
                        [activeLevel.id]: e.target.value,
                      }))
                    }
                    className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                  >
                    {activeLevel.openSchedules.map((sch) => (
                      <option key={sch.id} value={sch.id}>
                        {sch.shortDate} — {pick(`sisa ${sch.slotsLeft} slot`, `${sch.slotsLeft} seats left`)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="pt-3 border-t border-[#ebe5d9] flex items-baseline justify-between gap-3 text-[13px]">
                <span className="text-[#5c6961] uppercase tracking-[0.08em] text-[11px] font-bold">
                  {pick("LOKASI", "LOCATION")}
                </span>
                <span className="font-medium text-[#1e3122] text-right">
                  Javanica Roastery, Bandung
                </span>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={handleApplyPostHarvest}
                  className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  {pick("Daftar Kelas", "Reserve Seat")}
                </button>

                <div className="text-center">
                  <a
                    href={activeLevel.proposalUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 py-1 text-[13px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Proposal (PDF)</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
