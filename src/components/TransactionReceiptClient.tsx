"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  FileImage,
  Loader2,
  MessageCircle,
  Upload,
} from "lucide-react";
import {
  getLocalTransaction,
  saveLocalTransaction,
  TransactionRecord,
  TransactionStatus,
} from "@/lib/transactions";
import { formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { SITE_URL } from "@/lib/metaPixel";
import { useLanguage } from "@/components/LanguageContext";
import { ShopOrderPaymentView } from "@/components/ShopOrderPaymentView";

export function TransactionReceiptClient({ orderCode }: { orderCode: string }) {
  const brand = getBrandIdentity();
  const { pick } = useLanguage();
  const searchParams = useSearchParams();
  const reuploadInputRef = useRef<HTMLInputElement>(null);

  const [record, setRecord] = useState<TransactionRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Re-upload state when receipt status is "rejected"
  const [reuploadFile, setReuploadFile] = useState<File | null>(null);
  const [reuploadError, setReuploadError] = useState<string | null>(null);
  const [reuploading, setReuploading] = useState(false);
  const [reuploadSuccess, setReuploadSuccess] = useState(false);

  // Optional demo override for presenting all 3 states (?demo=verified or ?demo=rejected)
  const demoParam = searchParams.get("demo");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/transactions/${encodeURIComponent(orderCode)}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          if (active && data?.ok && data.transaction) {
            setRecord(data.transaction as TransactionRecord);
            setLoading(false);
            return;
          }
        }
      } catch {
        // fallback to local cache below
      }

      if (active) {
        const local = getLocalTransaction(orderCode);
        setRecord(local);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [orderCode]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(orderCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSelectReuploadFile = (file: File | null | undefined) => {
    setReuploadError(null);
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
      setReuploadError(
        pick(
          "Format file harus gambar (JPG, PNG, WebP) atau PDF.",
          "File must be an image (JPG, PNG, WebP) or PDF."
        )
      );
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setReuploadError(pick("Ukuran file maksimal 5 MB.", "Maximum file size is 5 MB."));
      return;
    }
    setReuploadFile(file);
  };

  const handleSubmitReupload = async () => {
    if (!record || !reuploadFile || reuploading) {
      setReuploadError(
        pick(
          "Pilih file bukti pembayaran baru terlebih dahulu.",
          "Please choose a new payment receipt file first."
        )
      );
      return;
    }

    setReuploading(true);
    setReuploadError(null);

    try {
      const formData = new FormData();
      formData.append("proof", reuploadFile);

      const res = await fetch(`/api/transactions/${encodeURIComponent(record.orderCode)}`, {
        method: "PATCH",
        body: formData,
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        setReuploadError(
          data?.error ||
            pick(
              "Gagal mengunggah bukti bayar baru. Coba lagi.",
              "Failed to upload new payment proof. Please try again."
            )
        );
        setReuploading(false);
        return;
      }

      const updated: TransactionRecord = data.transaction
        ? (data.transaction as TransactionRecord)
        : {
            ...record,
            status: "pending_verification",
            rejectionReason: undefined,
            proofFileName: reuploadFile.name,
            proofIsPdf: reuploadFile.type === "application/pdf",
          };

      setRecord(updated);
      saveLocalTransaction(updated);
      setReuploadFile(null);
      setReuploadSuccess(true);
      setReuploading(false);
    } catch {
      setReuploadError(
        pick(
          "Koneksi terputus saat mengunggah bukti baru. Coba lagi sebentar.",
          "Network error while uploading new proof. Please try again."
        )
      );
      setReuploading(false);
    }
  };

  const deliveryLabel = (d?: string) => {
    if (d === "instant") return pick("Kurir Instan Bandung", "Bandung Instant Courier");
    if (d === "ekspedisi") return pick("Ekspedisi Luar Kota", "Nationwide Courier");
    return pick("Ambil di Roastery (Jl. BKR 155)", "Roastery Pickup (Jl. BKR 155)");
  };

  const buildWhatsAppUrl = (tx: TransactionRecord) => {
    const payLabel =
      tx.paymentMethod === "qris"
        ? "QRIS"
        : `Transfer Bank ${tx.selectedBank || "BCA"}`;
    const baseUrl =
      typeof window !== "undefined" ? window.location.origin : SITE_URL;
    const receiptUrl = `${baseUrl}/transaksi/${tx.orderCode}`;
    const lines =
      tx.kind === "event" && tx.eventDetails
        ? [
            `Halo Admin ${brand.brandTop} ${brand.brandBottom}, konfirmasi pendaftaran event:`,
            `No. Transaksi: ${tx.orderCode}`,
            `Event: ${tx.eventDetails.eventTitle}`,
            `Opsi: ${tx.eventDetails.subLabel}`,
            `Jadwal: ${tx.eventDetails.scheduledDate}`,
            `Nama: ${tx.customerName} (${tx.whatsapp})`,
            `Total: ${formatRupiah(tx.subtotal)} (${payLabel})`,
            `Struk & Bukti Bayar: ${receiptUrl}`,
          ]
        : [
            `Halo Admin ${brand.brandTop} ${brand.brandBottom}, konfirmasi pesanan biji kopi:`,
            `No. Transaksi: ${tx.orderCode}`,
            `Nama: ${tx.customerName} (${tx.whatsapp})`,
            `Pengiriman: ${deliveryLabel(tx.deliveryMethod)}${tx.shippingLabel ? ` (${tx.shippingLabel})` : ""}`,
            ...(tx.shippingCost && tx.shippingCost > 0
              ? [`Ongkir: ${formatRupiah(tx.shippingCost)}`]
              : []),
            ...tx.items.map(
              (item, i) =>
                `${i + 1}. ${item.name}${item.variant ? ` (${item.variant})` : ""} × ${item.qty}`
            ),
            `Total: ${formatRupiah(tx.subtotal)} (${payLabel})`,
            `Struk & Bukti Bayar: ${receiptUrl}`,
          ];
    const phone = brand.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  if (loading) {
    return (
      <div className="bg-[#f9f7f2] min-h-[70vh] py-24 flex flex-col items-center justify-center gap-3 text-[#55635a]">
        <Loader2 className="w-7 h-7 animate-spin text-[#2c4330]" />
        <p className="text-[14px] font-medium">
          {pick("Memuat detail transaksi...", "Loading transaction details...")}
        </p>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="bg-[#f9f7f2] min-h-[70vh] py-16">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="rounded-md bg-white border border-[#dfd9cd] p-8 sm:p-10">
            <div className="w-14 h-14 rounded-full bg-[#f5f1e8] text-[#2c4330] flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6" />
            </div>
            <h2 className="font-editorial mt-4 text-[24px] font-bold text-[#1e3122]">
              {pick("Transaksi tidak ditemukan", "Transaction not found")}
            </h2>
            <p className="mt-2 text-[14px] text-[#5c6961]">
              {pick(
                `Kode transaksi ${orderCode} tidak ditemukan. Pastikan kode sudah benar atau hubungi admin Javanica.`,
                `Transaction code ${orderCode} was not found. Please check the code or contact our team.`
              )}
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white font-semibold text-[13.5px]"
            >
              <span>{pick("Kembali ke Katalog", "Back to Shop")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const effectiveStatus: TransactionStatus =
    !reuploadSuccess && demoParam === "verified"
      ? "verified"
      : !reuploadSuccess && demoParam === "rejected"
        ? "rejected"
        : record.status;

  if (
    record.kind === "shop" &&
    (effectiveStatus === "awaiting_shipping" || effectiveStatus === "awaiting_payment")
  ) {
    return (
      <ShopOrderPaymentView
        record={record}
        onPaymentSubmitted={(updated) => {
          setRecord(updated);
          setReuploadSuccess(true);
        }}
      />
    );
  }

  const isRejected = effectiveStatus === "rejected";
  const isVerified = effectiveStatus === "verified" || effectiveStatus === "completed";
  const isEvent = Boolean(record.kind === "event" && record.eventDetails);
  const isPrivate = record.eventDetails?.mode === "PRIVATE";
  const isPostHarvest = record.eventDetails?.bookingType === "post-harvest-processing";

  const formattedTime = new Date(record.createdAt).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const proposalUrl = isPostHarvest
    ? "/proposals/proposal-post-harvest-processing.pdf"
    : "/proposals/proposal-coffee-origin-experience.pdf";

  const headerEyebrow = isRejected
    ? pick("PERLU TINDAKAN · BUKTI DITOLAK", "ACTION REQUIRED · RECEIPT DECLINED")
    : isVerified
      ? isEvent
        ? isPrivate
          ? pick("PRIVATE CHARTER TERKONFIRMASI", "PRIVATE CHARTER CONFIRMED")
          : pick("PENDAFTARAN TERKONFIRMASI", "RESERVATION CONFIRMED")
        : pick("PEMBAYARAN TERVERIFIKASI", "PAYMENT VERIFIED")
      : isEvent
        ? isPrivate
          ? pick("MENUNGGU VERIFIKASI · PRIVATE CHARTER", "PENDING VERIFICATION · PRIVATE CHARTER")
          : pick("MENUNGGU VERIFIKASI", "PENDING VERIFICATION")
        : pick("MENUNGGU VERIFIKASI", "PENDING VERIFICATION");

  const headerTitle = isRejected
    ? pick("Bukti Bayar Perlu Diunggah Ulang", "Payment Proof Needs Re-upload")
    : isVerified
      ? isEvent
        ? isPostHarvest
          ? pick("Kursi Workshop Terkonfirmasi", "Your Workshop Seat Is Confirmed")
          : pick("Kursimu Terkonfirmasi", "Your Spot Is Confirmed")
        : pick("Pembayaran Terverifikasi", "Payment Confirmed")
      : pick("Bukti Pembayaran Terkirim", "Payment Proof Submitted");

  const headerSubtitle = isRejected
    ? pick(
        `Halo ${record.customerName}, tim Javanica Bandung belum dapat memverifikasi bukti bayar sebelumnya. Cek catatan di bawah lalu unggah ulang bukti yang lebih jelas.`,
        `Hi ${record.customerName}, our Bandung team could not verify your previous payment receipt. Please check the note below and upload a clearer receipt to keep your booking.`
      )
    : isVerified
      ? isEvent
        ? pick(
            `Terima kasih, ${record.customerName}. Pembayaranmu sudah terverifikasi dan kursimu resmi tercatat. Detail briefing akan kami kirim melalui WhatsApp.`,
            `Thank you, ${record.customerName}. Your payment is verified and your spot is officially locked. Our Bandung team will share your briefing via WhatsApp.`
          )
        : pick(
            `Terima kasih, ${record.customerName}. Pembayaranmu sudah terverifikasi dan pesanan biji kopimu sedang kami siapkan untuk dipanggang & dikirim.`,
            `Thank you, ${record.customerName}. Your payment is verified and your coffee beans are being prepared for roasting and dispatch.`
          )
      : isEvent
        ? pick(
            `Terima kasih, ${record.customerName}. Permintaan booking dan bukti pembayaranmu sudah kami terima. Tim Javanica Bandung akan memverifikasi dan mengirim konfirmasi via WhatsApp dalam 24 jam.`,
            `Thank you, ${record.customerName}. We have received your booking request and payment receipt. Our Bandung team will verify your transfer and send your final confirmation via WhatsApp within 24 hours.`
          )
        : pick(
            `Terima kasih, ${record.customerName}. Pesanan dan bukti pembayaranmu sudah tersimpan di sistem Javanica dan sedang dalam antrean verifikasi.`,
            `Thank you, ${record.customerName}. Your order and payment receipt are safely logged in Javanica's system and currently under verification.`
          );

  const rejectionReasonText =
    record.rejectionReason ||
    pick(
      `Nominal transfer atau nomor referensi terpotong pada screenshot sebelumnya. Mohon unggah screenshot penuh yang menampilkan nominal ${formatRupiah(record.subtotal)}.`,
      `Transfer amount or reference number was cropped in the previous screenshot. Please upload the full uncropped receipt showing ${formatRupiah(record.subtotal)}.`
    );

  const beforeArriveSteps = isPostHarvest
    ? [
        {
          step: "STEP 01",
          title: isRejected
            ? pick("Unggah Ulang Bukti Bayar", "Re-upload Clear Receipt")
            : isVerified
              ? pick("Pembayaran Terverifikasi", "Payment Verified")
              : pick("Verifikasi Pembayaran (Maks. 24 Jam)", "Payment Verification (Up to 24 Hours)"),
          desc: isRejected
            ? pick(
                "Unggah screenshot penuh bukti transfer BCA/Mandiri atau QRIS di halaman ini agar masuk verifikasi ulang.",
                "Upload a full, uncropped screenshot of your bank transfer or QRIS receipt on this page to re-enter verification."
              )
            : isVerified
              ? pick(
                  "Bukti bayarmu sudah disetujui dan kursimu di batch workshop telah resmi dikunci.",
                  "Your receipt has been approved and your workshop seat is officially locked."
                )
              : pick(
                  "Tim Javanica memverifikasi bukti transfer atau QRIS dan mengirim e-pass workshop via WhatsApp.",
                  "Our team verifies your uploaded transfer or QRIS receipt and sends your confirmed workshop pass via WhatsApp."
                ),
        },
        {
          step: "STEP 02",
          title: pick("Hadir di Lab Fermentasi Javanica", "Arrive at Javanica Fermentation Lab"),
          desc: pick(
            "Datang 15 menit lebih awal di Jl. BKR No. 155, Bandung untuk welcome cupping sebelum sesi lab dimulai.",
            "Arrive 15 minutes early at Jl. BKR No. 155, Bandung for welcome cupping before the lab session begins."
          ),
        },
        {
          step: "STEP 03",
          title: pick("Perlengkapan & Persiapan Lab", "Workshop Attire & Lab Prep"),
          desc: pick(
            "Gunakan sepatu tertutup dan pakaian nyaman; apron, refraktometer, serta logbook praktik sudah disediakan.",
            "Wear closed-toe shoes and comfortable lab attire; aprons, refractometers, and sample logs are provided."
          ),
        },
      ]
    : isPrivate
      ? [
          {
            step: "STEP 01",
            title: isRejected
              ? pick("Unggah Ulang Bukti Bayar", "Re-upload Clear Receipt")
              : isVerified
                ? pick("Charter & Tanggal Terkonfirmasi", "Charter & Date Confirmed")
                : pick("Verifikasi Pembayaran & Kebun", "Payment & Farm Verification"),
            desc: isRejected
              ? pick(
                  "Unggah screenshot penuh bukti transfer atau QRIS di halaman ini agar koordinator kami dapat memverifikasi ulang.",
                  "Upload a full, uncropped receipt on this page so our Bandung coordinator can re-verify your charter."
                )
              : isVerified
                ? pick(
                    "Pembayaran dan kesiapan kebun mitra di tanggal pilihanmu sudah terkonfirmasi.",
                    "Your payment and partner farm host availability for your custom date are confirmed."
                  )
                : pick(
                    "Tim Javanica memverifikasi bukti bayar dan memastikan kesiapan kebun mitra di tanggal pilihanmu via WhatsApp.",
                    "Our team verifies your receipt and confirms partner farm host availability for your custom date via WhatsApp."
                  ),
          },
          {
            step: "STEP 02",
            title: pick("Penjemputan Private Bandung", "Private SUV Pickup"),
            desc: pick(
              "Berkumpul di Javanica Bandung (Jl. BKR No. 155) atau menunggu di lobi hotel area Kota Bandung pukul 06:30 WIB.",
              "Meet at Javanica Bandung (Jl. BKR No. 155) or wait at your Bandung hotel lobby at 06:30 WIB."
            ),
          },
          {
            step: "STEP 03",
            title: pick("Tur Kebun & Sesi Cupping Khusus", "Tailored Field & Cupping Session"),
            desc: pick(
              "Nikmati tur kebun dataran tinggi, makan siang Sunda, dan sesi cupping bersama tim sourcing Javanica.",
              "Enjoy a private highland walk, farm lunch, and custom cupping table with our sourcing lead."
            ),
          },
        ]
      : [
          {
            step: "STEP 01",
            title: isRejected
              ? pick("Unggah Ulang Bukti Bayar", "Re-upload Clear Receipt")
              : isVerified
                ? pick("Pembayaran Terverifikasi", "Payment Verified")
                : pick("Verifikasi Pembayaran (Maks. 24 Jam)", "Payment Verification (Up to 24 Hours)"),
            desc: isRejected
              ? pick(
                  "Unggah screenshot penuh bukti transfer BCA/Mandiri atau QRIS di halaman ini agar masuk verifikasi ulang.",
                  "Upload a full, uncropped screenshot of your bank transfer or QRIS receipt on this page to re-enter verification."
                )
              : isVerified
                ? pick(
                    "Bukti pembayaranmu sudah disetujui dan kursimu di Open Trip resmi terkunci.",
                    "Your receipt is approved and your Open Trip seat is officially confirmed."
                  )
                : pick(
                    "Tim Javanica memverifikasi bukti transfer atau QRIS dan mengirim e-ticket konfirmasi via WhatsApp.",
                    "Our team verifies your uploaded transfer or QRIS receipt and sends your confirmed e-ticket via WhatsApp."
                  ),
          },
          {
            step: "STEP 02",
            title: pick("Berkumpul di Javanica Bandung", "Meet at Javanica Bandung"),
            desc: pick(
              "Datang 15 menit lebih awal di Jl. BKR No. 155, Bandung untuk seduh filter pagi sebelum berangkat.",
              "Arrive 15 minutes early at Jl. BKR No. 155, Bandung for morning filter coffee before departure."
            ),
          },
          {
            step: "STEP 03",
            title: pick("Perlengkapan Kebun Dataran Tinggi", "Pack for Highland Terraces"),
            desc: pick(
              "Gunakan sepatu tertutup yang nyaman dan bawa jaket tipis untuk udara pagi pegunungan.",
              "Wear closed-toe walking shoes and bring a light jacket for early morning mountain air."
            ),
          },
        ];

  return (
    <div className="bg-[#f9f7f2] text-[#1e3122] min-h-[75vh]">
      {/* Editorial Confirmation Header */}
      <section className="border-b border-[#e3dcd0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-8 sm:pb-10">
          <Link
            href={isEvent ? "/events" : "/shop"}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#55635a] hover:text-[#1e3122] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {isEvent
                ? pick("Kembali ke Events", "Back to Events")
                : pick("Kembali ke Katalog", "Back to Shop")}
            </span>
          </Link>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#bd4800]">
                {headerEyebrow}
              </span>
              <h1 className="font-editorial mt-1 text-[34px] sm:text-[46px] font-bold tracking-tight leading-[106%] text-[#1e3122]">
                {headerTitle}
              </h1>
              <span className="mt-3 block h-[2px] w-10 bg-[#bd4800]" aria-hidden="true" />
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] text-[#55635a] leading-relaxed">
                {headerSubtitle}
              </p>
            </div>

            <div className="hidden lg:block border-l border-[#dcd5c9] pl-4 shrink-0">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6d7871]">
                {isEvent
                  ? isPrivate
                    ? pick("REFERENSI CHARTER", "CHARTER REFERENCE")
                    : pick("KODE PENDAFTARAN", "BOOKING REFERENCE")
                  : pick("KODE TRANSAKSI", "ORDER REFERENCE")}
              </span>
              <div className="mt-1 inline-flex items-center gap-2">
                <span className="text-[14px] font-mono font-semibold text-[#1e3122] tabular-nums">
                  {record.orderCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="text-[#bd4800] hover:text-[#1e3122] cursor-pointer"
                  aria-label="Salin kode transaksi"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <span className="block mt-0.5 text-[11.5px] text-[#75817a]">{formattedTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Ledger */}
      <section className="py-10 sm:py-12 pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-12 items-start">
            {/* MOBILE-ONLY REJECTION REASON ABOVE STATUS CARD (Matches Stitch Mobile 1:1) */}
            {isRejected && (
              <div className="lg:hidden bg-[#f4f1ea] border-l-4 border-[#bd4800] p-4 rounded-[4px] space-y-1">
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800]">
                  {pick("CATATAN DARI TIM VERIFIKASI", "REASON FROM TEAM")}
                </span>
                <p className="text-[14px] text-[#1e3122] leading-relaxed">
                  {rejectionReasonText}
                </p>
              </div>
            )}

            {/* LEFT COLUMN: Rejection Callout (desktop) + Details + Before You Arrive + Proof */}
            <div className="space-y-11 order-2 lg:order-1">
              {isRejected && (
                <div className="hidden lg:block bg-[#f4f1ea] border-l-4 border-[#bd4800] p-5 sm:p-6 rounded-[4px] space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#bd4800]">
                    {pick("CATATAN DARI TIM VERIFIKASI", "REASON FROM VERIFICATION TEAM")}
                  </span>
                  <p className="text-[14.5px] sm:text-[15.5px] text-[#1e3122] leading-relaxed">
                    {rejectionReasonText}
                  </p>
                </div>
              )}

              {/* Hairline Key-Value Details */}
              <div>
                <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                  {isEvent
                    ? isPrivate
                      ? pick("Detail Private Charter", "Private Charter Details")
                      : pick("Detail Pendaftaran", "Reservation Details")
                    : pick("Detail Pesanan", "Order Details")}
                </h2>

                <dl className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0] text-[13.5px]">
                  {isEvent && record.eventDetails ? (
                    <>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          PROGRAM
                        </dt>
                        <dd className="sm:text-right">
                          <span className="block font-semibold text-[#1e3122]">
                            {isPostHarvest
                              ? "Post Harvest Processing (Open)"
                              : "Coffee Origin Experience"}
                          </span>
                          <span className="block sm:hidden text-[13.5px] text-[#5c6961] mt-0.5">
                            {record.eventDetails.subLabel}
                          </span>
                        </dd>
                      </div>
                      <div className="hidden sm:flex py-3.5 items-baseline justify-between gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          {isPostHarvest ? pick("LEVEL & KURSI", "LEVEL & SEATS") : "FORMAT"}
                        </dt>
                        <dd className="text-[#1e3122] text-right">
                          {record.eventDetails.subLabel}
                        </dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          {isPrivate
                            ? pick("TANGGAL PILIHAN", "CUSTOM DATE")
                            : pick("TANGGAL & WAKTU", "DATE & TIME")}
                        </dt>
                        <dd className="font-mono text-[13px] text-[#1e3122] sm:text-right tabular-nums">
                          {record.eventDetails.scheduledDate}
                        </dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          {isPostHarvest
                            ? pick("LOKASI", "LOCATION")
                            : pick("DESTINASI", "DESTINATION")}
                        </dt>
                        <dd className="text-[#1e3122] sm:text-right">
                          {record.eventDetails.location}
                        </dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          {isPrivate
                            ? pick("KOORDINATOR GRUP", "GROUP LEAD")
                            : pick("PESERTA", "GUEST")}
                        </dt>
                        <dd className="text-[#1e3122] sm:text-right">
                          {record.customerName} · {record.whatsapp}
                        </dd>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="py-3.5 flex items-baseline justify-between gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          {pick("KONSUMEN", "CUSTOMER")}
                        </dt>
                        <dd className="font-semibold text-[#1e3122] text-right">
                          {record.customerName} · {record.whatsapp}
                        </dd>
                      </div>
                      <div className="py-3.5 flex items-baseline justify-between gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                          {pick("PENGIRIMAN", "DELIVERY")}
                        </dt>
                        <dd className="text-[#1e3122] text-right">
                          {deliveryLabel(record.deliveryMethod)}
                          {record.shippingLabel ? ` · ${record.shippingLabel}` : ""}
                          {record.deliveryMethod !== "pickup" && record.address
                            ? ` — ${record.address}${record.city ? `, ${record.city}` : ""}`
                            : ""}
                        </dd>
                      </div>
                      {record.items.map((item) => (
                        <div
                          key={`${item.id}-${item.variant ?? "def"}`}
                          className="py-3.5 flex items-baseline justify-between gap-4"
                        >
                          <dt className="text-[#1e3122] font-medium">
                            <span className="font-semibold">{item.name}</span>
                            {item.variant && (
                              <span className="text-[#6d7871]"> · {item.variant}</span>
                            )}
                            <span className="text-[#6d7871]"> × {item.qty}</span>
                          </dt>
                          <dd className="font-mono font-semibold text-[#1e3122] tabular-nums shrink-0">
                            {formatRupiah(item.price * item.qty)}
                          </dd>
                        </div>
                      ))}
                      {record.deliveryMethod && record.deliveryMethod !== "pickup" && (
                        <div className="py-3.5 flex items-baseline justify-between gap-4">
                          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6d7871]">
                            {pick("BIAYA ONGKIR", "SHIPPING FEE")}
                          </dt>
                          <dd className="font-mono font-semibold text-[#1e3122] tabular-nums shrink-0">
                            {record.shippingCost && record.shippingCost > 0
                              ? formatRupiah(record.shippingCost)
                              : pick("Gratis", "Free")}
                          </dd>
                        </div>
                      )}
                    </>
                  )}
                </dl>
              </div>

              {/* Before You Arrive (for Events) */}
              {isEvent && (
                <div>
                  <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1e3122]">
                    {isPrivate
                      ? pick("Persiapan Private Trip", "Before Your Private Trip")
                      : pick("Langkah Selanjutnya", "Before You Arrive")}
                  </h2>
                  <div className="mt-5 border-t border-[#e3dcd0] divide-y divide-[#e3dcd0]">
                    {beforeArriveSteps.map((s) => (
                      <div
                        key={s.step}
                        className="py-4 grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1.5 sm:gap-5 items-baseline"
                      >
                        <span className="text-[12px] font-mono font-medium text-[#bd4800]">
                          {s.step}
                        </span>
                        <div>
                          <h3 className="text-[14.5px] font-bold text-[#1e3122]">{s.title}</h3>
                          <p className="mt-0.5 text-[13.5px] text-[#55635a] leading-relaxed">
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Uploaded Payment Proof */}
              <div>
                <h2 className="font-editorial text-[20px] sm:text-[22px] font-bold tracking-tight text-[#1e3122]">
                  {pick("Bukti Pembayaran Terlampir", "Uploaded Payment Proof")}
                </h2>
                <div className="mt-4 rounded-md bg-white border border-[#dfd9cd] p-4 flex items-center gap-4">
                  {record.proofUrl && !record.proofIsPdf ? (
                    <a
                      href={record.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0"
                    >
                      <img
                        src={record.proofUrl}
                        alt="Bukti pembayaran"
                        className="w-16 h-16 rounded-[4px] object-cover border border-[#dcd5c9] hover:opacity-90 transition-opacity"
                      />
                    </a>
                  ) : (
                    <div className="w-14 h-14 rounded-[4px] bg-[#f9f7f2] border border-[#dcd5c9] flex items-center justify-center text-[#2c4330] shrink-0">
                      <FileImage className="w-6 h-6" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#1e3122] truncate">
                      {record.proofFileName || "Bukti pembayaran"}
                    </p>
                    <p className="text-[12px] text-[#5c6961]">
                      {record.paymentMethod === "qris"
                        ? "QRIS"
                        : `Transfer Bank ${record.selectedBank || "BCA"}`}
                    </p>
                    {record.proofUrl && record.proofUrl.startsWith("http") && (
                      <a
                        href={record.proofUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[12px] font-semibold text-[#bd4800] hover:underline"
                      >
                        {pick("Lihat file bukti →", "Open proof file →")}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Sticky Status & Actions Ledger (1st on mobile, 2nd on lg+) */}
            <aside className="order-1 lg:order-2 lg:sticky lg:top-[116px] rounded-md bg-white border border-[#dfd9cd] p-5 sm:p-6 space-y-5">
              {/* Status Eyebrow + Total (Single-line price, zero cramped wrapping on mobile) */}
              <div className="border-b border-[#ebe5d9] pb-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span
                    className={[
                      "text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] whitespace-nowrap",
                      isVerified ? "text-[#2f6f44]" : "text-[#bd4800]",
                    ].join(" ")}
                  >
                    {isRejected
                      ? pick("VERIFIKASI GAGAL", "VERIFICATION FAILED")
                      : isVerified
                        ? pick("PEMBAYARAN TERVERIFIKASI", "PAYMENT VERIFIED")
                        : pick("MENUNGGU VERIFIKASI", "PENDING VERIFICATION")}
                  </span>

                  <div className="lg:hidden inline-flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[11px] font-semibold text-[#5c6961] tabular-nums whitespace-nowrap">
                      {record.orderCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="text-[#bd4800] hover:text-[#1e3122] cursor-pointer"
                      aria-label="Salin kode transaksi"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#1e3122] tabular-nums leading-none whitespace-nowrap shrink-0">
                    {formatRupiah(record.subtotal)}
                  </span>
                  <span className="hidden lg:inline-block text-[13px] text-[#5c6961]">
                    {isRejected
                      ? pick("Perlu unggah ulang", "Re-upload required")
                      : isVerified
                        ? pick("Lunas", "Paid & verified")
                        : pick("Bukti terunggah", "Proof uploaded")}
                  </span>
                </div>
              </div>

              {/* Method + Receipt Status */}
              <dl className="space-y-3 text-[13px]">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961]">
                    {pick("METODE", "METHOD")}
                  </dt>
                  <dd className="font-medium text-[#1e3122] text-right">
                    {record.paymentMethod === "qris"
                      ? "QRIS"
                      : `Bank Transfer (${record.selectedBank || "BCA"})`}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961]">
                    {pick("STATUS BUKTI", "RECEIPT STATUS")}
                  </dt>
                  <dd
                    className={[
                      "font-mono text-[12.5px] font-medium text-right",
                      isVerified ? "text-[#2f6f44]" : "text-[#bd4800]",
                    ].join(" ")}
                  >
                    {isRejected
                      ? pick("Ditolak · Unggah Ulang", "Rejected · Re-upload Needed")
                      : isVerified
                        ? pick("Terverifikasi ✓", "Verified ✓")
                        : pick("Sedang Dicek (Maks. 24 Jam)", "Under Review (24h SLA)")}
                  </dd>
                </div>
              </dl>

              {/* RE-UPLOAD DROPZONE (ONLY WHEN STATUS IS REJECTED) */}
              {isRejected && (
                <div className="space-y-2 pt-1">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c6961]">
                    {pick("UNGGAH BUKTI BARU", "UPLOAD NEW RECEIPT")}
                  </span>
                  <input
                    ref={reuploadInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleSelectReuploadFile(e.target.files?.[0])}
                    className="hidden"
                  />
                  <div
                    onClick={() => reuploadInputRef.current?.click()}
                    className={[
                      "flex items-center justify-between gap-3 p-3.5 rounded-[6px] border cursor-pointer transition-colors",
                      reuploadFile
                        ? "border-[#345039] bg-[#f4f7f4]"
                        : "border-dashed border-[#bd4800]/70 bg-[#faf7f2] hover:border-[#345039]",
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Upload className="w-4 h-4 text-[#bd4800] shrink-0" />
                      <span className="text-[13px] font-medium text-[#1e3122] truncate">
                        {reuploadFile
                          ? reuploadFile.name
                          : pick(
                              "Pilih bukti baru (JPG, PNG, PDF)",
                              "Choose new receipt (JPG, PNG, PDF)"
                            )}
                      </span>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-[4px] border border-[#cfc9bd] bg-white text-[11.5px] font-semibold text-[#1e3122]">
                      {pick("Pilih", "Browse")}
                    </span>
                  </div>

                  {reuploadError && (
                    <p className="text-[12px] font-medium text-red-600 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{reuploadError}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Primary & Secondary Actions */}
              <div className="space-y-2.5 pt-1">
                {isRejected ? (
                  <>
                    <button
                      type="button"
                      disabled={reuploading}
                      onClick={handleSubmitReupload}
                      className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {reuploading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{pick("Mengunggah bukti baru...", "Uploading receipt...")}</span>
                        </>
                      ) : (
                        <span>{pick("Kirim Bukti Pembayaran Baru", "Submit New Receipt")}</span>
                      )}
                    </button>

                    <Link
                      href={isEvent ? "/events" : "/shop"}
                      className="w-full inline-flex items-center justify-center py-2 text-[13.5px] font-semibold text-[#1e3122] hover:text-[#bd4800] underline underline-offset-4 transition-colors"
                    >
                      {isEvent
                        ? pick("Kembali ke Events", "Return to Events")
                        : pick("Kembali ke Katalog", "Return to Shop")}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href={isEvent ? "/events" : "/shop"}
                      className="w-full py-3 px-4 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white text-[14px] font-semibold inline-flex items-center justify-center transition-colors"
                    >
                      {isEvent
                        ? pick("Kembali ke Events", "Return to Events")
                        : pick("Kembali ke Katalog", "Return to Shop")}
                    </Link>

                    <a
                      href={buildWhatsAppUrl(record)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 px-4 rounded-[6px] border border-[#cfc9bd] bg-white hover:bg-[#f7f4ee] text-[#1e3122] text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#bd4800]" />
                      <span>
                        {pick(
                          "Hubungi Admin WhatsApp (Opsional)",
                          "Message Bandung Team on WhatsApp"
                        )}
                      </span>
                    </a>

                    {isEvent && (
                      <div className="pt-1 text-center">
                        <a
                          href={proposalUrl}
                          download
                          className="inline-flex items-center justify-center gap-1.5 py-1 text-[13px] font-semibold text-[#1e3122] underline underline-offset-4 hover:text-[#bd4800] transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>
                            {isPostHarvest
                              ? pick("Download Silabus (PDF)", "Download Syllabus (PDF)")
                              : pick("Download Itinerary (PDF)", "Download Itinerary (PDF)")}
                          </span>
                        </a>
                      </div>
                    )}
                  </>
                )}
              </div>

              <p className="text-[12.5px] text-[#5c6961] leading-relaxed border-t border-[#ebe5d9] pt-4">
                {pick(
                  "Butuh bantuan atau ubah jadwal? Hubungi tim Javanica Bandung via WhatsApp dengan menyebutkan kode ",
                  "Need to re-upload a clearer receipt or reschedule? Message our Bandung team on WhatsApp with reference "
                )}
                <span className="font-mono font-semibold text-[#1e3122]">{record.orderCode}</span>.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
