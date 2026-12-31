"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Hourglass,
  Loader2,
  MessageCircle,
  QrCode,
  Upload,
} from "lucide-react";
import { formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import {
  saveLocalTransaction,
  TransactionPaymentMethod,
  TransactionRecord,
} from "@/lib/transactions";
import { useLanguage } from "@/components/LanguageContext";

const BCA_ACCOUNT = {
  bankName: "Bank Central Asia (BCA)",
  shortCode: "BCA",
  accountNumber: process.env.NEXT_PUBLIC_BANK_BCA_NUMBER || "7770 155 889",
  accountHolder:
    process.env.NEXT_PUBLIC_BANK_ACCOUNT_HOLDER || "Javanica Coffee & Roastery",
};

const PREVIEW_DEMO_SHIPPING_FEE = 24000;

function formatWaDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62") && digits.length >= 10) {
    const rest = digits.slice(2);
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`;
  }
  return raw;
}

function estimateItemsWeightLabel(record: TransactionRecord): string {
  const grams = record.items.reduce((sum, item) => {
    const raw = item.variant || "";
    const kgMatch = raw.match(/(\d+(?:\.\d+)?)\s*kg/i);
    if (kgMatch) return sum + Math.round(parseFloat(kgMatch[1]) * 1000) * item.qty;
    const gMatch = raw.match(/(\d+)\s*(?:g|gr|gram)/i);
    if (gMatch) return sum + parseInt(gMatch[1], 10) * item.qty;
    return sum + 200 * item.qty;
  }, 0);
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;
  }
  return `${grams}g`;
}

function QrisSvgBox({ className = "w-32 h-32" }: { className?: string }) {
  const customQrisUrl = process.env.NEXT_PUBLIC_QRIS_IMAGE_URL;
  if (customQrisUrl) {
    return (
      <img
        src={customQrisUrl}
        alt="QRIS Javanica Coffee Roastery"
        className={`${className} object-contain`}
      />
    );
  }
  return (
    <svg viewBox="0 0 100 100" className={`${className} text-[#1e3122]`} aria-label="QRIS Code Javanica">
      <rect x="6" y="6" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="14" y="14" width="12" height="12" fill="currentColor" />
      <rect x="66" y="6" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="74" y="14" width="12" height="12" fill="currentColor" />
      <rect x="6" y="66" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="14" y="74" width="12" height="12" fill="currentColor" />
      <rect x="42" y="10" width="8" height="8" fill="currentColor" />
      <rect x="52" y="22" width="8" height="8" fill="currentColor" />
      <rect x="42" y="34" width="12" height="8" fill="currentColor" />
      <rect x="10" y="44" width="10" height="8" fill="currentColor" />
      <rect x="26" y="44" width="12" height="12" fill="currentColor" />
      <rect x="44" y="48" width="14" height="10" fill="currentColor" />
      <rect x="66" y="44" width="10" height="10" fill="currentColor" />
      <rect x="82" y="48" width="10" height="10" fill="currentColor" />
      <rect x="44" y="66" width="8" height="12" fill="currentColor" />
      <rect x="58" y="66" width="12" height="8" fill="currentColor" />
      <rect x="76" y="66" width="16" height="8" fill="currentColor" />
      <rect x="44" y="84" width="14" height="8" fill="currentColor" />
      <rect x="66" y="80" width="10" height="12" fill="currentColor" />
      <rect x="82" y="82" width="10" height="10" fill="currentColor" />
    </svg>
  );
}

interface ShopOrderPaymentViewProps {
  record: TransactionRecord;
  onPaymentSubmitted: (updated: TransactionRecord) => void;
}

export function ShopOrderPaymentView({
  record,
  onPaymentSubmitted,
}: ShopOrderPaymentViewProps) {
  const brand = getBrandIdentity();
  const { pick } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // If DB status is `awaiting_shipping`, default to `before` (Payment Locked),
  // while letting the user/client toggle `Before Ongkir` / `After Ongkir` to preview/demo!
  // If DB status is already `awaiting_payment`, start unlocked (`after`).
  const canTogglePreview = record.status === "awaiting_shipping";
  const [quoteMode, setQuoteMode] = useState<"before" | "after">(
    record.status === "awaiting_payment" ? "after" : "before"
  );

  const [paymentMethod, setPaymentMethod] = useState<TransactionPaymentMethod>("qris");
  const [senderName, setSenderName] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isBeforeOngkir = quoteMode === "before";

  const itemsSubtotal =
    record.items.length > 0
      ? record.items.reduce((sum, i) => sum + i.price * i.qty, 0)
      : Math.max(0, record.subtotal - (record.shippingCost || 0));

  const effectiveShippingCost =
    record.shippingCost && record.shippingCost > 0
      ? record.shippingCost
      : isBeforeOngkir
        ? 0
        : PREVIEW_DEMO_SHIPPING_FEE;

  const totalDue = itemsSubtotal + effectiveShippingCost;
  const weightLabel = estimateItemsWeightLabel(record);

  const courierFull = record.shippingLabel || "J&T Express";
  const courierShort = courierFull.split("(")[0].trim();
  const cityShort = record.city ? record.city.split(",")[0].trim() : "Bandung";

  const waCheckUrl = (() => {
    const phone = brand.whatsappNumber.replace(/\D/g, "");
    const lines = [
      `Halo Admin ${brand.brandTop} ${brand.brandBottom}, saya ingin cek ongkir pesanan biji kopi:`,
      `No. Pesanan: ${record.orderCode}`,
      `Nama: ${record.customerName}`,
      `Kurir: ${courierFull}`,
      ...(record.city ? [`Tujuan: ${record.city}`] : []),
      `Subtotal Item: ${formatRupiah(itemsSubtotal)}`,
    ];
    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
  })();

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleFileChange = (file: File | null | undefined) => {
    setError(null);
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
      setError(
        pick(
          "Format file harus berupa gambar (JPG, PNG, WebP) atau PDF.",
          "File must be an image (JPG, PNG, WebP) or PDF."
        )
      );
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError(pick("Ukuran file maksimal 5 MB.", "Maximum file size is 5 MB."));
      return;
    }
    setProofFile(file);
    if (file.type === "application/pdf") {
      setProofPreviewUrl(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setProofPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (!proofFile) {
      setError(
        pick(
          "Mohon unggah bukti transfer / QRIS terlebih dahulu di Langkah 2.",
          "Please upload your transfer receipt in Step 2 first."
        )
      );
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("proof", proofFile);
      formData.append("paymentMethod", paymentMethod);
      if (paymentMethod === "bank_transfer") {
        formData.append("selectedBank", BCA_ACCOUNT.shortCode);
      }
      if (senderName.trim()) {
        formData.append("senderName", senderName.trim());
      }
      formData.append("shippingCost", String(effectiveShippingCost));
      formData.append("subtotal", String(totalDue));

      const res = await fetch(`/api/transactions/${encodeURIComponent(record.orderCode)}`, {
        method: "PATCH",
        body: formData,
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        setError(
          data?.error ||
            pick(
              "Gagal mengirim bukti pembayaran. Coba lagi.",
              "Failed to submit payment proof. Please try again."
            )
        );
        setSubmitting(false);
        return;
      }

      const updated: TransactionRecord = data.transaction
        ? {
            ...(data.transaction as TransactionRecord),
            proofUrl: data.transaction.proofUrl || proofPreviewUrl,
          }
        : {
            ...record,
            status: "pending_verification",
            paymentMethod,
            selectedBank:
              paymentMethod === "bank_transfer" ? BCA_ACCOUNT.shortCode : undefined,
            senderName: senderName.trim() || record.customerName,
            shippingCost: effectiveShippingCost,
            subtotal: totalDue,
            proofUrl: proofPreviewUrl,
            proofFileName: proofFile.name,
            proofIsPdf: proofFile.type === "application/pdf",
          };

      saveLocalTransaction(updated);
      onPaymentSubmitted(updated);
    } catch {
      setError(
        pick(
          "Koneksi terputus saat mengunggah bukti bayar. Coba lagi sebentar.",
          "Network error while submitting payment proof. Please try again."
        )
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f9f7f2] text-[#1e3122] min-h-[75vh]">
      {/* Breadcrumb + State Switcher Bar (Exact Match Desktop & Mobile) */}
      <div className="border-b border-[#e3dcd0] bg-[#f9f7f2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1e3122] hover:text-[#bd4800] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="sm:hidden font-mono text-[13px] truncate">
                #{record.orderCode}
              </span>
              <span className="hidden sm:inline">
                {pick("Kembali ke Shop", "Back to Shop")}
              </span>
            </Link>
            <span className="hidden sm:inline text-[#c3c8c0]">/</span>
            <span className="hidden sm:inline font-mono text-[13px] text-[#1e3122] tabular-nums">
              #{record.orderCode}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canTogglePreview && (
              <div
                className="inline-flex items-center rounded-[6px] border border-[#cfc9bd] bg-white p-0.5"
                role="group"
                aria-label="Preview payment link state"
              >
                <button
                  type="button"
                  onClick={() => setQuoteMode("before")}
                  className={[
                    "px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[4px] text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer",
                    isBeforeOngkir
                      ? "bg-[#bd4800] text-white"
                      : "text-[#5c6961] hover:text-[#1e3122]",
                  ].join(" ")}
                >
                  Before Ongkir
                </button>
                <button
                  type="button"
                  onClick={() => setQuoteMode("after")}
                  className={[
                    "px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[4px] text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer",
                    !isBeforeOngkir
                      ? "bg-[#345039] text-white"
                      : "text-[#5c6961] hover:text-[#1e3122]",
                  ].join(" ")}
                >
                  After Ongkir
                </button>
              </div>
            )}

            <span
              className={[
                "hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold",
                isBeforeOngkir
                  ? "bg-[#bd4800] text-white"
                  : "bg-[#345039] text-[#e0f7de]",
              ].join(" ")}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffb59a]" />
              <span>
                {isBeforeOngkir
                  ? pick("Menunggu Ongkir", "Awaiting Shipping Quote")
                  : pick("Ongkir Terkonfirmasi", "Shipping Fee Confirmed")}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 pb-14 sm:pb-16">
        {/* Mobile Header (Exact Match to Stitch Mobile) */}
        <div className="lg:hidden flex items-start justify-between gap-2 mb-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#bd4800]">
              {pick("PEMBAYARAN PESANAN", "ORDER PAYMENT")}
            </span>
            <h1 className="font-editorial text-[28px] sm:text-[32px] font-bold leading-[1.1] text-[#1e3122]">
              {isBeforeOngkir
                ? pick("Menunggu Ongkir", "Shipping Pending")
                : pick("Selesaikan Bayar", "Complete Payment")}
            </h1>
          </div>
          <span
            className={[
              "shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-semibold mt-1 whitespace-nowrap",
              isBeforeOngkir
                ? "bg-[#bd4800] text-white"
                : "bg-[#345039] text-[#e0f7de]",
            ].join(" ")}
          >
            {isBeforeOngkir
              ? pick("Menunggu Ongkir", "Awaiting Quote")
              : pick("Ongkir Siap", "Shipping Confirmed")}
          </span>
        </div>

        {/* Desktop Header (Exact Match to Stitch Desktop) */}
        <div className="hidden lg:flex flex-col gap-1.5 mb-6">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#bd4800]">
            {pick("PESANAN", "ORDER")} #{record.orderCode} · {pick("PEMBAYARAN", "PAYMENT")}
          </span>
          <h1 className="font-editorial text-[44px] font-bold tracking-tight leading-[1.1] text-[#1e3122]">
            {isBeforeOngkir
              ? pick("Menunggu Tarif Ongkos Kirim", "Waiting for Shipping Rate")
              : pick("Selesaikan Pembayaranmu", "Complete Your Payment")}
          </h1>
          <p className="text-[15.5px] text-[#55635a] max-w-2xl leading-relaxed">
            {isBeforeOngkir
              ? pick(
                  "Pesananmu sedang dalam antrean perhitungan ongkir. Opsi pembayaran akan terbuka begitu tim kami mengirimkan total akhir via WhatsApp.",
                  "Your order is queued for shipping calculation. Payment options unlock once our team sends your final total via WhatsApp."
                )
              : pick(
                  "Tarif ongkos kirimmu sudah dikonfirmasi. Bayar tepat sesuai nominal di bawah melalui QRIS atau Transfer BCA, lalu unggah bukti bayarmu.",
                  "Your shipping rate has been confirmed. Pay the exact total below via QRIS or BCA Transfer, then upload your transfer receipt."
                )}
          </p>
        </div>

        {/* STATE A: BEFORE ONGKIR (LOCKED) */}
        {isBeforeOngkir ? (
          <section className="max-w-2xl bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-8 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-[#e3dcd0] pb-3.5 sm:pb-4">
              <div className="flex flex-col gap-1">
                <span className="inline-flex w-fit px-2.5 py-0.5 rounded-[4px] bg-[#bd4800] text-white text-[11px] font-semibold uppercase tracking-[0.06em]">
                  {pick("PEMBAYARAN TERKUNCI", "PAYMENT LOCKED")}
                </span>
                <h2 className="font-editorial text-[20px] sm:text-[24px] font-bold text-[#1e3122]">
                  {pick("Menunggu Konfirmasi Ongkir", "Awaiting Shipping Quote")}
                </h2>
              </div>
              <Hourglass className="w-7 h-7 sm:w-9 sm:h-9 text-[#bd4800] shrink-0" />
            </div>

            <p className="text-[14px] text-[#55635a] leading-relaxed">
              {pick(
                `Tim kami sedang menghitung tarif pasti ${courierShort} untuk alamat tujuanmu. Detail QRIS dan rekening BCA akan terbuka setelah total akhirmu dikonfirmasi lewat WhatsApp resmi (`,
                `Our team is still calculating the exact ${courierShort} shipping rate for your address. QRIS and BCA transfer details stay locked until your final total is confirmed—we'll send the active payment link via official WhatsApp (`
              )}
              <strong className="font-semibold text-[#1e3122]">
                {formatWaDisplay(brand.whatsappNumber)}
              </strong>
              ).
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd]">
              <div className="flex sm:flex-col justify-between gap-0.5">
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]">
                  {pick("Subtotal Item", "Items Subtotal")}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#1e3122] tabular-nums whitespace-nowrap">
                  {formatRupiah(itemsSubtotal)}
                </dd>
              </div>
              <div className="flex sm:flex-col justify-between gap-0.5">
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]">
                  {pick("Ongkos Kirim", "Shipping Fee")}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#bd4800] tabular-nums whitespace-nowrap">
                  {pick("Menunggu tim", "Pending team")}
                </dd>
              </div>
              <div className="flex sm:flex-col justify-between gap-0.5">
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]">
                  {pick("Kurir", "Courier")}
                </dt>
                <dd className="text-[14px] font-semibold text-[#1e3122]">
                  {courierShort}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={waCheckUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] text-white font-semibold text-[14px] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{pick("Chat WhatsApp Resmi", "Chat Official WA")}</span>
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] hover:border-[#345039] text-[#1e3122] font-semibold text-[14px] transition-colors"
              >
                <span>{pick("Kembali ke Shop", "Back to Shop")}</span>
              </Link>
            </div>
          </section>
        ) : (
          /* STATE B: AFTER ONGKIR (PAYMENT UNLOCKED) */
          <div className="flex flex-col gap-4 lg:gap-0">
            {/* MOBILE-ONLY TOTAL DUE SUMMARY CARD AT TOP (Exact Match to Stitch Mobile!) */}
            <section className="lg:hidden bg-white border border-[#dfd9cd] rounded-[6px] p-4 flex flex-col gap-2">
              <div className="flex flex-col divide-y divide-[#ece6da] pb-1 border-b border-[#e3dcd0]">
                {record.items.map((item) => (
                  <div
                    key={`${item.id}-${item.variant ?? "def"}`}
                    className="py-2 first:pt-0 flex items-baseline justify-between gap-2"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="text-[14.5px] font-semibold text-[#1e3122] leading-snug">
                        {item.name}
                      </span>
                      <span className="text-[12px] text-[#5c6961]">
                        {item.variant ? `${item.variant} · ` : ""}Qty {item.qty}
                      </span>
                    </div>
                    <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap shrink-0">
                      {formatRupiah(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13.5px] text-[#5c6961]">
                  {pick("Item", "Items")} ({weightLabel})
                </span>
                <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                  {formatRupiah(itemsSubtotal)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13.5px] text-[#5c6961] truncate">
                  {courierShort} ({cityShort})
                </span>
                <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap shrink-0">
                  {formatRupiah(effectiveShippingCost)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#d8d2c6]">
                <span className="text-[15px] font-semibold text-[#1e3122]">
                  {pick("Total Bayar", "Total Due")}
                </span>
                <span className="font-editorial text-[22px] font-bold text-[#1e3122] tabular-nums whitespace-nowrap shrink-0">
                  {formatRupiah(totalDue)}
                </span>
              </div>
            </section>

            {/* MAIN PAYMENT FORM (Desktop 8/4 Split, Mobile Single Column) */}
            <form
              onSubmit={handleSubmitProof}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              {/* LEFT 8 COLS: 1. Payment Method + 2. Upload Proof */}
              <div className="lg:col-span-8 flex flex-col gap-4 sm:gap-6">
                {/* STEP 1: CHOOSE PAYMENT METHOD */}
                <section className="bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-6 flex flex-col gap-3.5 sm:gap-4">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#345039] text-white font-mono text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
                      1
                    </span>
                    <h2 className="font-editorial text-[18px] sm:text-[22px] font-semibold text-[#1e3122]">
                      <span className="sm:hidden">{pick("Metode Pembayaran", "Payment Method")}</span>
                      <span className="hidden sm:inline">
                        {pick("Pilih Metode Pembayaran", "Choose Payment Method")}
                      </span>
                    </h2>
                  </div>

                  {/* Method Tabs */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentMethod === "qris"}
                      onClick={() => setPaymentMethod("qris")}
                      className={[
                        "rounded-[6px] p-2.5 sm:p-3.5 flex items-center justify-center sm:justify-between gap-2 text-left transition-colors cursor-pointer",
                        paymentMethod === "qris"
                          ? "border-2 border-[#345039] bg-[#f9f7f2]"
                          : "border border-[#d8d2c6] bg-white hover:border-[#345039]/60",
                      ].join(" ")}
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <QrCode className="w-4 h-4 sm:w-5 sm:h-5 text-[#345039] shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[14px] sm:text-[15px] font-semibold text-[#1e3122]">
                            QRIS
                          </span>
                          <span className="hidden sm:block text-[12px] text-[#5c6961]">
                            GoPay, OVO, BCA Mobile, Dana
                          </span>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex shrink-0">
                        {paymentMethod === "qris" ? (
                          <CheckCircle2 className="w-4 h-4 text-[#345039]" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#c3c8c0]" />
                        )}
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentMethod === "bank_transfer"}
                      onClick={() => setPaymentMethod("bank_transfer")}
                      className={[
                        "rounded-[6px] p-2.5 sm:p-3.5 flex items-center justify-center sm:justify-between gap-2 text-left transition-colors cursor-pointer",
                        paymentMethod === "bank_transfer"
                          ? "border-2 border-[#345039] bg-[#f9f7f2]"
                          : "border border-[#d8d2c6] bg-white hover:border-[#345039]/60",
                      ].join(" ")}
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#5c6961] shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[14px] sm:text-[15px] font-semibold text-[#1e3122]">
                            <span className="sm:hidden">BCA Transfer</span>
                            <span className="hidden sm:inline">Bank Transfer (BCA)</span>
                          </span>
                          <span className="hidden sm:block text-[12px] text-[#5c6961]">
                            {pick("Transfer manual ke BCA", "Manual transfer to BCA")}
                          </span>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex shrink-0">
                        {paymentMethod === "bank_transfer" ? (
                          <CheckCircle2 className="w-4 h-4 text-[#345039]" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#c3c8c0]" />
                        )}
                      </span>
                    </button>
                  </div>

                  {/* QRIS Panel */}
                  {paymentMethod === "qris" ? (
                    <div className="p-4 sm:p-6 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
                      <div className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 rounded-[6px] bg-white border border-[#d8d2c6] p-2.5 sm:p-3 flex flex-col items-center justify-center gap-1">
                        <QrisSvgBox className="w-28 h-28 sm:w-32 sm:h-32" />
                        <span className="hidden sm:block font-mono text-[10.5px] text-[#5c6961]">
                          QRIS · JAVANICA BDG
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col gap-2 items-center sm:items-start">
                        <span className="hidden sm:block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#bd4800]">
                          {pick("NAMA MERCHANT", "MERCHANT NAME")}
                        </span>
                        <span className="text-[12px] sm:text-[18px] font-semibold text-[#5c6961] sm:text-[#1e3122]">
                          <span className="sm:hidden">JAVANICA COFFEE ROASTERY · QRIS</span>
                          <span className="hidden sm:inline">JAVANICA COFFEE ROASTERY</span>
                        </span>

                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 pt-0.5">
                          <div className="sm:px-3 sm:py-2 sm:rounded-[6px] sm:bg-white sm:border sm:border-[#d8d2c6] flex items-center gap-1.5">
                            <span className="text-[12px] font-medium text-[#5c6961]">
                              {pick("Nominal:", "Amount:")}
                            </span>
                            <span className="font-mono text-[13px] font-semibold text-[#1e3122] tabular-nums whitespace-nowrap">
                              {formatRupiah(totalDue)}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(String(totalDue), "qris-amt")}
                            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-2 rounded-[6px] border border-[#cfc9bd] bg-white hover:border-[#345039] text-[12px] font-semibold text-[#1e3122] transition-colors cursor-pointer"
                          >
                            {copiedKey === "qris-amt" ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#2f6f44]" />
                                <span>{pick("Tersalin", "Copied")}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="sm:hidden">{pick("Salin", "Copy")}</span>
                                <span className="hidden sm:inline">
                                  {pick("Salin Nominal", "Copy Amount")}
                                </span>
                              </>
                            )}
                          </button>
                        </div>

                        <p className="hidden sm:block text-[13.5px] text-[#55635a] leading-relaxed">
                          {pick(
                            "Scan lewat e-wallet atau mobile banking manapun, lalu simpan screenshot bukti pembayaranmu.",
                            "Scan using any Indonesian e-wallet or mobile banking app, then screenshot your payment receipt."
                          )}
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* BCA Transfer Panel */
                    <div className="p-3.5 sm:p-6 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="p-3.5 rounded-[6px] bg-white border border-[#d8d2c6] flex items-center justify-between gap-2.5">
                        <div className="flex flex-col min-w-0">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]">
                            {pick("NOMOR REKENING BCA", "BCA ACCOUNT NUMBER")}
                          </span>
                          <span className="font-mono text-[19px] sm:text-[21px] font-semibold text-[#1e3122] tabular-nums">
                            {BCA_ACCOUNT.accountNumber}
                          </span>
                          <span className="text-[12px] text-[#5c6961] truncate">
                            a.n. {BCA_ACCOUNT.accountHolder}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              BCA_ACCOUNT.accountNumber.replace(/\s+/g, ""),
                              "bca-num"
                            )
                          }
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] hover:border-[#345039] text-[12px] font-semibold text-[#1e3122] cursor-pointer"
                        >
                          {copiedKey === "bca-num" ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2f6f44]" />
                              <span>{pick("Tersalin", "Copied")}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{pick("Salin", "Copy")}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="p-3.5 rounded-[6px] bg-white border border-[#d8d2c6] flex items-center justify-between gap-2.5">
                        <div className="flex flex-col min-w-0">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]">
                            {pick("NOMINAL TRANSFER PASTI", "EXACT TRANSFER AMOUNT")}
                          </span>
                          <span className="font-mono text-[19px] sm:text-[21px] font-semibold text-[#1e3122] tabular-nums whitespace-nowrap">
                            {formatRupiah(totalDue)}
                          </span>
                          <span className="text-[12px] text-[#5c6961]">
                            {pick(`Termasuk ongkir ${courierShort}`, `Includes ${courierShort} shipping`)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(String(totalDue), "bca-amt")}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] hover:border-[#345039] text-[12px] font-semibold text-[#1e3122] cursor-pointer"
                        >
                          {copiedKey === "bca-amt" ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2f6f44]" />
                              <span>{pick("Tersalin", "Copied")}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{pick("Salin", "Copy")}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </section>

                {/* STEP 2: UPLOAD PROOF OF TRANSFER */}
                <section className="bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-6 flex flex-col gap-3.5 sm:gap-4">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#345039] text-white font-mono text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
                      2
                    </span>
                    <h2 className="font-editorial text-[18px] sm:text-[22px] font-semibold text-[#1e3122]">
                      <span className="sm:hidden">
                        {pick("Unggah Bukti Transfer", "Upload Transfer Proof")}
                      </span>
                      <span className="hidden sm:inline">
                        {pick("Unggah Bukti Pembayaran", "Upload Proof of Transfer")}
                      </span>
                    </h2>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />

                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFileChange(e.dataTransfer.files?.[0]);
                    }}
                    className={[
                      "cursor-pointer rounded-[6px] border-2 border-dashed p-5 sm:p-7 flex flex-col items-center justify-center gap-1.5 sm:gap-2 text-center transition-colors",
                      proofFile
                        ? "border-[#345039] bg-[#f4f7f4]"
                        : error
                          ? "border-[#bd4800] bg-[#fff8f3]"
                          : "border-[#cfc9bd] hover:border-[#345039] bg-[#f9f7f2]",
                    ].join(" ")}
                  >
                    {proofPreviewUrl ? (
                      <img
                        src={proofPreviewUrl}
                        alt="Preview bukti pembayaran"
                        className="w-16 h-16 rounded-[4px] object-cover border border-[#d8d2c6] mb-1"
                      />
                    ) : (
                      <Upload className="w-6 h-6 text-[#345039]" />
                    )}
                    <span className="text-[14px] sm:text-[15px] font-semibold text-[#1e3122] break-all">
                      {proofFile
                        ? `${pick("Terpilih:", "Selected:")} ${proofFile.name}`
                        : pick(
                            "Klik untuk unggah screenshot atau struk bayar",
                            "Click to upload screenshot or receipt"
                          )}
                    </span>
                    <span className="text-[12px] text-[#5c6961]">
                      JPG, PNG, or PDF · Max 5MB
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="pay-sender-name"
                      className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]"
                    >
                      {pick(
                        "NAMA PENGIRIM / REKENING (OPSIONAL)",
                        "ACCOUNT / SENDER NAME (OPTIONAL)"
                      )}
                    </label>
                    <input
                      id="pay-sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={pick(
                        `mis. ${record.customerName} (BCA)`,
                        `e.g. ${record.customerName} (BCA)`
                      )}
                      className="rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] focus:bg-white text-[14px] text-[#1e3122] px-3 py-2.5 placeholder:text-[#8a948e] focus:outline-none focus:border-[#345039]"
                    />
                  </div>

                  {/* Mobile-Only Error + Submit Button (Exact Match to Stitch Mobile!) */}
                  <div className="lg:hidden flex flex-col gap-3 pt-1">
                    {error && (
                      <div className="p-3 rounded-[6px] bg-[#f4f1ea] border border-[#bd4800] text-[#bd4800] text-[13px] font-medium flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white font-semibold text-[14px] transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{pick("Mengirim bukti bayar...", "Submitting proof...")}</span>
                        </>
                      ) : (
                        <>
                          <span>{pick("Kirim Bukti Pembayaran", "Submit Payment Proof")}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </section>
              </div>

              {/* RIGHT 4 COLS (DESKTOP STICKY): Final Order Summary */}
              <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-[116px] bg-white border border-[#dfd9cd] rounded-[6px] p-6 flex-col gap-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#e3dcd0] pb-3">
                  <h2 className="font-editorial text-[22px] font-semibold text-[#1e3122]">
                    {pick("Ringkasan Pesanan", "Order Summary")}
                  </h2>
                  <span className="font-mono text-[12.5px] text-[#5c6961] tabular-nums whitespace-nowrap">
                    #{record.orderCode}
                  </span>
                </div>

                {/* Recipient & Courier */}
                <div className="p-3 rounded-[6px] bg-[#f4f1ea] border border-[#e3dcd0] flex flex-col gap-1">
                  <span className="text-[13.5px] font-semibold text-[#1e3122]">
                    {record.customerName} · {record.whatsapp}
                  </span>
                  {record.city && (
                    <span className="text-[13px] text-[#5c6961] leading-snug">
                      {record.city}
                    </span>
                  )}
                  <span className="text-[12px] font-semibold text-[#2f6f44] pt-0.5">
                    {pick("Kurir:", "Courier:")} {courierFull}
                  </span>
                </div>

                {/* Items */}
                <div className="flex flex-col divide-y divide-[#ece6da]">
                  {record.items.map((item) => (
                    <div
                      key={`${item.id}-${item.variant ?? "def"}`}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-2"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="text-[14.5px] font-semibold text-[#1e3122] leading-snug">
                          {item.name}
                        </span>
                        <span className="text-[12px] text-[#5c6961]">
                          {item.variant ? `${item.variant} · ` : ""}Qty {item.qty}
                        </span>
                      </div>
                      <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap shrink-0">
                        {formatRupiah(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Final Totals */}
                <dl className="flex flex-col gap-2 pt-3 border-t border-[#e3dcd0]">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="text-[13.5px] text-[#5c6961]">
                      {pick("Subtotal Item", "Items Subtotal")}
                    </dt>
                    <dd className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                      {formatRupiah(itemsSubtotal)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="text-[13.5px] text-[#5c6961]">
                      {pick("Ongkir", "Shipping")} ({courierShort})
                    </dt>
                    <dd className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                      {formatRupiah(effectiveShippingCost)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#d8d2c6]">
                    <dt className="text-[17px] font-semibold text-[#1e3122]">
                      {pick("Total Bayar", "Total Due")}
                    </dt>
                    <dd className="font-editorial text-[22px] font-bold text-[#1e3122] tabular-nums whitespace-nowrap">
                      {formatRupiah(totalDue)}
                    </dd>
                  </div>
                </dl>

                {error && (
                  <div className="p-3 rounded-[6px] bg-[#f4f1ea] border border-[#bd4800] text-[#bd4800] text-[13px] font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white font-semibold text-[14px] transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{pick("Mengirim bukti bayar...", "Submitting proof...")}</span>
                    </>
                  ) : (
                    <>
                      <span>{pick("Kirim Bukti Pembayaran", "Submit Payment Proof")}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </aside>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
