"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Download,
  MapPin,
  MessageCircle,
  Mountain,
  Users,
} from "lucide-react";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  COFFEE_ORIGIN_EVENTS,
  EVENT_BOOKING_STORAGE_KEY,
  EventBookingDraft,
} from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { useLanguage } from "@/components/LanguageContext";

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function formatIsoDateId(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function CoffeeOriginDetailClient() {
  const router = useRouter();
  const brand = getBrandIdentity();
  const { lang, pick } = useLanguage();
  const minDate = useMemo(() => getTomorrowIso(), []);

  const [selectedOriginId, setSelectedOriginId] = useState(COFFEE_ORIGIN_EVENTS[0].id);
  const [originMode, setOriginMode] = useState<"OPEN" | "PRIVATE">("OPEN");
  const [originOpenScheduleId, setOriginOpenScheduleId] = useState(
    COFFEE_ORIGIN_EVENTS[0].openSchedules[0].id
  );
  const [originPrivateDate, setOriginPrivateDate] = useState("");
  const [originOpenPax, setOriginOpenPax] = useState(1);
  const [originPrivatePax, setOriginPrivatePax] = useState(3);
  const [originError, setOriginError] = useState<string | null>(null);

  const activeOrigin =
    COFFEE_ORIGIN_EVENTS.find((e) => e.id === selectedOriginId) || COFFEE_ORIGIN_EVENTS[0];

  const activeOriginSchedule =
    activeOrigin.openSchedules.find((s) => s.id === originOpenScheduleId) ||
    activeOrigin.openSchedules[0];

  const handleSelectOrigin = (eventId: string) => {
    const found = COFFEE_ORIGIN_EVENTS.find((e) => e.id === eventId);
    if (!found) return;
    setSelectedOriginId(found.id);
    setOriginOpenScheduleId(found.openSchedules[0].id);
    setOriginError(null);
  };

  const originTotal =
    originMode === "OPEN"
      ? activeOrigin.openPricePerPerson * originOpenPax
      : activeOrigin.privatePackagePrice;

  const handleApplyOrigin = () => {
    setOriginError(null);
    if (originMode === "PRIVATE" && !originPrivateDate) {
      setOriginError(
        pick(
          "Silakan pilih tanggal pelaksanaan terlebih dahulu untuk opsi Private.",
          "Please pick your preferred event date for the Private option."
        )
      );
      return;
    }

    const draft: EventBookingDraft = {
      bookingType: "coffee-origin-experience",
      eventId: activeOrigin.id,
      eventTitle: activeOrigin.name,
      subLabel:
        originMode === "OPEN"
          ? `OPEN (Max 10 Person) · ${originOpenPax} ${pick("orang", "pax")}`
          : `PRIVATE (Max 3 Person) · ${originPrivatePax} ${pick("orang", "pax")}`,
      mode: originMode,
      scheduledDate:
        originMode === "OPEN"
          ? `${activeOriginSchedule.dateLabel} (${activeOriginSchedule.timeLabel}) — Jadwal JAVANICA`
          : `${formatIsoDateId(originPrivateDate)} — Tanggal pilihan konsumen`,
      participants: originMode === "OPEN" ? originOpenPax : originPrivatePax,
      unitPrice:
        originMode === "OPEN"
          ? activeOrigin.openPricePerPerson
          : activeOrigin.privatePackagePrice,
      totalPrice: originTotal,
      pricingNote:
        originMode === "OPEN"
          ? `${formatRupiah(activeOrigin.openPricePerPerson)} × ${originOpenPax} ${pick("orang", "pax")}`
          : pick("Paket Private (maks. 3 orang)", "Private package (max 3 persons)"),
      location: activeOrigin.location,
      image: activeOrigin.image,
    };

    try {
      window.localStorage.setItem(EVENT_BOOKING_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore storage errors
    }

    router.push("/checkout?type=event");
  };

  const extraPersonelWaUrl = `https://wa.me/${brand.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Halo Javanica, saya tertarik ikut ${activeOrigin.name} opsi PRIVATE untuk lebih dari 3 orang. Boleh info penawaran extra personel?`
  )}`;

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
            href="/events/post-harvest-processing"
            className="text-[12.5px] font-semibold text-[#5c6961] hover:text-[#ff6002] transition-colors"
          >
            Post Harvest Processing →
          </Link>
        </div>
      </div>

      <section className="py-8 sm:py-12">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#3f6b47]">
              <Mountain className="w-4 h-4" />
              <span>WEST JAVA ORIGIN TRIP</span>
            </span>
            <h1 className="mt-1.5 text-[28px] sm:text-[38px] font-bold uppercase leading-[110%] text-[#1e3122]">
              COFFEE ORIGIN EXPERIENCE
            </h1>
          </div>

          {/* Step A: Pilih Nama Event */}
          <div className="mb-6">
            <span className="block text-[12px] font-bold uppercase tracking-[0.1em] text-[#55635a] mb-2.5">
              {pick("1. Pilih Nama Event", "1. Select Event Name")}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {COFFEE_ORIGIN_EVENTS.map((ev) => {
                const active = ev.id === activeOrigin.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => handleSelectOrigin(ev.id)}
                    className={[
                      "group text-left rounded-2xl border p-3 transition-all cursor-pointer flex items-center gap-3.5",
                      active
                        ? "border-[#2c4330] bg-[#2c4330] text-white shadow-sm"
                        : "border-[#e3dcd0] bg-white hover:border-[#2c4330]/50 text-[#1e3122]",
                    ].join(" ")}
                  >
                    <img
                      src={ev.image}
                      alt={ev.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <span
                        className={`block text-[10.5px] font-bold uppercase tracking-[0.08em] ${
                          active ? "text-[#ff7f33]" : "text-[#3f6b47]"
                        }`}
                      >
                        {ev.elevation}
                      </span>
                      <span className="block text-[14px] font-bold leading-snug mt-0.5 line-clamp-2">
                        {ev.name.replace("Coffee Origin Experience — ", "")}
                      </span>
                      <span
                        className={`block text-[11.5px] mt-1 tabular-nums ${
                          active ? "text-[#ebe0be]" : "text-[#6d7871]"
                        }`}
                      >
                        {pick("Mulai", "From")} {formatRupiah(ev.openPricePerPerson)}/org
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Event Detail + Booking Configurator */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-6 lg:gap-8 items-start">
            {/* LEFT: Penjelasan Singkat + Harga + Download Proposal */}
            <div className="rounded-2xl bg-white border border-[#e5ded0] overflow-hidden shadow-[0_6px_24px_rgba(30,49,34,0.04)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#2c4330]">
                <img
                  src={activeOrigin.image}
                  alt={activeOrigin.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ff6002] text-white text-[10.5px] font-bold uppercase tracking-[0.08em]">
                    {activeOrigin.elevation}
                  </span>
                  <h2 className="mt-2 text-[20px] sm:text-[24px] font-bold leading-tight">
                    {activeOrigin.name}
                  </h2>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#55635a]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#3f6b47]" />
                    {activeOrigin.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#3f6b47]" />
                    {activeOrigin.duration}
                  </span>
                </div>

                <p className="text-[14.5px] leading-[165%] text-[#3d4741]">
                  {lang === "id" ? activeOrigin.summaryId : activeOrigin.summaryEn}
                </p>

                <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#f9f7f2] border border-[#eae3d6] p-4">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                      OPEN (10 Person)
                    </span>
                    <span className="mt-0.5 block text-[18px] sm:text-[20px] font-bold text-[#1e3122] tabular-nums">
                      {formatRupiah(activeOrigin.openPricePerPerson)}
                    </span>
                    <span className="text-[11.5px] text-[#6d7871]">/ {pick("orang", "person")}</span>
                  </div>
                  <div className="border-l border-[#e3dcd0] pl-3.5">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                      PRIVATE (Max 3 Person)
                    </span>
                    <span className="mt-0.5 block text-[18px] sm:text-[20px] font-bold text-[#ff6002] tabular-nums">
                      {formatRupiah(activeOrigin.privatePackagePrice)}
                    </span>
                    <span className="text-[11.5px] text-[#6d7871]">/ {pick("paket", "package")}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {(lang === "id" ? activeOrigin.highlightsId : activeOrigin.highlightsEn).map(
                    (hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#3d4741]"
                      >
                        <Check className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" strokeWidth={2.6} />
                        <span>{hl}</span>
                      </li>
                    )
                  )}
                </ul>

                <div className="pt-2 border-t border-[#efe9dc]">
                  <a
                    href={activeOrigin.proposalUrl}
                    download
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#2c4330] text-[#2c4330] hover:bg-[#2c4330] hover:text-white text-[13px] font-bold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{pick("Download Proposal (PDF)", "Download Proposal (PDF)")}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: Opsi OPEN/PRIVATE + Tanggal + Apply */}
            <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6 lg:p-7 shadow-[0_6px_24px_rgba(30,49,34,0.04)] space-y-6">
              <div>
                <span className="block text-[12px] font-bold uppercase tracking-[0.1em] text-[#55635a] mb-2.5">
                  {pick("2. Pilih Opsi Program", "2. Choose Program Option")}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setOriginMode("OPEN");
                      setOriginError(null);
                    }}
                    className={[
                      "rounded-xl p-4 border text-left transition-all cursor-pointer",
                      originMode === "OPEN"
                        ? "border-[#2c4330] bg-[#f4f7f4] ring-1 ring-[#2c4330]"
                        : "border-[#dfd8cb] bg-white hover:border-[#2c4330]/45",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-bold text-[#1e3122]">OPEN</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#2c4330] text-[#ebe0be] text-[10px] font-bold uppercase">
                        10 Person
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] text-[#5c6961]">
                      {pick(
                        "Tanggal pelaksanaan ditentukan oleh JAVANICA.",
                        "Event date is scheduled by JAVANICA."
                      )}
                    </p>
                    <p className="mt-2 text-[14px] font-bold text-[#2c4330] tabular-nums">
                      {formatRupiah(activeOrigin.openPricePerPerson)} / org
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOriginMode("PRIVATE");
                      setOriginError(null);
                    }}
                    className={[
                      "rounded-xl p-4 border text-left transition-all cursor-pointer",
                      originMode === "PRIVATE"
                        ? "border-[#2c4330] bg-[#f4f7f4] ring-1 ring-[#2c4330]"
                        : "border-[#dfd8cb] bg-white hover:border-[#2c4330]/45",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-bold text-[#1e3122]">PRIVATE</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#fff0e6] text-[#ff6002] text-[10px] font-bold uppercase">
                        Max 3 Person
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] text-[#5c6961]">
                      {pick(
                        "Bebas pilih tanggal pelaksanaan sendiri.",
                        "Choose your own preferred date."
                      )}
                    </p>
                    <p className="mt-2 text-[14px] font-bold text-[#ff6002] tabular-nums">
                      {formatRupiah(activeOrigin.privatePackagePrice)} / paket
                    </p>
                  </button>
                </div>
              </div>

              {originMode === "OPEN" ? (
                <div className="space-y-4">
                  <div>
                    <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#55635a] mb-2.5">
                      <Calendar className="w-4 h-4 text-[#3f6b47]" />
                      <span>
                        {pick(
                          "3. Pilih Jadwal OPEN (Ditentukan oleh JAVANICA)",
                          "3. Choose OPEN Date (Scheduled by JAVANICA)"
                        )}
                      </span>
                    </span>
                    <div className="space-y-2">
                      {activeOrigin.openSchedules.map((sch) => {
                        const selected = sch.id === activeOriginSchedule.id;
                        return (
                          <button
                            key={sch.id}
                            type="button"
                            onClick={() => setOriginOpenScheduleId(sch.id)}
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

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2c4330]">
                      <Users className="w-4 h-4 text-[#3f6b47]" />
                      <span>{pick("Jumlah Peserta (maks. 10)", "Participants (max 10)")}</span>
                    </span>
                    <select
                      value={originOpenPax}
                      onChange={(e) => setOriginOpenPax(Number(e.target.value))}
                      className="h-10 px-3 rounded-xl border border-[#dcd5c9] bg-white text-[14px] font-bold text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                    >
                      {Array.from(
                        { length: Math.min(10, activeOriginSchedule.slotsLeft) },
                        (_, idx) => idx + 1
                      ).map((n) => (
                        <option key={n} value={n}>
                          {n} {pick("Orang", n > 1 ? "Persons" : "Person")}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#55635a] mb-2">
                      <Calendar className="w-4 h-4 text-[#ff6002]" />
                      <span>
                        {pick(
                          "3. Pilih Tanggal Pelaksanaan (Konsumen)",
                          "3. Choose Preferred Date (Customer)"
                        )}{" "}
                        <span className="text-[#ff6002]">*</span>
                      </span>
                    </label>
                    <input
                      type="date"
                      min={minDate}
                      value={originPrivateDate}
                      onChange={(e) => {
                        setOriginPrivateDate(e.target.value);
                        setOriginError(null);
                      }}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#dcd5c9] bg-white text-[14px] font-medium text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2c4330]">
                      <Users className="w-4 h-4 text-[#3f6b47]" />
                      <span>{pick("Jumlah Peserta (Max 3)", "Participants (Max 3)")}</span>
                    </span>
                    <select
                      value={originPrivatePax}
                      onChange={(e) => setOriginPrivatePax(Number(e.target.value))}
                      className="h-10 px-3 rounded-xl border border-[#dcd5c9] bg-white text-[14px] font-bold text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                    >
                      {[1, 2, 3].map((n) => (
                        <option key={n} value={n}>
                          {n} {pick("Orang", n > 1 ? "Persons" : "Person")}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rounded-xl bg-[#fff8f3] border border-[#f5d8c4] p-3.5 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
                    <span className="text-[#5c3d28]">
                      {pick(
                        "Paket Private maksimal 3 orang. Butuh tambahan peserta?",
                        "Private package covers max 3 persons. Need extra participants?"
                      )}
                    </span>
                    <a
                      href={extraPersonelWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#ff6002] hover:underline shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Contact for more extra personel</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-5 border-t border-[#efe9dc] space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                      {pick("Total Biaya", "Total Fee")}
                    </span>
                    <span className="text-[12px] text-[#75817a]">
                      {originMode === "OPEN"
                        ? `${formatRupiah(activeOrigin.openPricePerPerson)} × ${originOpenPax} ${pick("orang", "pax")}`
                        : pick("Paket Private (maks. 3 orang)", "Private package (max 3 persons)")}
                    </span>
                  </div>
                  <span className="text-[24px] font-bold text-[#ff6002] tabular-nums">
                    {formatRupiah(originTotal)}
                  </span>
                </div>

                {originError && (
                  <p className="text-[12.5px] font-medium text-red-600 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{originError}</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleApplyOrigin}
                  className="w-full h-12 px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[14px] uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
                >
                  <span>{pick("Apply & Lanjut Transaksi", "Apply & Proceed to Payment")}</span>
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
