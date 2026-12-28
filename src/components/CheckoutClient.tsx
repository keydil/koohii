"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  FileImage,
  Loader2,
  MapPin,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { useCart } from "@/components/CartContext";
import { formatRupiah } from "@/data/javanicaContent";
import { EVENT_BOOKING_STORAGE_KEY, EventBookingDraft } from "@/data/eventsData";
import {
  saveLocalTransaction,
  TransactionDeliveryMethod,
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

function QrisVisualBox() {
  const customQrisUrl = process.env.NEXT_PUBLIC_QRIS_IMAGE_URL;

  if (customQrisUrl) {
    return (
      <div className="w-48 h-48 sm:w-52 sm:h-52 rounded-xl overflow-hidden bg-white border border-[#e5ded0] p-2 mx-auto">
        <img
          src={customQrisUrl}
          alt="QRIS Javanica Coffee & Roastery"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="w-48 h-48 sm:w-52 sm:h-52 rounded-xl bg-white border border-[#e5ded0] p-3.5 mx-auto flex flex-col items-center justify-center shadow-xs">
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full text-[#1e3122]"
        fill="currentColor"
        aria-label="QRIS Javanica Coffee & Roastery"
      >
        <rect x="6" y="6" width="32" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
        <rect x="15" y="15" width="14" height="14" rx="1.5" />
        <rect x="82" y="6" width="32" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
        <rect x="91" y="15" width="14" height="14" rx="1.5" />
        <rect x="6" y="82" width="32" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
        <rect x="15" y="91" width="14" height="14" rx="1.5" />
        <rect x="46" y="8" width="8" height="8" rx="1" />
        <rect x="60" y="8" width="8" height="8" rx="1" />
        <rect x="46" y="22" width="14" height="8" rx="1" />
        <rect x="66" y="22" width="8" height="14" rx="1" />
        <rect x="8" y="46" width="14" height="8" rx="1" />
        <rect x="28" y="46" width="8" height="14" rx="1" />
        <rect x="8" y="62" width="8" height="12" rx="1" />
        <rect x="22" y="66" width="14" height="8" rx="1" />
        <rect x="44" y="44" width="32" height="32" rx="6" fill="#2c4330" />
        <text
          x="60"
          y="64"
          textAnchor="middle"
          fill="#ff7f33"
          fontSize="12"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          QRIS
        </text>
        <rect x="84" y="46" width="8" height="14" rx="1" />
        <rect x="98" y="46" width="14" height="8" rx="1" />
        <rect x="98" y="60" width="14" height="14" rx="1" />
        <rect x="46" y="84" width="14" height="8" rx="1" />
        <rect x="66" y="84" width="10" height="10" rx="1" />
        <rect x="84" y="82" width="14" height="14" rx="1" />
        <rect x="104" y="82" width="8" height="14" rx="1" />
        <rect x="46" y="100" width="8" height="12" rx="1" />
        <rect x="60" y="102" width="18" height="10" rx="1" />
        <rect x="86" y="102" width="26" height="10" rx="1" />
      </svg>
    </div>
  );
}

export function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEventMode = searchParams.get("type") === "event";
  const { items, totalCount, subtotal: cartSubtotal, clearBag } = useCart();
  const { pick } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [eventDraft, setEventDraft] = useState<EventBookingDraft | null>(null);
  const [eventLoaded, setEventLoaded] = useState(!isEventMode);

  useEffect(() => {
    if (!isEventMode) {
      setEventLoaded(true);
      return;
    }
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
  }, [isEventMode]);

  // Customer Data
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [delivery, setDelivery] = useState<TransactionDeliveryMethod>("pickup");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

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

  const activeTotal = isEventMode ? eventDraft?.totalPrice ?? 0 : cartSubtotal;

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
    if (submitting) return;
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
    if (!isEventMode && delivery !== "pickup" && (!city.trim() || !address.trim())) {
      setFormError(
        pick(
          "Mohon lengkapi kota/kecamatan dan alamat pengiriman.",
          "Please fill in your city/district and full delivery address."
        )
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
          kind: isEventMode ? "event" : "shop",
          customerName: customerName.trim(),
          whatsapp: whatsapp.trim(),
          deliveryMethod: isEventMode ? undefined : delivery,
          city: city.trim() || undefined,
          address: address.trim() || undefined,
          items: isEventMode ? [] : items,
          eventDetails: isEventMode ? eventDraft : null,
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
        // Preserve local preview image when Supabase Storage isn't configured yet
        proofUrl: data.transaction.proofUrl || proofPreviewUrl,
      };

      saveLocalTransaction(tx);

      if (isEventMode) {
        try {
          window.localStorage.removeItem(EVENT_BOOKING_STORAGE_KEY);
        } catch {
          // ignore
        }
      } else {
        clearBag();
      }

      trackInitiateCheckout({
        contentIds: isEventMode
          ? [eventDraft?.eventId || "javanica-event"]
          : items.map((i) => i.id),
        numItems: isEventMode ? eventDraft?.participants || 1 : totalCount,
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

  /* -------------------------------------------------------------------------- */
  /* EMPTY GUARD (EVENT OR SHOP)                                                */
  /* -------------------------------------------------------------------------- */
  if (!eventLoaded) {
    return <div className="min-h-[60vh] bg-[#f9f7f2]" />;
  }

  if ((isEventMode && !eventDraft) || (!isEventMode && items.length === 0)) {
    return (
      <div className="bg-[#f9f7f2] min-h-[70vh]">
        <SubpageBanner title={pick("CHECKOUT", "CHECKOUT")} theme="silver" />
        <section className="py-12 lg:py-16">
          <div className="max-w-lg mx-auto px-4 text-center">
            <div className="rounded-2xl bg-white border border-[#e5ded0] p-8 sm:p-10">
              <div className="w-14 h-14 rounded-full bg-[#f5f1e8] text-[#2c4330] flex items-center justify-center mx-auto">
                {isEventMode ? <Calendar className="w-6 h-6" /> : <ShoppingBag className="w-6 h-6" />}
              </div>
              <h2 className="mt-4 text-[22px] font-bold text-[#1e3122]">
                {isEventMode
                  ? pick("Belum ada event yang dipilih", "No event selected yet")
                  : pick("Keranjang masih kosong", "Your cart is empty")}
              </h2>
              <p className="mt-2 text-[14px] text-[#5c6961]">
                {isEventMode
                  ? pick(
                      "Pilih program Coffee Origin Experience atau Post Harvest Processing dulu sebelum masuk modul transaksi.",
                      "Select Coffee Origin Experience or Post Harvest Processing before proceeding to checkout."
                    )
                  : pick(
                      "Pilih biji kopi terlebih dahulu sebelum melanjutkan ke modul transaksi.",
                      "Add coffee beans to your cart before proceeding to checkout."
                    )}
              </p>
              <Link
                href={isEventMode ? "/events" : "/shop"}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[13.5px] uppercase tracking-[0.06em]"
              >
                <span>
                  {isEventMode
                    ? pick("Pilih Event & Kelas", "Browse Events")
                    : pick("Pilih Biji Kopi", "Browse Coffee")}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* MAIN TRANSACTION MODULE (3 NUMBERED STEPS + STICKY SUMMARY)                */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="bg-[#f9f7f2] min-h-[75vh]">
      <SubpageBanner
        title={isEventMode ? pick("TRANSAKSI EVENT", "EVENT CHECKOUT") : pick("CHECKOUT", "CHECKOUT")}
        theme="silver"
      />

      <section className="py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href={
                isEventMode
                  ? eventDraft
                    ? `/events/${eventDraft.bookingType}`
                    : "/events"
                  : "/keranjang"
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#e5ded0] hover:border-[#2c4330]/40 text-[12.5px] font-semibold text-[#2c4330] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {isEventMode
                  ? pick("Kembali ke Detail Event", "Back to Event Detail")
                  : pick("Kembali ke Keranjang", "Back to Cart")}
              </span>
            </Link>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-6 lg:gap-8 items-start"
          >
            {/* LEFT COLUMN: 3 Numbered Transaction Cards */}
            <div className="space-y-5">
              {/* STEP 1: DATA KONSUMEN */}
              <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6">
                <div className="flex items-center gap-3 pb-4 border-b border-[#efe9dc]">
                  <span className="w-7 h-7 rounded-full bg-[#2c4330] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h2 className="text-[16px] sm:text-[17px] font-bold text-[#1e3122]">
                    {isEventMode
                      ? pick("Data Konsumen / Peserta", "Participant / Customer Data")
                      : pick("Data Konsumen & Pengiriman", "Customer Details & Delivery")}
                  </h2>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#2c4330] mb-1.5">
                        {pick("Nama Lengkap", "Full Name")} <span className="text-[#ff6002]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={pick("Contoh: Budi Santoso", "e.g. Budi Santoso")}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#dcd5c9] bg-white text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330]"
                      />
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#2c4330] mb-1.5">
                        {pick("Nomor WhatsApp", "WhatsApp Number")}{" "}
                        <span className="text-[#ff6002]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#dcd5c9] bg-white text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330]"
                      />
                    </div>
                  </div>

                  {isEventMode && (
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#2c4330] mb-1.5">
                        {pick("Asal Kota / Instansi", "City / Organization")}{" "}
                        <span className="text-[#8a948e] font-normal">
                          ({pick("opsional", "optional")})
                        </span>
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={pick("Contoh: Bandung / Kedai Kopi", "e.g. Bandung / Cafe")}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#dcd5c9] bg-white text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330]"
                      />
                    </div>
                  )}

                  {isEventMode && eventDraft ? (
                    <div className="rounded-xl bg-[#f7f4ee] border border-[#e8e1d3] p-4 space-y-2 text-[13px]">
                      <div className="flex items-start gap-2.5 text-[#1e3122]">
                        <Calendar className="w-4 h-4 text-[#ff6002] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">{pick("Jadwal Pelaksanaan:", "Schedule:")}</span>{" "}
                          {eventDraft.scheduledDate}
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#3d4741]">
                        <MapPin className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                        <span>{eventDraft.location}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#3d4741]">
                        <Users className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                        <span>{eventDraft.subLabel}</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="pt-1">
                        <span className="block text-[12.5px] font-semibold text-[#2c4330] mb-2">
                          {pick("Metode Pengambilan / Kirim", "Delivery Method")}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {(
                            [
                              {
                                id: "pickup" as TransactionDeliveryMethod,
                                title: pick("Ambil di Toko", "Store Pickup"),
                                sub: pick("Jl. BKR 155 · Gratis", "Jl. BKR 155 · Free"),
                              },
                              {
                                id: "instant" as TransactionDeliveryMethod,
                                title: pick("Kurir Instan", "Instant Courier"),
                                sub: pick("Area Kota Bandung", "Bandung City Area"),
                              },
                              {
                                id: "ekspedisi" as TransactionDeliveryMethod,
                                title: pick("Ekspedisi", "Courier Shipping"),
                                sub: pick("JNE / J&T / Paxel", "Nationwide Delivery"),
                              },
                            ]
                          ).map((opt) => {
                            const active = delivery === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setDelivery(opt.id)}
                                className={[
                                  "rounded-xl p-3 border text-left transition-all cursor-pointer",
                                  active
                                    ? "border-[#2c4330] bg-[#f4f7f4] ring-1 ring-[#2c4330]"
                                    : "border-[#dfd8cb] bg-white hover:border-[#2c4330]/45",
                                ].join(" ")}
                              >
                                <span className="block text-[13.5px] font-bold text-[#1e3122]">
                                  {opt.title}
                                </span>
                                <span className="block text-[11.5px] text-[#6d7871] mt-0.5">
                                  {opt.sub}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {delivery === "pickup" ? (
                        <div className="rounded-xl bg-[#f7f4ee] border border-[#e8e1d3] px-4 py-3 flex items-start gap-2.5 text-[13px] text-[#3d4741]">
                          <MapPin className="w-4 h-4 text-[#ff6002] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#1e3122]">Javanica Coffee &amp; Roastery</strong> —{" "}
                            Jl. BKR No. 155, Cigereleng, Bandung (Senin–Sabtu, 09.00–17.00 WIB).
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3.5 pt-1">
                          <div>
                            <label className="block text-[12.5px] font-semibold text-[#2c4330] mb-1.5">
                              {pick("Kecamatan & Kota", "District & City")}{" "}
                              <span className="text-[#ff6002]">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              placeholder={pick(
                                "Contoh: Coblong, Kota Bandung",
                                "e.g. Coblong, Bandung"
                              )}
                              className="w-full h-11 px-3.5 rounded-xl border border-[#dcd5c9] bg-white text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330]"
                            />
                          </div>

                          <div>
                            <label className="block text-[12.5px] font-semibold text-[#2c4330] mb-1.5">
                              {pick("Alamat Lengkap & Patokan", "Full Address & Landmark")}{" "}
                              <span className="text-[#ff6002]">*</span>
                            </label>
                            <textarea
                              rows={2}
                              required
                              value={address}
                              onChange={(e) => setAddress(e.target.value)}
                              placeholder={pick(
                                "Nama jalan, nomor rumah, RT/RW, patokan...",
                                "Street name, house number, landmark..."
                              )}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#dcd5c9] bg-white text-[14px] text-[#1e3122] placeholder:text-[#929c96] focus:outline-none focus:border-[#2c4330] resize-none"
                            />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* STEP 2: METODE PEMBAYARAN (HANYA QRIS & TRANSFER BANK) */}
              <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6">
                <div className="flex items-center gap-3 pb-4 border-b border-[#efe9dc]">
                  <span className="w-7 h-7 rounded-full bg-[#2c4330] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <h2 className="text-[16px] sm:text-[17px] font-bold text-[#1e3122]">
                      {pick("Metode Pembayaran", "Payment Method")}
                    </h2>
                    <p className="text-[12px] text-[#6d7871]">
                      {pick(
                        "Tersedia pembayaran melalui QRIS dan Transfer Bank",
                        "Available via QRIS and Bank Transfer"
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("qris")}
                    className={[
                      "rounded-xl p-4 border text-left transition-all cursor-pointer flex items-start gap-3",
                      paymentMethod === "qris"
                        ? "border-[#2c4330] bg-[#f4f7f4] ring-1 ring-[#2c4330]"
                        : "border-[#dfd8cb] bg-white hover:border-[#2c4330]/45",
                    ].join(" ")}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        paymentMethod === "qris"
                          ? "bg-[#2c4330] text-white"
                          : "bg-[#f5f1e8] text-[#2c4330]"
                      }`}
                    >
                      <QrCode className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="block text-[14.5px] font-bold text-[#1e3122]">QRIS</span>
                      <span className="block text-[12px] text-[#6d7871] mt-0.5">
                        GoPay, OVO, DANA, ShopeePay, M-Banking
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank_transfer")}
                    className={[
                      "rounded-xl p-4 border text-left transition-all cursor-pointer flex items-start gap-3",
                      paymentMethod === "bank_transfer"
                        ? "border-[#2c4330] bg-[#f4f7f4] ring-1 ring-[#2c4330]"
                        : "border-[#dfd8cb] bg-white hover:border-[#2c4330]/45",
                    ].join(" ")}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        paymentMethod === "bank_transfer"
                          ? "bg-[#2c4330] text-white"
                          : "bg-[#f5f1e8] text-[#2c4330]"
                      }`}
                    >
                      <Building2 className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="block text-[14.5px] font-bold text-[#1e3122]">
                        {pick("Transfer Bank", "Bank Transfer")}
                      </span>
                      <span className="block text-[12px] text-[#6d7871] mt-0.5">
                        BCA / Mandiri · Verifikasi manual
                      </span>
                    </div>
                  </button>
                </div>

                {paymentMethod === "qris" ? (
                  <div className="mt-4 rounded-xl bg-[#f9f7f2] border border-[#e6dfd3] p-5 text-center">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                      SCAN QRIS RESMI
                    </span>
                    <p className="mt-0.5 text-[14.5px] font-bold text-[#1e3122]">
                      Javanica Coffee &amp; Roastery Bandung
                    </p>

                    <div className="mt-4">
                      <QrisVisualBox />
                    </div>

                    <div className="mt-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-[#e5ded0]">
                      <span className="text-[12.5px] text-[#6d7871]">
                        {pick("Total bayar:", "Amount:")}
                      </span>
                      <strong className="text-[16px] text-[#ff6002] tabular-nums">
                        {formatRupiah(activeTotal)}
                      </strong>
                      <button
                        type="button"
                        onClick={() => handleCopy(String(activeTotal), "qris-amount")}
                        className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#2c4330] hover:text-[#ff6002] cursor-pointer pl-1"
                      >
                        {copiedKey === "qris-amount" ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2f6f44]" />
                            <span className="text-[#2f6f44]">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-3 text-[12px] text-[#6d7871]">
                      {pick(
                        "Setelah berhasil membayar lewat QRIS, simpan screenshot bukti transaksi lalu upload di langkah 3 di bawah.",
                        "After paying via QRIS, save the transaction receipt screenshot and upload it in step 3 below."
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl bg-[#f9f7f2] border border-[#e6dfd3] p-4 sm:p-5 space-y-3">
                    <span className="block text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#55635a]">
                      {pick("Pilih Rekening Tujuan", "Select Destination Bank")}
                    </span>

                    <div className="space-y-2.5">
                      {BANK_ACCOUNTS.map((bank) => {
                        const active = selectedBank.id === bank.id;
                        const copyId = `bank-${bank.id}`;
                        return (
                          <div
                            key={bank.id}
                            onClick={() => setSelectedBankId(bank.id)}
                            className={[
                              "rounded-xl p-3.5 sm:p-4 border transition-all cursor-pointer flex flex-wrap items-center justify-between gap-3",
                              active
                                ? "border-[#2c4330] bg-white shadow-xs"
                                : "border-[#e5ded0] bg-white/70 hover:bg-white",
                            ].join(" ")}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold text-white tracking-wider ${bank.accentBg}`}
                              >
                                {bank.shortCode}
                              </span>
                              <div>
                                <p className="text-[15px] sm:text-[16px] font-bold text-[#1e3122] tracking-wide tabular-nums">
                                  {bank.accountNumber}
                                </p>
                                <p className="text-[12px] text-[#6d7871]">
                                  a.n. <strong className="text-[#2c4330]">{bank.accountHolder}</strong>
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBankId(bank.id);
                                handleCopy(bank.accountNumber.replace(/\s+/g, ""), copyId);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f5f1e8] hover:bg-[#2c4330] text-[#2c4330] hover:text-white text-[12px] font-bold transition-colors cursor-pointer"
                            >
                              {copiedKey === copyId ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{pick("Tersalin", "Copied")}</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>{pick("Salin No. Rek", "Copy Number")}</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#55635a]">
                      <span>
                        {pick("Transfer tepat sejumlah:", "Transfer exact amount:")}{" "}
                        <strong className="text-[#ff6002] tabular-nums">
                          {formatRupiah(activeTotal)}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(String(activeTotal), "bank-amount")}
                        className="text-[12px] font-bold text-[#2c4330] hover:text-[#ff6002] cursor-pointer"
                      >
                        {copiedKey === "bank-amount"
                          ? pick("✓ Nominal tersalin", "✓ Amount copied")
                          : pick("Salin nominal", "Copy amount")}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* STEP 3: UPLOAD BUKTI PEMBAYARAN */}
              <div className="rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6">
                <div className="flex items-center gap-3 pb-4 border-b border-[#efe9dc]">
                  <span className="w-7 h-7 rounded-full bg-[#2c4330] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <h2 className="text-[16px] sm:text-[17px] font-bold text-[#1e3122]">
                      {pick("Upload Bukti Pembayaran", "Upload Payment Proof")}{" "}
                      <span className="text-[#ff6002]">*</span>
                    </h2>
                    <p className="text-[12px] text-[#6d7871]">
                      {pick(
                        "Unggah screenshot bukti transfer atau struk QRIS (JPG, PNG, PDF · maks. 5 MB)",
                        "Upload your bank transfer or QRIS receipt screenshot (JPG, PNG, PDF · max 5 MB)"
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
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
                      className="rounded-xl border-2 border-dashed border-[#cfc6b6] hover:border-[#ff6002] bg-[#faf8f3] hover:bg-[#fff8f3] transition-colors p-7 text-center cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-full bg-white border border-[#e5ded0] text-[#2c4330] flex items-center justify-center mx-auto shadow-2xs">
                        <Upload className="w-5 h-5" />
                      </div>
                      <p className="mt-3 text-[14px] font-bold text-[#1e3122]">
                        {pick(
                          "Klik untuk pilih foto bukti bayar atau tarik file ke sini",
                          "Click to choose payment receipt or drag & drop here"
                        )}
                      </p>
                      <p className="mt-1 text-[12px] text-[#75817a]">
                        JPG, PNG, WebP, atau PDF · Maksimal 5 MB
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#cde0d1] bg-[#f4f9f5] p-4 flex items-center gap-4">
                      {proofPreviewUrl ? (
                        <img
                          src={proofPreviewUrl}
                          alt="Preview bukti bayar"
                          className="w-20 h-20 rounded-lg object-cover border border-[#dcd5c9] bg-white shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-lg bg-white border border-[#dcd5c9] flex items-center justify-center text-[#2c4330] shrink-0">
                          <FileImage className="w-7 h-7" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#2f6f44]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{pick("Bukti siap dikirim", "Proof ready")}</span>
                        </div>
                        <p className="mt-0.5 text-[14px] font-bold text-[#1e3122] truncate">
                          {proofFileName}
                        </p>
                        <p className="text-[12px] text-[#5c6961]">
                          {proofIsPdf ? "PDF" : "Image"} · {proofFileSize}
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-[12px] font-bold text-[#2c4330] hover:text-[#ff6002] cursor-pointer"
                          >
                            {pick("Ganti file", "Replace")}
                          </button>
                          <button
                            type="button"
                            onClick={clearProof}
                            className="inline-flex items-center gap-1 text-[12px] font-semibold text-red-600 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{pick("Hapus", "Remove")}</span>
                          </button>
                        </div>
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
            </div>

            {/* RIGHT COLUMN: Sticky Order / Event Summary */}
            <div className="lg:sticky lg:top-[120px] rounded-2xl bg-white border border-[#e5ded0] p-5 sm:p-6 shadow-[0_6px_24px_rgba(30,49,34,0.04)]">
              <h3 className="text-[16px] font-bold text-[#1e3122] pb-4 border-b border-[#efe9dc]">
                {isEventMode
                  ? pick("Ringkasan Pendaftaran Event", "Event Application Summary")
                  : `${pick("Ringkasan Pesanan", "Order Summary")} (${totalCount})`}
              </h3>

              {isEventMode && eventDraft ? (
                <div className="py-4 space-y-3 border-b border-[#efe9dc]">
                  <div className="flex items-start gap-3">
                    <img
                      src={eventDraft.image}
                      alt={eventDraft.eventTitle}
                      className="w-16 h-16 rounded-xl object-cover border border-[#ece5d9] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#2c4330] text-[#ebe0be] text-[10px] font-bold uppercase">
                        {eventDraft.mode}
                        {eventDraft.level ? ` · ${eventDraft.level}` : ""}
                      </span>
                      <p className="mt-1 text-[14.5px] font-bold text-[#1e3122] leading-snug">
                        {eventDraft.eventTitle}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#f9f7f2] p-3 text-[12.5px] text-[#4c5b53] space-y-1">
                    <p>
                      <strong className="text-[#1e3122]">{pick("Jadwal:", "Date:")}</strong>{" "}
                      {eventDraft.scheduledDate}
                    </p>
                    <p>
                      <strong className="text-[#1e3122]">{pick("Paket:", "Option:")}</strong>{" "}
                      {eventDraft.subLabel}
                    </p>
                    <p>
                      <strong className="text-[#1e3122]">{pick("Rincian:", "Rate:")}</strong>{" "}
                      {eventDraft.pricingNote}
                    </p>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-[#f2ede3] max-h-[290px] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li
                      key={`${item.id}-${item.variant ?? "def"}`}
                      className="py-3.5 flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border border-[#ece5d9] bg-[#f4efe7] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13.5px] font-bold text-[#1e3122] truncate">
                          {item.name}
                        </p>
                        <p className="text-[11.5px] text-[#6d7871] truncate">
                          {item.variant ? `${item.variant} · ` : ""}× {item.qty}
                        </p>
                      </div>
                      <span className="text-[13.5px] font-bold text-[#1e3122] tabular-nums shrink-0">
                        {formatRupiah(item.price * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-3 pt-4 border-t border-[#efe9dc] space-y-2 text-[13.5px]">
                <div className="flex items-center justify-between text-[#55635a]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1e3122] tabular-nums">
                    {formatRupiah(activeTotal)}
                  </span>
                </div>
                {!isEventMode && (
                  <div className="flex items-center justify-between text-[#55635a]">
                    <span>{pick("Pengiriman", "Delivery")}</span>
                    <span className="font-semibold text-[#2c4330]">
                      {delivery === "pickup"
                        ? pick("Gratis (Pickup)", "Free (Pickup)")
                        : pick("Konfirmasi Ongkir", "Confirmed by Admin")}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#55635a]">
                  <span>{pick("Pembayaran", "Payment")}</span>
                  <span className="font-semibold text-[#1e3122]">
                    {paymentMethod === "qris"
                      ? "QRIS"
                      : `Transfer ${selectedBank.shortCode}`}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#efe9dc] flex items-baseline justify-between">
                <span className="text-[14px] font-bold text-[#1e3122]">
                  {pick("Total Bayar", "Total Payment")}
                </span>
                <span className="text-[22px] font-bold text-[#ff6002] tabular-nums">
                  {formatRupiah(activeTotal)}
                </span>
              </div>

              {formError && (
                <div className="mt-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full h-12 px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] disabled:opacity-65 text-white font-bold text-[13.5px] uppercase tracking-[0.05em] inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{pick("Mengirim data & bukti bayar...", "Submitting proof...")}</span>
                  </>
                ) : (
                  <>
                    <span>
                      {isEventMode
                        ? pick("Kirim Pendaftaran & Bukti Bayar", "Submit Application & Proof")
                        : pick("Kirim Pesanan & Bukti Bayar", "Submit Order & Proof")}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="mt-4 pt-4 border-t border-[#efe9dc] flex items-start gap-2 text-[12px] text-[#5c6961]">
                <ShieldCheck className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                <span>
                  {isEventMode
                    ? pick(
                        "Bukti pembayaranmu otomatis tersimpan di sistem Javanica dan segera diverifikasi tim kami.",
                        "Your payment proof is saved directly in Javanica's system for immediate verification."
                      )
                    : pick(
                        "Bukti pembayaranmu otomatis tersimpan di sistem Javanica sebelum pesanan diproses & dikirim.",
                        "Your payment proof is saved directly in Javanica's system before roasting & dispatch."
                      )}
                </span>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
