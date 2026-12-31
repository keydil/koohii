"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, ReceiptText } from "lucide-react";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { COFFEE_ORIGIN_EVENTS, POST_HARVEST_LEVELS } from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { getLatestLocalTransaction, TransactionRecord } from "@/lib/transactions";
import { useLanguage } from "@/components/LanguageContext";

type EventFilter = "all" | "origin" | "processing";

export default function EventsListingPage() {
  const { pick } = useLanguage();
  const [filter, setFilter] = useState<EventFilter>("all");
  const [latestEventTx, setLatestEventTx] = useState<TransactionRecord | null>(null);

  useEffect(() => {
    const latest = getLatestLocalTransaction();
    if (latest && latest.kind === "event") {
      setLatestEventTx(latest);
    }
  }, []);

  const originStartPrice = Math.min(...COFFEE_ORIGIN_EVENTS.map((e) => e.openPricePerPerson));
  const harvestStartPrice = Math.min(...POST_HARVEST_LEVELS.map((l) => l.pricePerPerson));

  const showOrigin = filter === "all" || filter === "origin";
  const showProcessing = filter === "all" || filter === "processing";

  const upcomingRows = [
    {
      date: COFFEE_ORIGIN_EVENTS[0].openSchedules[0].shortDate.toUpperCase(),
      title: "Coffee Origin Experience",
      sub: pick(
        "Gunung Manglayang · Trip kebun seharian & cupping",
        "Gunung Manglayang · Full-day farm & cupping"
      ),
      slots: COFFEE_ORIGIN_EVENTS[0].openSchedules[0].slotsLeft,
      price: COFFEE_ORIGIN_EVENTS[0].openPricePerPerson,
      href: "/events/coffee-origin-experience",
      urgent: true,
    },
    {
      date: POST_HARVEST_LEVELS[0].openSchedules[0].shortDate.toUpperCase(),
      title: "Post Harvest Processing — Basic",
      sub: pick(
        "Javanica Bandung · Dasar proses Washed & Natural",
        "Javanica Bandung · Washed & Natural fundamentals"
      ),
      slots: POST_HARVEST_LEVELS[0].openSchedules[0].slotsLeft,
      price: POST_HARVEST_LEVELS[0].pricePerPerson,
      href: "/events/post-harvest-processing?level=basic",
      urgent: true,
    },
    {
      date: POST_HARVEST_LEVELS[1].openSchedules[0].shortDate.toUpperCase(),
      title: "Post Harvest Processing — Intermediate",
      sub: pick(
        "Javanica Bandung · Honey & fermentasi anaerob",
        "Javanica Bandung · Honey & anaerobic fermentation"
      ),
      slots: POST_HARVEST_LEVELS[1].openSchedules[0].slotsLeft,
      price: POST_HARVEST_LEVELS[1].pricePerPerson,
      href: "/events/post-harvest-processing?level=intermediate",
      urgent: false,
    },
  ];

  return (
    <div className="bg-[#f9f7f2] text-[#1e3122]">
      {/* Editorial Header + Underline Filter Tabs */}
      <section className="pt-10 sm:pt-14 pb-8 border-b border-[#e5ded0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-[30px] sm:text-[40px] lg:text-[48px] font-bold uppercase tracking-[0.02em] leading-[108%] text-[#2c4330]">
              {pick("EVENTS", "EVENTS")}
            </h1>
            <span
              className="mt-3 mx-auto block h-1 w-14 -skew-x-[45deg] bg-[#bd4800]"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <p className="text-[14.5px] sm:text-[15.5px] text-[#55635a] max-w-md leading-relaxed">
              {pick(
                "Ekspedisi kebun kopi Jawa Barat dan kelas pascapanen langsung bersama tim Javanica Bandung.",
                "Highland origin expeditions and hands-on post-harvest classes hosted by Javanica Bandung."
              )}
            </p>

            <div className="flex items-center gap-6 border-b border-transparent overflow-x-auto no-scrollbar">
              {(
                [
                  { id: "all", labelId: "Semua Program", labelEn: "All Programs" },
                  { id: "origin", labelId: "Origin Trips", labelEn: "Origin Trips" },
                  { id: "processing", labelId: "Kelas Proses", labelEn: "Processing Classes" },
                ] as { id: EventFilter; labelId: string; labelEn: string }[]
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={[
                      "pb-2.5 text-[13.5px] font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer",
                      active
                        ? "border-[#1e3122] text-[#1e3122]"
                        : "border-transparent text-[#6f7b74] hover:text-[#1e3122]",
                    ].join(" ")}
                  >
                    {pick(tab.labelId, tab.labelEn)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet top pill/line ONLY visible if user previously submitted an event booking */}
      {latestEventTx && (
        <div className="bg-white border-b border-[#e5ded0]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between flex-wrap gap-2">
            <Link
              href={`/transaksi/${encodeURIComponent(latestEventTx.orderCode)}`}
              className="inline-flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[#55635a] hover:text-[#bd4800] transition-colors"
            >
              <ReceiptText className="w-4 h-4 text-[#3f6b47] shrink-0" />
              <span>
                {pick("Pendaftaran event terakhirmu:", "Your latest event booking:")}
              </span>
              <span className="font-mono font-bold text-[#1e3122] whitespace-nowrap">
                {latestEventTx.orderCode} →
              </span>
            </Link>
          </div>
        </div>
      )}

      {/* Alternating Editorial Program Rows */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
          {/* Row 1: Coffee Origin Experience (Image Left, Spec Sheet Right) */}
          {showOrigin && (
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
              <Link
                href="/events/coffee-origin-experience"
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#2c4330] block shadow-sm"
              >
                <img
                  src="/images/events/origin-brew.png"
                  alt="Coffee Origin Experience Javanica"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                  WEST JAVA ORIGIN TRIP
                </span>
                <h2 className="font-editorial mt-1.5 text-[28px] sm:text-[32px] font-bold tracking-tight leading-[115%] text-[#1e3122]">
                  Coffee Origin Experience
                </h2>
                <p className="mt-3 text-[14.5px] leading-[165%] text-[#55635a]">
                  {pick(
                    "Jelajahi langsung kebun kopi dataran tinggi Jawa Barat bersama tim Javanica. Tersedia jadwal OPEN (10 orang) dari Javanica atau PRIVATE (maks. 3 orang) pilih tanggal sendiri, lengkap dengan proposal PDF.",
                    "Explore West Java highland coffee farms with the Javanica team. Available as scheduled OPEN trips (10 guests) or PRIVATE custom-date expeditions (max 3), complete with downloadable proposal PDF."
                  )}
                </p>

                <dl className="mt-6 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0] text-[13px]">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                      FORMAT
                    </dt>
                    <dd className="font-medium text-[#1e3122] text-right">
                      Open (10 {pick("orang", "guests")}) · Private (Max 3)
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                      ORIGINS
                    </dt>
                    <dd className="font-medium text-[#1e3122] text-right">
                      Manglayang · Papandayan · Sumedang
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                      {pick("MULAI DARI", "STARTING FROM")}
                    </dt>
                    <dd className="font-bold text-[#1e3122] tabular-nums text-right">
                      {formatRupiah(originStartPrice)} / {pick("orang", "guest")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
                  <Link
                    href="/events/coffee-origin-experience"
                    className="flex-1 sm:flex-none text-center px-6 py-3 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[13.5px] font-semibold transition-colors"
                  >
                    {pick("Pilih & Apply", "Reserve Spot")}
                  </Link>
                  <a
                    href="/proposals/proposal-coffee-origin-experience.pdf"
                    download
                    className="inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span className="sm:hidden">Proposal PDF</span>
                    <span className="hidden sm:inline">Download Proposal (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {showOrigin && showProcessing && (
            <hr className="border-0 h-px bg-[#e5ded0]" />
          )}

          {/* Row 2: Post Harvest Processing (Open) (Spec Sheet Left, Image Right) */}
          {showProcessing && (
            <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 lg:gap-12 items-center">
              <div className="flex flex-col order-2 lg:order-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                  COFFEE PROCESSING CLASS
                </span>
                <h2 className="font-editorial mt-1.5 text-[28px] sm:text-[32px] font-bold tracking-tight leading-[115%] text-[#1e3122]">
                  Post Harvest Processing (Open)
                </h2>
                <p className="mt-3 text-[14.5px] leading-[165%] text-[#55635a]">
                  {pick(
                    "Kelas praktik pengolahan pascapanen kopi terbuka untuk umum dengan pilihan level Basic dan Intermediate. Tanggal batch ditentukan resmi oleh Javanica Bandung.",
                    "Hands-on open coffee post-harvest processing classes available in Basic and Intermediate levels. Batch dates are officially scheduled at Javanica Bandung."
                  )}
                </p>

                <dl className="mt-6 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0] text-[13px]">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                      LEVELS
                    </dt>
                    <dd className="font-medium text-[#1e3122] text-right">
                      Basic &amp; Intermediate
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                      {pick("KAPASITAS", "CAPACITY")}
                    </dt>
                    <dd className="font-medium text-[#1e3122] text-right">
                      10 {pick("kursi / batch", "seats / batch")} · Javanica Bandung
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                      {pick("MULAI DARI", "STARTING FROM")}
                    </dt>
                    <dd className="font-bold text-[#1e3122] tabular-nums text-right">
                      {formatRupiah(harvestStartPrice)} / {pick("orang", "seat")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
                  <Link
                    href="/events/post-harvest-processing"
                    className="flex-1 sm:flex-none text-center px-6 py-3 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[13.5px] font-semibold transition-colors"
                  >
                    {pick("Pilih Level & Apply", "Reserve Spot")}
                  </Link>
                  <a
                    href="/proposals/proposal-post-harvest-processing.pdf"
                    download
                    className="inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span className="sm:hidden">Proposal PDF</span>
                    <span className="hidden sm:inline">Download Proposal (PDF)</span>
                  </a>
                </div>
              </div>

              <Link
                href="/events/post-harvest-processing"
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#2c4330] block shadow-sm order-1 lg:order-2"
              >
                <img
                  src="/images/events/post-harvest-sorting.png"
                  alt="Post Harvest Processing Class Javanica"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Schedule Table + Private Date Callout */}
      <section className="pt-4 pb-14 sm:pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pt-10 border-t border-[#e5ded0]">
            <div className="mb-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#1e3122]">
                  {pick("Jadwal Terdekat", "Upcoming Schedule")}
                </h2>
                <span className="text-[12px] font-mono uppercase tracking-wider text-[#75817a] shrink-0">
                  <span className="sm:hidden">WIB</span>
                  <span className="hidden sm:inline">WIB (UTC+7)</span>
                </span>
              </div>
              <p className="mt-1 text-[13.5px] text-[#5c6961]">
                {pick(
                  "Jadwal batch resmi di Bandung & kebun kopi Jawa Barat.",
                  "Official batch dates in Bandung and West Java highland farms."
                )}
              </p>
            </div>

            <div className="border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
              {upcomingRows.map((row) => (
                <div key={row.title} className="py-4 sm:py-5">
                  {/* Mobile Ledger Row (Matches Stitch Mobile 1:1) */}
                  <div className="flex flex-col gap-2 md:hidden">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[12px] font-mono font-semibold text-[#55635a] tabular-nums">
                        {row.date}
                      </span>
                      <span
                        className={`text-[12px] font-semibold tabular-nums ${
                          row.urgent ? "text-[#bd4800]" : "text-[#55635a]"
                        }`}
                      >
                        {pick(`${row.slots} kursi tersisa`, `${row.slots} seats left`)}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <Link
                        href={row.href}
                        className="text-[15px] font-bold text-[#1e3122] hover:text-[#bd4800] transition-colors block"
                      >
                        {row.title}
                      </Link>
                      <p className="text-[13px] text-[#6d7871]">{row.sub}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[13.5px] font-mono font-semibold text-[#1e3122] tabular-nums">
                        {formatRupiah(row.price)}
                      </span>
                      <Link
                        href={row.href}
                        className="text-[13.5px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors"
                      >
                        {pick("Daftar", "Reserve")}
                      </Link>
                    </div>
                  </div>

                  {/* Desktop 5-Column Row */}
                  <div className="hidden md:grid md:grid-cols-[120px_1fr_auto_auto_auto] items-center gap-6">
                    <span className="text-[12px] font-mono font-semibold text-[#55635a] tabular-nums">
                      {row.date}
                    </span>

                    <div className="min-w-0">
                      <Link
                        href={row.href}
                        className="text-[15.5px] font-bold text-[#1e3122] hover:text-[#bd4800] transition-colors block"
                      >
                        {row.title}
                      </Link>
                      <p className="text-[12.5px] text-[#6d7871] truncate">{row.sub}</p>
                    </div>

                    <span
                      className={`text-[12.5px] font-semibold tabular-nums ${
                        row.urgent ? "text-[#bd4800]" : "text-[#55635a]"
                      }`}
                    >
                      {pick(`${row.slots} kursi tersisa`, `${row.slots} seats left`)}
                    </span>

                    <span className="text-[13.5px] font-bold font-mono text-[#1e3122] tabular-nums">
                      {formatRupiah(row.price)}
                    </span>

                    <Link
                      href={row.href}
                      className="text-[13px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors justify-self-end"
                    >
                      {pick("Daftar", "Reserve")}
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Prefer a private date? Callout */}
            <div className="mt-10 pt-8 border-t border-[#e5ded0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-editorial text-[20px] sm:text-[22px] font-bold text-[#1e3122]">
                  {pick("Ingin pilih tanggal sendiri (Private)?", "Prefer a private date?")}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#5c6961]">
                  {pick(
                    "Origin trip bisa dipesan secara private untuk maks. 3 orang di tanggal pilihanmu sendiri.",
                    "Origin trips can be booked privately for up to 3 guests on your preferred date."
                  )}
                </p>
              </div>
              <Link
                href="/events/coffee-origin-experience?mode=private"
                className="w-full sm:w-auto text-center px-5 py-3 rounded-[6px] border border-[#2c4330] bg-white hover:bg-[#2c4330] text-[#2c4330] hover:text-white text-[13.5px] font-semibold transition-colors shrink-0"
              >
                {pick("Pilih Tanggal Private", "Request Private Date")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
