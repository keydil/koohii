"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  Download,
} from "lucide-react";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  COFFEE_ORIGIN_EVENTS,
  EVENT_BOOKING_STORAGE_KEY,
  EventBookingDraft,
  ORIGIN_FIELD_ITINERARY,
  ORIGIN_PRIVATE_CHARTER_FEATURES,
  ORIGIN_PRIVATE_INCLUDED,
  ORIGIN_SESSION_FOCUS_OPTIONS,
} from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { useLanguage } from "@/components/LanguageContext";

function getMinPrivateDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 5);
  return d.toISOString().split("T")[0];
}

function formatIsoDateShort(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function CoffeeOriginDetailClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, pick } = useLanguage();
  const minDate = useMemo(() => getMinPrivateDateIso(), []);

  const [selectedOriginId, setSelectedOriginId] = useState(COFFEE_ORIGIN_EVENTS[0].id);
  const [originMode, setOriginMode] = useState<"OPEN" | "PRIVATE">(
    searchParams.get("mode") === "private" ? "PRIVATE" : "OPEN"
  );
  const [originOpenScheduleId, setOriginOpenScheduleId] = useState(
    COFFEE_ORIGIN_EVENTS[0].openSchedules[0].id
  );
  const [originPrivateDate, setOriginPrivateDate] = useState("");
  const [sessionFocusId, setSessionFocusId] = useState(ORIGIN_SESSION_FOCUS_OPTIONS[0].id);
  const [originError, setOriginError] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get("mode") === "private") {
      setOriginMode("PRIVATE");
    }
  }, [searchParams]);

  const activeOrigin =
    COFFEE_ORIGIN_EVENTS.find((e) => e.id === selectedOriginId) || COFFEE_ORIGIN_EVENTS[0];

  const activeOriginSchedule =
    activeOrigin.openSchedules.find((s) => s.id === originOpenScheduleId) ||
    activeOrigin.openSchedules[0];

  const activeFocusOption =
    ORIGIN_SESSION_FOCUS_OPTIONS.find((f) => f.id === sessionFocusId) ||
    ORIGIN_SESSION_FOCUS_OPTIONS[0];

  const handleSelectOrigin = (eventId: string) => {
    const found = COFFEE_ORIGIN_EVENTS.find((e) => e.id === eventId);
    if (!found) return;
    setSelectedOriginId(found.id);
    setOriginOpenScheduleId(found.openSchedules[0].id);
    setOriginError(null);
  };

  const displayRate =
    originMode === "OPEN"
      ? activeOrigin.openPricePerPerson
      : activeOrigin.privatePackagePrice;

  const handleApplyOrigin = () => {
    setOriginError(null);
    if (originMode === "PRIVATE" && !originPrivateDate) {
      setOriginError(
        pick(
          "Silakan pilih tanggal pelaksanaan terlebih dahulu untuk opsi Private.",
          "Please pick your preferred date for the Private Charter."
        )
      );
      return;
    }

    const focusLabel = lang === "id" ? activeFocusOption.labelId : activeFocusOption.labelEn;
    const defaultPax = originMode === "OPEN" ? 1 : 3;
    const maxPax =
      originMode === "OPEN" ? Math.min(10, activeOriginSchedule.slotsLeft) : 3;

    const draft: EventBookingDraft = {
      bookingType: "coffee-origin-experience",
      eventId: activeOrigin.id,
      eventTitle: "Coffee Origin Experience",
      subLabel:
        originMode === "OPEN"
          ? `Open Trip (10 max) · 1 ${pick("orang", "guest")}`
          : `Private Trip (Max 3) · 3 ${pick("orang", "guests")}`,
      mode: originMode,
      sessionFocus: originMode === "PRIVATE" ? focusLabel : undefined,
      scheduledDate:
        originMode === "OPEN"
          ? `${activeOriginSchedule.shortDate} · 06:30–17:00 WIB`
          : `${formatIsoDateShort(originPrivateDate)} (Custom) · 06:30–17:00 WIB`,
      participants: defaultPax,
      maxParticipants: maxPax,
      unitPrice:
        originMode === "OPEN"
          ? activeOrigin.openPricePerPerson
          : activeOrigin.privatePackagePrice,
      totalPrice:
        originMode === "OPEN"
          ? activeOrigin.openPricePerPerson
          : activeOrigin.privatePackagePrice,
      pricingNote:
        originMode === "OPEN"
          ? `${formatRupiah(activeOrigin.openPricePerPerson)} × 1 ${pick("orang", "guest")}`
          : pick("Paket Private (1–3 orang)", "Private group charter (1–3 guests)"),
      location: `${activeOrigin.shortName}, West Java`,
      image: activeOrigin.image,
    };

    try {
      window.localStorage.setItem(EVENT_BOOKING_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore storage errors
    }

    router.push("/checkout?type=event");
  };

  const includedItems =
    originMode === "PRIVATE"
      ? lang === "id"
        ? ORIGIN_PRIVATE_INCLUDED.id
        : ORIGIN_PRIVATE_INCLUDED.en
      : lang === "id"
        ? activeOrigin.highlightsId
        : activeOrigin.highlightsEn;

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

          {/* Editorial Title + Duration Meta */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                WEST JAVA ORIGIN TRIP
              </span>
              <h1 className="font-editorial mt-1 text-[34px] sm:text-[46px] font-bold tracking-tight leading-[106%] text-[#1e3122]">
                Coffee Origin Experience
              </h1>
              <span className="mt-3 block h-[2px] w-10 bg-[#bd4800]" aria-hidden="true" />
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] text-[#55635a] max-w-2xl leading-relaxed">
                {lang === "id" ? activeOrigin.summaryId : activeOrigin.summaryEn}
              </p>
            </div>

            <div className="hidden lg:block shrink-0 border-l border-[#dcd5c9] pl-4">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6d7871]">
                {pick("DURASI", "DURATION")}
              </span>
              <span className="mt-0.5 block text-[13px] font-mono font-medium text-[#1e3122]">
                {activeOrigin.duration}
              </span>
            </div>
          </div>

          {/* Wide Editorial Hero Photograph */}
          <div className="mt-7 relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-md overflow-hidden bg-[#2c4330]">
            <img
              src={activeOrigin.image}
              alt={activeOrigin.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 2-Column Content Split: Left Editorial Details | Right Sticky Ledger */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN: Swaps between Field Itinerary (Open) & Your Private Charter (Private) */}
            <div className="space-y-12 order-2 lg:order-1">
              {originMode === "OPEN" ? (
                <div>
                  <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                    {pick("Rangkaian Kegiatan", "Field Itinerary")}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#5c6961]">
                    {pick(
                      "Berangkat dari Javanica Roastery Bandung dalam grup kecil (maks. 10 peserta).",
                      "Departing from Javanica Roastery Bandung in small groups (max 10 guests)."
                    )}
                  </p>

                  <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                    {ORIGIN_FIELD_ITINERARY.map((step) => (
                      <div
                        key={step.time}
                        className="py-4 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1.5 sm:gap-5 items-baseline"
                      >
                        <span className="text-[12.5px] font-mono font-medium text-[#bd4800] tabular-nums">
                          {step.time}
                        </span>
                        <div>
                          <h3 className="text-[14.5px] font-bold text-[#1e3122]">
                            {lang === "id" ? step.titleId : step.titleEn}
                          </h3>
                          <p className="mt-0.5 text-[13.5px] text-[#55635a] leading-relaxed">
                            {lang === "id" ? step.descId : step.descEn}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                    {pick("Program Private Charter", "Your Private Charter")}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#5c6961]">
                    {pick(
                      "Perjalanan sehari penuh khusus untuk grupmu sendiri—bebas pilih tanggal, titik jemput, dan fokus sesi.",
                      "Dedicated full-day trip for your own group—pick your date, pickup point, and tasting focus."
                    )}
                  </p>

                  <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                    {ORIGIN_PRIVATE_CHARTER_FEATURES.map((feat) => (
                      <div
                        key={feat.labelEn}
                        className="py-4 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-5 items-baseline"
                      >
                        <span className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#bd4800]">
                          {lang === "id" ? feat.labelId : feat.labelEn}
                        </span>
                        <p className="text-[13.5px] text-[#55635a] leading-relaxed">
                          {lang === "id" ? feat.descId : feat.descEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highland Origins (Static Informational List) */}
              <div>
                <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                  {pick("Pilihan Kebun Jawa Barat", "Highland Origins")}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#5c6961]">
                  {pick(
                    "Tiga kebun mitra Javanica di dataran tinggi Jawa Barat sesuai musim panen.",
                    "Each batch visits one of three West Java partner terroirs depending on harvest season."
                  )}
                </p>

                <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                  {COFFEE_ORIGIN_EVENTS.map((ev) => (
                    <div key={ev.id} className="py-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[14.5px] font-bold text-[#1e3122]">
                          {ev.shortName}
                        </span>
                        <span className="text-[12.5px] font-mono text-[#6d7871] shrink-0 tabular-nums">
                          {ev.elevation}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#5c6961] leading-relaxed">
                        {lang === "id" ? ev.varietalsId : ev.varietalsEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Section: Swaps between Open & Private Group */}
              <div>
                <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                  {originMode === "PRIVATE"
                    ? pick("Termasuk untuk Grupmu", "Included for Your Group")
                    : pick("Sudah Termasuk", "Included in Your Trip")}
                </h2>
                <div className="mt-4 pt-4 border-t border-[#e3dcd0] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {includedItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#3d4741]"
                    >
                      <Check className="w-4 h-4 text-[#2c4330] shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Sticky Reservation Ledger (1st on mobile right below photo, 2nd on lg+) */}
            <aside className="order-1 lg:order-2 lg:sticky lg:top-[116px] rounded-md bg-white border border-[#dfd9cd] p-5 sm:p-6 space-y-5">
              {/* Price Header + Bottom Hairline */}
              <div className="border-b border-[#ebe5d9] pb-4">
                <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800] mb-1">
                  {originMode === "PRIVATE"
                    ? pick("TARIF PRIVATE CHARTER", "PRIVATE CHARTER RATE")
                    : pick("RESERVASI PROGRAM", "RESERVE EXPERIENCE")}
                </span>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#1e3122] tabular-nums leading-none whitespace-nowrap shrink-0">
                    {formatRupiah(displayRate)}
                  </span>
                  <span className="text-[12.5px] sm:text-[13px] text-[#5c6961] text-right">
                    {originMode === "OPEN"
                      ? pick("/ peserta (Open Trip)", "/ guest (Open Trip)")
                      : pick("/ grup (1–3 orang)", "/ group (1–3 guests)")}
                  </span>
                </div>
              </div>

              {/* Trip Format Toggle: Open (10 max) | Private (Max 3) */}
              <div>
                <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("FORMAT TRIP", "TRIP FORMAT")}
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOriginMode("OPEN");
                      setOriginError(null);
                    }}
                    className={[
                      "py-2.5 px-3.5 rounded-[6px] border text-[13.5px] font-semibold text-left transition-colors cursor-pointer",
                      originMode === "OPEN"
                        ? "border-[#345039] bg-[#345039] text-white"
                        : "border-[#cfc9bd] bg-white text-[#1e3122] hover:bg-[#f7f4ee]",
                    ].join(" ")}
                  >
                    Open (10 max)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOriginMode("PRIVATE");
                      setOriginError(null);
                    }}
                    className={[
                      "py-2.5 px-3.5 rounded-[6px] border text-[13.5px] font-semibold text-left transition-colors cursor-pointer",
                      originMode === "PRIVATE"
                        ? "border-[#345039] bg-[#345039] text-white"
                        : "border-[#cfc9bd] bg-white text-[#1e3122] hover:bg-[#f7f4ee]",
                    ].join(" ")}
                  >
                    Private (Max 3)
                  </button>
                </div>
              </div>

              {/* Origin Destination Select */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("DESTINASI KEBUN", "ORIGIN DESTINATION")}
                </label>
                <div className="relative">
                  <select
                    value={activeOrigin.id}
                    onChange={(e) => handleSelectOrigin(e.target.value)}
                    className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                  >
                    {COFFEE_ORIGIN_EVENTS.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.shortName}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Mode-Specific Controls */}
              {originMode === "OPEN" ? (
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                    {pick("JADWAL BATCH", "SCHEDULED BATCH")}
                  </label>
                  <div className="relative">
                    <select
                      value={activeOriginSchedule.id}
                      onChange={(e) => setOriginOpenScheduleId(e.target.value)}
                      className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                    >
                      {activeOrigin.openSchedules.map((sch) => (
                        <option key={sch.id} value={sch.id}>
                          {sch.shortDate} —{" "}
                          {pick(`sisa ${sch.slotsLeft} slot`, `${sch.slotsLeft} seats left`)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                      {pick("TANGGAL PILIHAN", "PREFERRED DATE")}
                    </label>
                    <input
                      type="date"
                      min={minDate}
                      value={originPrivateDate}
                      onChange={(e) => {
                        setOriginPrivateDate(e.target.value);
                        setOriginError(null);
                      }}
                      className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                    />
                    <p className="mt-1.5 text-[12.5px] text-[#5c6961] leading-snug">
                      {pick(
                        "Hari kerja atau akhir pekan · dikonfirmasi maks. 24 jam via WhatsApp.",
                        "Weekdays or weekends · confirmed within 24h via WhatsApp."
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                      {pick("FOKUS SESI", "SESSION FOCUS")}
                    </label>
                    <div className="relative">
                      <select
                        value={sessionFocusId}
                        onChange={(e) => setSessionFocusId(e.target.value)}
                        className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                      >
                        {ORIGIN_SESSION_FOCUS_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {lang === "id" ? opt.labelId : opt.labelEn}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </>
              )}

              {originError && (
                <p className="text-[12.5px] font-medium text-red-600 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{originError}</span>
                </p>
              )}

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={handleApplyOrigin}
                  className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  {originMode === "PRIVATE"
                    ? pick("Lanjut ke Data Peserta", "Continue to Guest Details")
                    : pick("Daftar Sekarang", "Reserve Spot")}
                </button>

                <div className="text-center">
                  <a
                    href={activeOrigin.proposalUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 py-1 text-[13px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Proposal (PDF)</span>
                  </a>
                </div>
              </div>

              {originMode === "PRIVATE" && (
                <>
                  <p className="text-[12.5px] text-[#5c6961] leading-relaxed">
                    {pick(
                      "Tarif grup berlaku untuk 1–3 peserta. Tim Javanica Bandung akan mengonfirmasi kesiapan kebun untuk tanggal pilihanmu.",
                      "Flat group rate for 1–3 guests. Our Bandung coordinator will confirm farm availability for your chosen date."
                    )}
                  </p>

                  <div className="pt-4 border-t border-[#ebe5d9]">
                    <Link
                      href="/events/custom-group-charter"
                      className="inline-block text-[13px] font-semibold text-[#bd4800] hover:text-[#2c4330] underline underline-offset-4 transition-colors"
                    >
                      {pick(
                        "Berangkat 4+ orang? Request Custom Group Charter →",
                        "Traveling with 4+ guests? Request Custom Group Charter →"
                      )}
                    </Link>
                  </div>
                </>
              )}
            </aside>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
