"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, ChevronDown, MessageCircle } from "lucide-react";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  COFFEE_ORIGIN_EVENTS,
  EVENT_BOOKING_STORAGE_KEY,
  EventBookingDraft,
} from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { useLanguage } from "@/components/LanguageContext";

const EXTRA_GUEST_PRICE = 450000;

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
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

export default function CustomGroupCharterPage() {
  const router = useRouter();
  const brand = getBrandIdentity();
  const { pick } = useLanguage();
  const minDate = useMemo(() => getTomorrowIso(), []);

  const [guestTier, setGuestTier] = useState<"4" | "5" | "6-14">("4");
  const [originId, setOriginId] = useState(COFFEE_ORIGIN_EVENTS[0].id);
  const [preferredDate, setPreferredDate] = useState("");
  const [coordinatorName, setCoordinatorName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [groupName, setGroupName] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeOrigin =
    COFFEE_ORIGIN_EVENTS.find((e) => e.id === originId) || COFFEE_ORIGIN_EVENTS[0];

  const isCustomQuote = guestTier === "6-14";
  const guestCount = guestTier === "4" ? 4 : guestTier === "5" ? 5 : 6;
  const extraCount = Math.max(1, guestCount - 3);
  const estimatedTotal = activeOrigin.privatePackagePrice + extraCount * EXTRA_GUEST_PRICE;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!preferredDate) {
      setErrorMsg(
        pick("Silakan pilih tanggal pelaksanaan.", "Please select your preferred date.")
      );
      return;
    }

    if (isCustomQuote) {
      const lines = [
        `Halo ${brand.brandTop}, saya mau request *Custom Group Charter (6–14 Guests)* untuk Coffee Origin Experience:`,
        "",
        `Destinasi: ${activeOrigin.shortName}`,
        `Tanggal Rencana: ${formatIsoDateShort(preferredDate)}`,
        `Kapasitas: 6–14 Peserta (Commuter HiAce Charter)`,
        ...(coordinatorName.trim() ? [`Koordinator: ${coordinatorName.trim()}`] : []),
        ...(whatsapp.trim() ? [`WhatsApp: ${whatsapp.trim()}`] : []),
        ...(groupName.trim() ? [`Grup/Instansi: ${groupName.trim()}`] : []),
        ...(notes.trim() ? [`Catatan: ${notes.trim()}`] : []),
      ];
      const phone = brand.whatsappNumber.replace(/\D/g, "");
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
      return;
    }

    const draft: EventBookingDraft = {
      bookingType: "coffee-origin-experience",
      eventId: `${activeOrigin.id}-charter-${guestTier}`,
      eventTitle: `${activeOrigin.name} (Extended Group)`,
      subLabel: `PRIVATE Extended SUV · ${guestCount} ${pick("orang", "guests")}`,
      mode: "PRIVATE",
      scheduledDate: `${formatIsoDateShort(preferredDate)} (Custom)`,
      participants: guestCount,
      maxParticipants: guestCount,
      unitPrice: estimatedTotal,
      totalPrice: estimatedTotal,
      pricingNote: `${formatRupiah(activeOrigin.privatePackagePrice)} (base 3 pax) + ${extraCount} × ${formatRupiah(EXTRA_GUEST_PRICE)}`,
      location: activeOrigin.shortName,
      image: activeOrigin.image,
    };

    try {
      window.localStorage.setItem(EVENT_BOOKING_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore
    }

    router.push("/checkout?type=event");
  };

  return (
    <div className="bg-[#f9f7f2] text-[#1e3122]">
      <section className="pt-8 sm:pt-10 pb-14 sm:pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/events/coffee-origin-experience?mode=private"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#55635a] hover:text-[#1e3122] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{pick("Kembali ke Private Trip (1–3 Orang)", "Back to Private Trip (1–3 Guests)")}</span>
          </Link>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                CUSTOM GROUP CHARTER · 4+ GUESTS
              </span>
              <h1 className="font-editorial mt-1 text-[34px] sm:text-[46px] font-bold tracking-tight leading-[106%] text-[#1e3122]">
                Private Group Origin Trip
              </h1>
              <span className="mt-3 block h-[3px] w-10 bg-[#bd4800]" aria-hidden="true" />
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] text-[#55635a] max-w-xl leading-relaxed">
                {pick(
                  "Berangkat bersama 4 orang atau lebih? Kami siapkan kendaraan & jamuan kebun secara fleksibel — tambahan kursi SUV (4–5 orang) atau HiAce khusus rombongan (6–14 orang).",
                  "Traveling with 4 or more guests? We scale transport and farm hospitality cleanly — either with extra seats in our SUV (4–5 guests) or a dedicated commuter van for larger teams (6–14 guests)."
                )}
              </p>
            </div>

            <div className="hidden lg:block lg:text-right shrink-0">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#75817a]">
                {pick("KAPASITAS GRUP", "GROUP CAPACITY")}
              </span>
              <span className="mt-0.5 block text-[13px] font-mono font-semibold text-[#1e3122]">
                4–14 {pick("Peserta", "Guests")} · Custom Date
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-10 lg:gap-x-12 lg:gap-y-10 items-start"
          >
            {/* BLOCK A: How Group Sizing Works (3rd on mobile, Top-Left on desktop) */}
            <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-1">
              <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                {pick("Skema Penyesuaian Grup", "How Group Sizing Works")}
              </h2>
              <p className="mt-1 text-[13.5px] text-[#5c6961]">
                {pick(
                  "Penyesuaian transparan berdasarkan kapasitas kendaraan dan persiapan kebun mitra.",
                  "Transparent scaling based on vehicle capacity and farm host preparation."
                )}
              </p>

              <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                <div className="py-4 flex flex-wrap items-baseline justify-between gap-2">
                  <div className="max-w-md">
                    <h3 className="text-[14.5px] font-bold text-[#1e3122]">
                      4–5 {pick("Peserta · Extended SUV", "Guests · Extended SUV")}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-[#55635a]">
                      {pick(
                        `Tarif dasar charter (${formatRupiah(activeOrigin.privatePackagePrice)}) ditambah biaya per peserta tambahan untuk makan siang & roast pack.`,
                        `Base charter (${formatRupiah(activeOrigin.privatePackagePrice)}) plus per-guest addition for highland lunch & roast pack.`
                      )}
                    </p>
                  </div>
                  <span className="text-[12.5px] font-mono font-semibold text-[#bd4800]">
                    +{formatRupiah(EXTRA_GUEST_PRICE)} / {pick("orang", "guest")}
                  </span>
                </div>

                <div className="py-4 flex flex-wrap items-baseline justify-between gap-2">
                  <div className="max-w-md">
                    <h3 className="text-[14.5px] font-bold text-[#1e3122]">
                      6–14 {pick("Peserta · Commuter HiAce Charter", "Guests · Commuter HiAce Charter")}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-[#55635a]">
                      {pick(
                        "Armada Toyota HiAce khusus, host pendamping kedua, dan meja cupping private di kebun.",
                        "Dedicated Toyota HiAce, second sourcing host, and private cupping table at the farm."
                      )}
                    </p>
                  </div>
                  <span className="text-[12.5px] font-mono font-semibold text-[#bd4800]">
                    {pick("Penawaran Khusus", "Custom Quote")}
                  </span>
                </div>
              </div>
            </div>

            {/* BLOCK B: Coordinator Details Form (2nd on mobile right below Estimate Card, Bottom-Left on desktop) */}
            <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-2">
              <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122] border-b border-[#e3dcd0] pb-3">
                {pick("Detail Koordinator Grup", "Group Coordinator Details")}
              </h2>

              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                      {pick("NAMA KOORDINATOR", "COORDINATOR NAME")}
                    </label>
                    <input
                      type="text"
                      value={coordinatorName}
                      onChange={(e) => setCoordinatorName(e.target.value)}
                      placeholder={pick("Contoh: Raka Pratama", "e.g. Raka Pratama")}
                      className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[14px] text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                      {pick("NOMOR WHATSAPP", "WHATSAPP NUMBER")}
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+62 812-xxxx-xxxx"
                      className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 font-mono text-[13.5px] text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                    {pick("NAMA KOMUNITAS / KEDAI / PERUSAHAAN (OPSIONAL)", "COMPANY, CAFE, OR GROUP NAME (OPTIONAL)")}
                  </label>
                  <input
                    type="text"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    placeholder={pick("Contoh: Kopi Pagi Roasters / Komunitas Bandung", "e.g. Kopi Pagi Roasters")}
                    className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[14px] text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                    {pick("TITIK JEMPUT & CATATAN KHUSUS", "PICKUP ADDRESS & DIETARY NOTES")}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={pick(
                      "Titik kumpul di Bandung, kebutuhan khusus makanan, atau fokus materi cupping...",
                      "Bandung pickup point, vegetarian count, or specific cupping focus for your team..."
                    )}
                    className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[14px] text-[#1e3122] focus:outline-none focus:border-[#2c4330] resize-none"
                  />
                </div>

                {/* Mobile Submit Button (sits right below Coordinator Details per Stitch mobile) */}
                <div className="lg:hidden space-y-3 pt-2">
                  {errorMsg && (
                    <p className="text-[12.5px] font-medium text-red-600 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {isCustomQuote && <MessageCircle className="w-4 h-4" />}
                    <span>
                      {isCustomQuote
                        ? pick("Ajukan Penawaran via WhatsApp", "Request Group Charter")
                        : pick("Lanjut ke Data Peserta", "Request Group Charter")}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* BLOCK C: Sticky Group Estimate Card (1st on mobile, Right Column spanning both rows on desktop) */}
            <aside className="order-1 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-[116px] rounded-md bg-white border border-[#dfd9cd] p-5 sm:p-6 space-y-5">
              <div className="border-b border-[#ebe5d9] pb-4">
                <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800] mb-1">
                  {pick("ESTIMASI GRUP", "GROUP ESTIMATE")}
                </span>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#1e3122] tabular-nums leading-none whitespace-nowrap shrink-0">
                    {isCustomQuote ? pick("Custom Quote", "Custom Quote") : formatRupiah(estimatedTotal)}
                  </span>
                  <span className="text-[12.5px] sm:text-[13px] text-[#5c6961] text-right">
                    {guestTier === "6-14" ? "6–14 guests (HiAce)" : `${guestCount} guests (SUV)`}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("TOTAL PESERTA", "TOTAL GUESTS")}
                </label>
                <div className="relative">
                  <select
                    value={guestTier}
                    onChange={(e) => setGuestTier(e.target.value as "4" | "5" | "6-14")}
                    className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                  >
                    <option value="4">4 {pick("Orang (Base + 1 Extra)", "Guests (Base + 1 Extra Guest)")}</option>
                    <option value="5">5 {pick("Orang (Base + 2 Extra)", "Guests (Base + 2 Extra Guests)")}</option>
                    <option value="6-14">6–14 {pick("Orang (HiAce Charter)", "Guests (Commuter HiAce Charter)")}</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("TANGGAL PILIHAN", "PREFERRED DATE")} *
                </label>
                <input
                  type="date"
                  min={minDate}
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    setErrorMsg(null);
                  }}
                  className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[13.5px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                  {pick("DESTINASI KEBUN", "ORIGIN DESTINATION")}
                </label>
                <div className="relative">
                  <select
                    value={originId}
                    onChange={(e) => setOriginId(e.target.value)}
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

              {/* Desktop-only error & submit button inside Sticky Card */}
              <div className="hidden lg:block space-y-3">
                {errorMsg && (
                  <p className="text-[12.5px] font-medium text-red-600 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {isCustomQuote && <MessageCircle className="w-4 h-4" />}
                  <span>
                    {isCustomQuote
                      ? pick("Ajukan Penawaran via WhatsApp", "Request Group Charter")
                      : pick("Lanjut ke Data Peserta", "Request Group Charter")}
                  </span>
                </button>
              </div>

              <p className="text-[12.5px] text-[#5c6961] leading-relaxed">
                {isCustomQuote
                  ? pick(
                      "Tim kami akan mengirimkan penawaran resmi & ketersediaan armada HiAce dalam 24 jam via WhatsApp.",
                      "Our team will confirm HiAce availability and group quote within 24h via WhatsApp."
                    )
                  : pick(
                      `Termasuk base charter ${formatRupiah(activeOrigin.privatePackagePrice)} + ${extraCount} peserta tambahan.`,
                      `Includes ${formatRupiah(activeOrigin.privatePackagePrice)} base charter + ${extraCount} additional guest(s).`
                    )}
              </p>
            </aside>
          </form>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
