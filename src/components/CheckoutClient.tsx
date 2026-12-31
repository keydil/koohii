"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  FileImage,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { ShopCheckoutView } from "@/components/ShopCheckoutView";
import { formatRupiah } from "@/data/javanicaContent";
import { EVENT_BOOKING_STORAGE_KEY, EventBookingDraft } from "@/data/eventsData";
import {
  saveLocalTransaction,
  TransactionPaymentMethod,
  TransactionRecord,
} from "@/lib/transactions";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { useLanguage } from "@/components/LanguageContext";

interface BankAccount {
  id: string;
  bankName: string;
  shortCode: string;
  accountNumber: string;
  accountHolder: string;
  accentBg: string;
}

const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "bca",
    bankName: "Bank Central Asia (BCA)",
    shortCode: "BCA",
    accountNumber: process.env.NEXT_PUBLIC_BANK_BCA_NUMBER || "7770 155 889",
    accountHolder:
      process.env.NEXT_PUBLIC_BANK_ACCOUNT_HOLDER || "Javanica Coffee & Roastery",
    accentBg: "bg-[#00529c]",
  },
  {
    id: "mandiri",
    bankName: "Bank Mandiri",
    shortCode: "MANDIRI",
    accountNumber: process.env.NEXT_PUBLIC_BANK_MANDIRI_NUMBER || "130 00 1558890 1",
    accountHolder:
      process.env.NEXT_PUBLIC_BANK_ACCOUNT_HOLDER || "Javanica Coffee & Roastery",
    accentBg: "bg-[#003d79]",
  },
];

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const isEventMode = searchParams.get("type") === "event";
  if (!isEventMode) {
    return <ShopCheckoutView />;
  }
  return <EventCheckoutView />;
}

function EventCheckoutView() {
  const router = useRouter();
  const { pick } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [eventDraft, setEventDraft] = useState<EventBookingDraft | null>(null);
  const [eventLoaded, setEventLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(EVENT_BOOKING_STORAGE_KEY);
      if (raw) {
        setEventDraft(JSON.parse(raw) as EventBookingDraft);
      }
    } catch {
      setEventDraft(null);
    } finally {
      setEventLoaded(true);
    }
  }, []);

  // Customer Data (Event Booking)
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [pickupPoint, setPickupPoint] = useState("Javanica Roastery, Bandung (Jl. BKR 155)");
  const [eventNotes, setEventNotes] = useState("");

  // Payment Method (ONLY QRIS & Transfer Bank)
  const [paymentMethod, setPaymentMethod] = useState<TransactionPaymentMethod>("qris");
  const [selectedBankId, setSelectedBankId] = useState<string>(BANK_ACCOUNTS[0].id);

  // Payment Proof Upload
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofFileName, setProofFileName] = useState("");
  const [proofFileSize, setProofFileSize] = useState("");
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | null>(null);
  const [proofIsPdf, setProofIsPdf] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Submit & UI feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedBank =
    BANK_ACCOUNTS.find((b) => b.id === selectedBankId) || BANK_ACCOUNTS[0];

  const activeTotal = eventDraft?.totalPrice ?? 0;

  const handleEventParticipantsChange = (nextPax: number) => {
    setEventDraft((prev) => {
      if (!prev) return prev;
      const isPriv = prev.mode === "PRIVATE";
      const nextTotal = isPriv ? prev.unitPrice : prev.unitPrice * nextPax;
      const focusPart = prev.sessionFocus ? ` · ${prev.sessionFocus}` : "";
      const nextSubLabel =
        prev.bookingType === "post-harvest-processing"
          ? `OPEN Class · Level ${prev.level || "Basic"} · ${nextPax} ${pick("orang", nextPax > 1 ? "seats" : "seat")}`
          : isPriv
            ? `Private Charter (Max 3) · ${nextPax} ${pick("orang", nextPax > 1 ? "guests" : "guest")}${focusPart}`
            : `Open Trip (10 max) · ${nextPax} ${pick("orang", nextPax > 1 ? "guests" : "guest")}`;
      const nextPricingNote = isPriv
        ? pick("Paket Private (1–3 orang)", "Private group charter (1–3 guests)")
        : `${formatRupiah(prev.unitPrice)} × ${nextPax} ${pick("orang", nextPax > 1 ? "guests" : "guest")}`;

      const updated: EventBookingDraft = {
        ...prev,
        participants: nextPax,
        totalPrice: nextTotal,
        subLabel: nextSubLabel,
        pricingNote: nextPricingNote,
      };
      try {
        window.localStorage.setItem(EVENT_BOOKING_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleProofFile = (file: File | null | undefined) => {
    setUploadError(null);
    if (!file) return;

    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif",
      "application/pdf",
    ];
    if (!allowed.includes(file.type) && !file.type.startsWith("image/")) {
      setUploadError(
        pick(
          "Format file harus berupa gambar (JPG, PNG, WebP) atau PDF.",
          "File must be an image (JPG, PNG, WebP) or PDF."
        )
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError(
        pick(
          "Ukuran file maksimal 5 MB. Silakan kompres atau pilih screenshot lain.",
          "Maximum file size is 5 MB."
        )
      );
      return;
    }

    const sizeKB = Math.round(file.size / 1024);
    setProofFile(file);
    setProofFileName(file.name);
    setProofFileSize(sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`);
    const isPdf = file.type === "application/pdf";
    setProofIsPdf(isPdf);

    if (isPdf) {
      setProofPreviewUrl(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProofPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearProof = () => {
    setProofFile(null);
    setProofFileName("");
    setProofFileSize("");
    setProofPreviewUrl(null);
    setProofIsPdf(false);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !eventDraft) return;
    setFormError(null);

    if (!customerName.trim()) {
      setFormError(pick("Mohon isi nama lengkap.", "Please enter your full name."));
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 9) {
      setFormError(
        pick("Mohon isi nomor WhatsApp aktif yang valid.", "Please enter a valid WhatsApp number.")
      );
      return;
    }
    if (!proofFile) {
      setFormError(
        pick(
          "Mohon upload bukti pembayaran QRIS / Transfer Bank terlebih dahulu.",
          "Please upload your QRIS / Bank Transfer payment proof first."
        )
      );
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append(
        "payload",
        JSON.stringify({
          kind: "event",
          customerName: customerName.trim(),
          whatsapp: whatsapp.trim(),
          city: eventDraft.mode === "PRIVATE" ? pickupPoint : undefined,
          notes: eventNotes.trim() || undefined,
          items: [],
          eventDetails: eventDraft,
          subtotal: activeTotal,
          paymentMethod,
          selectedBank: paymentMethod === "bank_transfer" ? selectedBank.shortCode : undefined,
          senderName: customerName.trim(),
        })
      );
      formData.append("proof", proofFile);

      const res = await fetch("/api/transactions", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok || !data.transaction) {
        setFormError(
          data?.error ||
            pick(
              "Gagal mengirim transaksi. Silakan coba lagi.",
              "Failed to submit transaction. Please try again."
            )
        );
        setSubmitting(false);
        return;
      }

      const tx: TransactionRecord = {
        ...(data.transaction as TransactionRecord),
        proofUrl: data.transaction.proofUrl || proofPreviewUrl,
      };

      saveLocalTransaction(tx);

      try {
        window.localStorage.removeItem(EVENT_BOOKING_STORAGE_KEY);
      } catch {
        // ignore
      }

      trackInitiateCheckout({
        contentIds: [eventDraft.eventId || "javanica-event"],
        numItems: eventDraft.participants || 1,
        value: activeTotal,
      });

      router.push(`/transaksi/${encodeURIComponent(tx.orderCode)}`);
    } catch {
      setFormError(
        pick(
          "Koneksi terputus saat mengirim bukti bayar. Coba lagi sebentar.",
          "Network error while submitting payment proof. Please try again."
        )
      );
      setSubmitting(false);
    }
  };

  if (!eventLoaded) {
    return <div className="min-h-[60vh] bg-[#f9f7f2]" />;
  }

  if (!eventDraft) {
    return (
      <div className="bg-[#f9f7f2] min-h-[70vh]">
        <SubpageBanner title={pick("CHECKOUT", "CHECKOUT")} theme="silver" />
        <section className="py-12 lg:py-16">
          <div className="max-w-lg mx-auto px-4 text-center">
            <div className="rounded-2xl bg-white border border-[#e5ded0] p-8 sm:p-10">
              <div className="w-14 h-14 rounded-full bg-[#f5f1e8] text-[#2c4330] flex items-center justify-center mx-auto">
                <Calendar className="w-6 h-6" />
              </div>
              <h2 className="font-editorial mt-4 text-[22px] font-bold text-[#1e3122]">
                {pick("Belum ada event yang dipilih", "No event selected yet")}
              </h2>
              <p className="mt-2 text-[14px] text-[#5c6961]">
                {pick(
                  "Pilih program Coffee Origin Experience atau Post Harvest Processing dulu sebelum masuk modul transaksi.",
                  "Select Coffee Origin Experience or Post Harvest Processing before proceeding to checkout."
                )}
              </p>
              <Link
                href="/events"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#bd4800] hover:bg-[#a33e00] text-white font-bold text-[13.5px] uppercase tracking-[0.06em]"
              >
                <span>{pick("Pilih Event & Kelas", "Browse Events")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* EVENT CHECKOUT (STITCH EDITORIAL FLOW: GUEST INFO + PAYMENT & PROOF)       */
  /* -------------------------------------------------------------------------- */
  const isPrivate = eventDraft.mode === "PRIVATE";
    const isPostHarvest = eventDraft.bookingType === "post-harvest-processing";
    const backHref = isPostHarvest
      ? "/events/post-harvest-processing"
      : isPrivate
        ? "/events/coffee-origin-experience?mode=private"
        : "/events/coffee-origin-experience";
    const backLabel = isPostHarvest
      ? pick("Kembali ke Post-Harvest Program", "Back to Post-Harvest Program")
      : isPrivate
        ? pick("Kembali ke Private Trip", "Back to Private Trip")
        : pick("Kembali ke Program", "Back to Program");
    const eyebrow = isPostHarvest
      ? pick("PENDAFTARAN POST-HARVEST", "POST-HARVEST REGISTRATION")
      : isPrivate
        ? pick("PRIVATE CHARTER · DATA PESERTA", "PRIVATE CHARTER · GUEST DETAILS")
        : pick("DATA PESERTA", "GUEST DETAILS");
    const heading = isPostHarvest
      ? pick("Pesan Kursi Workshopmu", "Reserve Your Workshop Seat")
      : isPrivate
        ? pick("Lengkapi Reservasi Private", "Complete Your Private Reservation")
        : pick("Lengkapi Pendaftaranmu", "Complete Your Reservation");
    const subtitle = isPostHarvest
      ? pick(
          "Isi data peserta dan unggah bukti pembayaran di bawah ini. Tim roastery Javanica Bandung akan mengonfirmasi via WhatsApp.",
          "Complete your guest details and payment below. Our Bandung roastery team will verify your transfer and send lab prep notes via WhatsApp."
        )
      : isPrivate
        ? pick(
            "Isi data koordinator grup dan titik jemput di Bandung. Tarif grup berlaku untuk 1 hingga 3 peserta di tanggal pilihanmu.",
            "Enter your group lead details and Bandung pickup preference. Flat group rate covers 1 to 3 guests on your chosen date."
          )
        : pick(
            "Isi data peserta dan unggah bukti transfer atau QRIS di bawah ini. Tim Javanica Bandung akan mengonfirmasi via WhatsApp.",
            "Enter your contact details and upload your transfer or QRIS proof below. Our Bandung team will confirm via WhatsApp."
          );

    const maxSeats = isPrivate ? 3 : eventDraft.maxParticipants || 10;

    return (
      <div className="bg-[#f9f7f2] text-[#1e3122] min-h-[75vh]">
        {/* Editorial Page Header */}
        <section className="border-b border-[#e3dcd0]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-8 sm:pb-10">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#55635a] hover:text-[#1e3122] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </Link>

            <div className="mt-5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                {eyebrow}
              </span>
              <h1 className="font-editorial mt-1 text-[32px] sm:text-[44px] font-bold tracking-tight leading-[108%] text-[#1e3122]">
                {heading}
              </h1>
              <span className="mt-3 block h-[2px] w-10 bg-[#bd4800]" aria-hidden="true" />
              <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] text-[#55635a] leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Form + Sticky Summary Ledger */}
        <section className="py-10 sm:py-12 pb-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-12 items-start"
            >
              {/* MOBILE-ONLY COMPACT BOOKING SUMMARY AT TOP (Matches Stitch Mobile 1:1) */}
              <div className="lg:hidden rounded-md bg-white border border-[#dfd9cd] p-4 space-y-3">
                <div className="border-b border-[#ebe5d9] pb-3 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#bd4800] whitespace-nowrap">
                      {isPostHarvest
                        ? `${eventDraft.level || "Basic"} Level (10 max)`
                        : isPrivate
                          ? "Private Trip (Max 3)"
                          : "Open Trip (10 max)"}
                    </span>
                    <Link
                      href={backHref}
                      className="text-[11.5px] font-semibold text-[#bd4800] underline underline-offset-4 shrink-0"
                    >
                      {pick("Ubah", "Change")}
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="text-[15px] font-semibold text-[#1e3122]">
                      {isPostHarvest
                        ? "Post Harvest Processing (Open)"
                        : "Coffee Origin Experience"}
                    </span>
                    <span className="font-mono text-[12px] text-[#5c6961] tabular-nums">
                      {eventDraft.scheduledDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13px] text-[#5c6961] truncate">
                    {eventDraft.location} · {eventDraft.participants}{" "}
                    {isPostHarvest
                      ? pick("kursi", eventDraft.participants > 1 ? "seats" : "seat")
                      : pick("orang", eventDraft.participants > 1 ? "guests" : "guest")}
                  </span>
                  <span className="font-editorial text-[19px] font-bold text-[#1e3122] tabular-nums whitespace-nowrap shrink-0">
                    {formatRupiah(activeTotal)}
                  </span>
                </div>
              </div>

              {/* LEFT 7 COLS: Editorial Guest Form + Payment & Proof of Transfer */}
              <div className="space-y-11">
                {/* 1. Guest / Group Lead Information */}
                <div className="space-y-5">
                  <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122] lg:border-b lg:border-[#e3dcd0] lg:pb-3">
                    {isPrivate
                      ? pick("Informasi Koordinator Grup", "Group Lead Information")
                      : pick("Informasi Peserta", "Guest Information")}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                        {pick("NAMA LENGKAP", "FULL NAME")} <span className="text-[#bd4800]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={pick("Masukkan nama lengkapmu", "Enter your full name")}
                        className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                        {pick("NOMOR WHATSAPP", "WHATSAPP NUMBER")}{" "}
                        <span className="text-[#bd4800]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+62 812-xxxx-xxxx"
                        className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 font-mono text-[13.5px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                        {isPrivate
                          ? pick("JUMLAH PESERTA (MAX 3)", "GROUP SIZE (MAX 3)")
                          : isPostHarvest
                            ? pick("JUMLAH KURSI", "NUMBER OF SEATS")
                            : pick("JUMLAH PESERTA", "NUMBER OF GUESTS")}
                      </label>
                      <div className="relative">
                        <select
                          value={eventDraft.participants}
                          onChange={(e) => handleEventParticipantsChange(Number(e.target.value))}
                          className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[14px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                        >
                          {Array.from({ length: maxSeats }, (_, idx) => idx + 1).map((n) => (
                            <option key={n} value={n}>
                              {isPrivate
                                ? `${n} ${pick("Peserta (Grup Private)", n > 1 ? "Guests (Private Group)" : "Guest (Private Group)")}`
                                : isPostHarvest
                                  ? `${n} ${pick("Kursi", n > 1 ? "Seats" : "Seat")}`
                                  : `${n} ${pick("Peserta", n > 1 ? "Guests" : "Guest")}`}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    {isPrivate && (
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                          {pick("TITIK JEMPUT BANDUNG", "BANDUNG PICKUP POINT")}
                        </label>
                        <div className="relative">
                          <select
                            value={pickupPoint}
                            onChange={(e) => setPickupPoint(e.target.value)}
                            className="w-full appearance-none rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 pr-9 text-[14px] font-medium leading-snug text-[#1e3122] focus:outline-none focus:border-[#2c4330] cursor-pointer"
                          >
                            <option value="Javanica Roastery, Bandung (Jl. BKR 155)">
                              {pick(
                                "Javanica Roastery, Bandung (Jl. BKR 155)",
                                "Javanica Roastery, Bandung (Jl. BKR 155)"
                              )}
                            </option>
                            <option value="Hotel / Alamat di Kota Bandung">
                              {pick("Hotel / Alamat di Kota Bandung", "Hotel / Address in Bandung")}
                            </option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#55635a] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                    )}

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] mb-1.5">
                        {isPrivate
                          ? pick(
                              "ALAMAT JEMPUT, PANTANGAN MAKAN, ATAU CATATAN (OPSIONAL)",
                              "PICKUP ADDRESS, DIETARY NOTES, OR FOCUS (OPTIONAL)"
                            )
                          : isPostHarvest
                            ? pick(
                                "LATAR BELAKANG KOPI ATAU CATATAN MAKAN (OPSIONAL)",
                                "EXPERIENCE BACKGROUND OR DIETARY NOTES (OPTIONAL)"
                              )
                            : pick(
                                "CATATAN MAKANAN ATAU PERMINTAAN KHUSUS (OPSIONAL)",
                                "DIETARY NOTES OR SPECIAL REQUESTS (OPTIONAL)"
                              )}
                      </label>
                      <textarea
                        rows={3}
                        value={eventNotes}
                        onChange={(e) => setEventNotes(e.target.value)}
                        placeholder={
                          isPrivate
                            ? pick(
                                "Nama hotel di Bandung untuk penjemputan, menu vegetarian, atau fokus cupping...",
                                "Hotel name in Bandung for pickup, vegetarian lunch preference, or cupping requests..."
                              )
                            : isPostHarvest
                              ? pick(
                                  "Home brewer / barista / prosesor kebun, atau alergi makanan...",
                                  "Home brewer / barista / farm processor, or lunch allergies..."
                                )
                              : pick(
                                  "Preferensi makan siang vegetarian, alergi makanan, atau catatan lainnya...",
                                  "Vegetarian lunch preference, food allergies, or pickup notes..."
                                )
                        }
                        className="w-full rounded-[6px] border border-[#cfc9bd] bg-white px-3.5 py-2.5 text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330] resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Payment & Proof of Transfer */}
                <div className="space-y-4">
                  <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122] lg:border-b lg:border-[#e3dcd0] lg:pb-3">
                    {pick("Pembayaran & Bukti Transfer", "Payment & Proof of Transfer")}
                  </h2>

                  {/* Stacked Radio Cards: Bank Transfer & QRIS */}
                  <div className="space-y-2.5">
                    <label
                      onClick={() => setPaymentMethod("bank_transfer")}
                      className={[
                        "flex items-start gap-3.5 p-4 rounded-[6px] border bg-white cursor-pointer transition-colors",
                        paymentMethod === "bank_transfer"
                          ? "border-[#345039] ring-1 ring-[#345039]"
                          : "border-[#d8d2c6] hover:border-[#9ea59d]",
                      ].join(" ")}
                    >
                      <input
                        type="radio"
                        name="event-payment-method"
                        checked={paymentMethod === "bank_transfer"}
                        onChange={() => setPaymentMethod("bank_transfer")}
                        className="mt-1 accent-[#345039]"
                      />
                      <div>
                        <span className="block text-[14.5px] font-semibold text-[#1e3122]">
                          {pick("Transfer Bank (BCA / Mandiri)", "Bank Transfer (BCA / Mandiri)")}
                        </span>
                        <span className="block text-[13px] text-[#5c6961] mt-0.5">
                          {pick(
                            "Transfer langsung ke rekening resmi Javanica lalu unggah bukti bayar di bawah.",
                            "Transfer directly to our Javanica account and upload your receipt below."
                          )}
                        </span>
                      </div>
                    </label>

                    <label
                      onClick={() => setPaymentMethod("qris")}
                      className={[
                        "flex items-start gap-3.5 p-4 rounded-[6px] border bg-white cursor-pointer transition-colors",
                        paymentMethod === "qris"
                          ? "border-[#345039] ring-1 ring-[#345039]"
                          : "border-[#d8d2c6] hover:border-[#9ea59d]",
                      ].join(" ")}
                    >
                      <input
                        type="radio"
                        name="event-payment-method"
                        checked={paymentMethod === "qris"}
                        onChange={() => setPaymentMethod("qris")}
                        className="mt-1 accent-[#345039]"
                      />
                      <div>
                        <span className="block text-[14.5px] font-semibold text-[#1e3122]">
                          {pick("QRIS Instant", "QRIS Instant Invoice")}
                        </span>
                        <span className="block text-[13px] text-[#5c6961] mt-0.5">
                          {pick(
                            "Scan kode QRIS Javanica Bandung lalu lampirkan screenshot konfirmasi pembayaran.",
                            "Scan our Javanica Bandung QRIS code and attach your payment confirmation."
                          )}
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Active Payment Destination Panel */}
                  {paymentMethod === "bank_transfer" ? (
                    <div className="rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e3dcd0] pb-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800]">
                          {pick("REKENING TUJUAN", "TRANSFER DESTINATION")}
                        </span>
                        <div className="inline-flex items-center gap-1.5">
                          {BANK_ACCOUNTS.map((bank) => {
                            const active = selectedBank.id === bank.id;
                            return (
                              <button
                                key={bank.id}
                                type="button"
                                onClick={() => setSelectedBankId(bank.id)}
                                className={[
                                  "px-2.5 py-1 rounded-[4px] text-[11.5px] font-bold transition-colors cursor-pointer",
                                  active
                                    ? "bg-[#345039] text-white"
                                    : "bg-white border border-[#d8d2c6] text-[#55635a] hover:text-[#1e3122]",
                                ].join(" ")}
                              >
                                {bank.shortCode}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <span className="block font-mono text-[20px] sm:text-[22px] font-semibold text-[#1e3122] tabular-nums tracking-tight">
                            {selectedBank.accountNumber}
                          </span>
                          <span className="block text-[13px] text-[#5c6961]">
                            {selectedBank.bankName} · a.n. {selectedBank.accountHolder}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              selectedBank.accountNumber.replace(/\s+/g, ""),
                              `evt-bank-${selectedBank.id}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[#cfc9bd] bg-white hover:border-[#345039] text-[12.5px] font-semibold text-[#1e3122] transition-colors cursor-pointer w-fit"
                        >
                          {copiedKey === `evt-bank-${selectedBank.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2f6f44]" />
                              <span>{pick("Tersalin", "Copied")}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{pick("Salin Rekening", "Copy Account")}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <div className="w-32 h-32 shrink-0 rounded-[6px] bg-white border border-[#dfd9cd] p-2 flex items-center justify-center">
                        {process.env.NEXT_PUBLIC_QRIS_IMAGE_URL ? (
                          <img
                            src={process.env.NEXT_PUBLIC_QRIS_IMAGE_URL}
                            alt="QRIS Javanica Coffee & Roastery"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <svg
                            viewBox="0 0 120 120"
                            className="w-full h-full text-[#1e3122]"
                            fill="currentColor"
                            aria-label="QRIS Javanica Coffee & Roastery"
                          >
                            <rect x="6" y="6" width="32" height="32" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                            <rect x="15" y="15" width="14" height="14" rx="1" />
                            <rect x="82" y="6" width="32" height="32" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                            <rect x="91" y="15" width="14" height="14" rx="1" />
                            <rect x="6" y="82" width="32" height="32" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                            <rect x="15" y="91" width="14" height="14" rx="1" />
                            <rect x="46" y="8" width="8" height="8" />
                            <rect x="60" y="8" width="8" height="8" />
                            <rect x="46" y="22" width="14" height="8" />
                            <rect x="66" y="22" width="8" height="14" />
                            <rect x="8" y="46" width="14" height="8" />
                            <rect x="28" y="46" width="8" height="14" />
                            <rect x="8" y="62" width="8" height="12" />
                            <rect x="22" y="66" width="14" height="8" />
                            <rect x="44" y="44" width="32" height="32" rx="4" fill="#2c4330" />
                            <text x="60" y="64" textAnchor="middle" fill="#ff7f33" fontSize="12" fontWeight="800" fontFamily="sans-serif">QRIS</text>
                            <rect x="84" y="46" width="8" height="14" />
                            <rect x="98" y="46" width="14" height="8" />
                            <rect x="98" y="60" width="14" height="14" />
                            <rect x="46" y="84" width="14" height="8" />
                            <rect x="66" y="84" width="10" height="10" />
                            <rect x="84" y="82" width="14" height="14" />
                            <rect x="104" y="82" width="8" height="14" />
                            <rect x="46" y="100" width="8" height="12" />
                            <rect x="60" y="102" width="18" height="10" />
                            <rect x="86" y="102" width="26" height="10" />
                          </svg>
                        )}
                      </div>
                      <div className="space-y-1 min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800]">
                          QRIS MERCHANT · BANDUNG
                        </span>
                        <span className="block text-[15px] font-semibold text-[#1e3122]">
                          Javanica Coffee &amp; Roastery
                        </span>
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <span className="font-mono text-[13px] font-semibold text-[#1e3122] tabular-nums">
                            {formatRupiah(activeTotal)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(String(activeTotal), "evt-qris-amount")}
                            className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#bd4800] hover:underline cursor-pointer"
                          >
                            {copiedKey === "evt-qris-amount"
                              ? pick("Tersalin ✓", "Copied ✓")
                              : pick("Salin nominal", "Copy amount")}
                          </button>
                        </div>
                        <p className="text-[12.5px] text-[#5c6961] leading-relaxed pt-0.5">
                          {pick(
                            "Scan lewat GoPay, OVO, DANA, ShopeePay, atau M-Banking, lalu unggah bukti bayar di bawah.",
                            "Scan with GoPay, OVO, DANA, ShopeePay, or any mobile banking app, then upload your receipt below."
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Compact Horizontal Upload Proof of Payment Dropzone */}
                  <div className="pt-1 space-y-1.5">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961]">
                      {pick("UNGGAH BUKTI PEMBAYARAN", "UPLOAD PROOF OF PAYMENT")}{" "}
                      <span className="text-[#bd4800]">*</span>
                    </span>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleProofFile(e.target.files?.[0])}
                      className="hidden"
                    />

                    {!proofFileName ? (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleProofFile(e.dataTransfer.files?.[0]);
                        }}
                        className="flex items-center justify-between gap-4 p-4 rounded-[6px] border border-dashed border-[#c5bfb3] hover:border-[#345039] bg-white cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <Upload className="w-5 h-5 text-[#bd4800] shrink-0" />
                          <div className="min-w-0">
                            <span className="block text-[14px] font-semibold text-[#1e3122] truncate">
                              {pick(
                                "Pilih bukti transfer (JPG, PNG, atau PDF)",
                                "Choose transfer receipt (JPG, PNG, or PDF)"
                              )}
                            </span>
                            <span className="block text-[12.5px] text-[#5c6961]">
                              {pick(
                                "Screenshot M-Banking / QRIS atau struk ATM · Maks. 5 MB",
                                "Mobile banking screenshot or ATM receipt · Max 5 MB"
                              )}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 px-3 py-1.5 rounded-[6px] border border-[#cfc9bd] bg-[#f4f1ea] text-[12px] font-semibold text-[#1e3122]">
                          {pick("Pilih File", "Browse")}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3.5 p-3.5 rounded-[6px] border border-[#345039] bg-[#f4f7f4]">
                        <div className="flex items-center gap-3.5 min-w-0">
                          {proofPreviewUrl ? (
                            <img
                              src={proofPreviewUrl}
                              alt="Preview bukti bayar"
                              className="w-12 h-12 rounded-[4px] object-cover border border-[#d8d2c6] bg-white shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-[4px] bg-white border border-[#d8d2c6] flex items-center justify-center text-[#345039] shrink-0">
                              <FileImage className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <span className="block text-[14px] font-semibold text-[#1e3122] truncate">
                              {proofFileName}
                            </span>
                            <span className="block text-[12px] text-[#2f6f44] font-medium">
                              {pick("Terlampir", "Attached")} · {proofFileSize} ·{" "}
                              {pick("Siap dikirim", "Ready to submit")}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-2.5 py-1.5 rounded-[6px] border border-[#cfc9bd] bg-white text-[12px] font-semibold text-[#1e3122] hover:border-[#345039] cursor-pointer"
                          >
                            {pick("Ganti", "Replace")}
                          </button>
                          <button
                            type="button"
                            onClick={clearProof}
                            aria-label="Remove proof"
                            className="p-1.5 rounded-[6px] text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {uploadError && (
                      <p className="text-[12.5px] font-medium text-red-600 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{uploadError}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* MOBILE-ONLY SUBMIT CTA AT BOTTOM OF FORM (Matches Stitch Mobile 1:1) */}
                <div className="lg:hidden space-y-3 pt-1">
                  {formError && (
                    <div className="rounded-[6px] bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{pick("Mengirim bukti bayar...", "Submitting proof...")}</span>
                      </>
                    ) : (
                      <span>
                        {isPrivate
                          ? pick("Konfirmasi Private Charter", "Confirm Private Reservation")
                          : pick("Konfirmasi Pendaftaran", "Confirm Reservation")}
                      </span>
                    )}
                  </button>

                  <p className="text-[12.5px] text-[#5c6961] leading-relaxed">
                    {isPostHarvest
                      ? pick(
                          "Tim Javanica Bandung akan memverifikasi bukti transfermu dan mengirim panduan persiapan kelas via WhatsApp.",
                          "Our Bandung team will verify your transfer receipt and send your workshop prep notes via WhatsApp."
                        )
                      : isPrivate
                        ? pick(
                            "Tim Javanica Bandung akan memverifikasi bukti bayar dan memastikan ketersediaan kebun via WhatsApp.",
                            "Our Bandung team will verify your transfer receipt and confirm farm availability via WhatsApp."
                          )
                        : pick(
                            "Tim Javanica Bandung akan memverifikasi bukti transfermu dan mengirim briefing perjalanan via WhatsApp.",
                            "Our Bandung team will verify your transfer receipt and send your trip briefing via WhatsApp."
                          )}
                  </p>
                </div>
              </div>

              {/* RIGHT 5 COLS (DESKTOP): Sticky Booking Summary Ledger */}
              <aside className="hidden lg:block lg:sticky lg:top-[116px] rounded-md bg-white border border-[#dfd9cd] p-5 sm:p-6 space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-[#ebe5d9] pb-4">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800] mb-1">
                      {isPrivate
                        ? pick("RINGKASAN PRIVATE CHARTER", "PRIVATE CHARTER SUMMARY")
                        : pick("RINGKASAN PENDAFTARAN", "BOOKING SUMMARY")}
                    </span>
                    <span className="font-editorial block text-[20px] sm:text-[22px] font-bold text-[#1e3122] leading-snug">
                      {isPostHarvest
                        ? "Post Harvest Processing (Open)"
                        : "Coffee Origin Experience"}
                    </span>
                  </div>
                  <Link
                    href={backHref}
                    className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#bd4800] hover:text-[#1e3122] underline underline-offset-4 shrink-0 pt-0.5"
                  >
                    {pick("Ubah", "Change")}
                  </Link>
                </div>

                <dl className="space-y-3 border-b border-[#ebe5d9] pb-4 text-[13.5px]">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] shrink-0">
                      {isPostHarvest ? "LEVEL" : "FORMAT"}
                    </dt>
                    <dd className="text-[#1e3122] font-medium text-right">
                      {isPostHarvest
                        ? `${eventDraft.level || "Basic"} Level (10 max)`
                        : isPrivate
                          ? `Private Trip (Max 3) · ${eventDraft.participants} ${pick("orang", eventDraft.participants > 1 ? "guests" : "guest")}`
                          : `Open Trip (10 max)`}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] shrink-0">
                      {pick("TANGGAL", "DATE")}
                    </dt>
                    <dd className="font-mono text-[13px] text-[#1e3122] text-right tabular-nums">
                      {eventDraft.scheduledDate}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] shrink-0">
                      {isPostHarvest ? pick("LOKASI", "LOCATION") : pick("DESTINASI", "DESTINATION")}
                    </dt>
                    <dd className="text-[#1e3122] font-medium text-right">
                      {eventDraft.location}
                    </dd>
                  </div>
                  {eventDraft.sessionFocus && (
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] shrink-0">
                        {pick("FOKUS", "FOCUS")}
                      </dt>
                      <dd className="text-[#1e3122] font-medium text-right">
                        {eventDraft.sessionFocus}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961] shrink-0">
                      {pick("TARIF", "RATE")}
                    </dt>
                    <dd className="font-mono text-[13px] text-[#1e3122] text-right tabular-nums">
                      {isPrivate
                        ? `${formatRupiah(eventDraft.unitPrice)} / ${pick("grup", "group")}`
                        : `${formatRupiah(eventDraft.unitPrice)} × ${eventDraft.participants}`}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[14.5px] font-semibold text-[#1e3122]">
                    {pick("Total Bayar", "Total Due")}
                  </span>
                  <span className="font-editorial text-[26px] sm:text-[28px] font-bold text-[#1e3122] tabular-nums leading-none">
                    {formatRupiah(activeTotal)}
                  </span>
                </div>

                {formError && (
                  <div className="rounded-[6px] bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{pick("Mengirim bukti bayar...", "Submitting proof...")}</span>
                    </>
                  ) : (
                    <span>
                      {isPrivate
                        ? pick("Konfirmasi Private Charter", "Confirm Private Reservation")
                        : pick("Konfirmasi Pendaftaran", "Confirm Reservation")}
                    </span>
                  )}
                </button>

                <p className="text-[12.5px] text-[#5c6961] leading-relaxed">
                  {isPostHarvest
                    ? pick(
                        "Tim Javanica Bandung akan memverifikasi bukti transfermu dan mengirim panduan persiapan kelas via WhatsApp.",
                        "Our Bandung team will verify your transfer receipt and send your workshop prep notes via WhatsApp."
                      )
                    : isPrivate
                      ? pick(
                          "Tim Javanica Bandung akan memverifikasi bukti bayar dan memastikan ketersediaan kebun via WhatsApp.",
                          "Our Bandung team will verify your transfer receipt and confirm farm availability via WhatsApp."
                        )
                      : pick(
                          "Tim Javanica Bandung akan memverifikasi bukti transfermu dan mengirim briefing perjalanan via WhatsApp.",
                          "Our Bandung team will verify your transfer receipt and send your trip briefing via WhatsApp."
                        )}
                </p>
              </aside>
            </form>
          </div>
        </section>
      </div>
    );
  }

