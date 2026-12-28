"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileImage,
  Loader2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import {
  getLocalTransaction,
  TransactionRecord,
  TransactionStatus,
} from "@/lib/transactions";
import { formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { SITE_URL } from "@/lib/metaPixel";
import { useLanguage } from "@/components/LanguageContext";

const STATUS_BADGE: Record<
  TransactionStatus,
  { labelId: string; labelEn: string; className: string }
> = {
  pending_verification: {
    labelId: "Menunggu Verifikasi Pembayaran",
    labelEn: "Awaiting Payment Verification",
    className: "bg-white/15 text-[#ebe0be]",
  },
  verified: {
    labelId: "Pembayaran Terverifikasi",
    labelEn: "Payment Verified",
    className: "bg-[#3f6b47] text-white",
  },
  processing: {
    labelId: "Sedang Diproses / Disiapkan",
    labelEn: "Processing / Preparing",
    className: "bg-[#ff6002] text-white",
  },
  completed: {
    labelId: "Transaksi Selesai",
    labelEn: "Completed",
    className: "bg-[#2f6f44] text-white",
  },
  cancelled: {
    labelId: "Dibatalkan",
    labelEn: "Cancelled",
    className: "bg-red-600/80 text-white",
  },
};

export function TransactionReceiptClient({ orderCode }: { orderCode: string }) {
  const brand = getBrandIdentity();
  const { pick } = useLanguage();
  const [record, setRecord] = useState<TransactionRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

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
            `Pengiriman: ${deliveryLabel(tx.deliveryMethod)}`,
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
      <div className="bg-[#f9f7f2] min-h-[70vh]">
        <SubpageBanner title={pick("STRUK TRANSAKSI", "TRANSACTION RECEIPT")} theme="silver" />
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-[#55635a]">
          <Loader2 className="w-7 h-7 animate-spin text-[#2c4330]" />
          <p className="text-[14px] font-medium">
            {pick("Memuat detail transaksi...", "Loading transaction details...")}
          </p>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="bg-[#f9f7f2] min-h-[70vh]">
        <SubpageBanner title={pick("STRUK TRANSAKSI", "TRANSACTION RECEIPT")} theme="silver" />
        <section className="py-14">
          <div className="max-w-lg mx-auto px-4 text-center">
            <div className="rounded-2xl bg-white border border-[#e5ded0] p-8 sm:p-10">
              <div className="w-14 h-14 rounded-full bg-[#f5f1e8] text-[#2c4330] flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="mt-4 text-[21px] font-bold text-[#1e3122]">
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
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[13.5px] uppercase tracking-[0.06em]"
              >
                <span>{pick("Kembali ke Katalog", "Back to Shop")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const badge = STATUS_BADGE[record.status] || STATUS_BADGE.pending_verification;
  const formattedTime = new Date(record.createdAt).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-[#f9f7f2] min-h-[75vh]">
      <SubpageBanner
        title={
          record.kind === "event"
            ? pick("PENDAFTARAN TERKIRIM", "APPLICATION SUBMITTED")
            : pick("TRANSAKSI TERKIRIM", "ORDER SUBMITTED")
        }
        theme="silver"
      />

      <section className="py-10 lg:py-14">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-white border border-[#e5ded0] overflow-hidden shadow-[0_10px_30px_rgba(30,49,34,0.06)]">
            {/* Top Status Header */}
            <div className="bg-[#2c4330] text-white px-6 py-7 text-center">
              <div className="w-14 h-14 rounded-full bg-[#3f6b47] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <span
                className={`mt-3 inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] ${badge.className}`}
              >
                {pick(badge.labelId, badge.labelEn)}
              </span>

              <h2 className="mt-2.5 text-[22px] sm:text-[26px] font-bold">
                {record.kind === "event"
                  ? pick(
                      "Pendaftaran & bukti bayarmu sudah terkirim!",
                      "Your application & payment proof have been sent!"
                    )
                  : pick(
                      "Pesanan & bukti bayarmu sudah terkirim!",
                      "Your order & payment proof have been sent!"
                    )}
              </h2>

              <p className="mt-1.5 text-[13px] text-[#ebe0be]/90 max-w-md mx-auto">
                {record.persistedToSupabase
                  ? pick(
                      "Data sudah tersimpan aman di sistem Javanica. Kamu bisa simpan atau bookmark halaman ini kapan saja.",
                      "Saved securely in Javanica's system. You can bookmark this receipt link anytime."
                    )
                  : pick(
                      "Simpan kode transaksi ini sebagai bukti. Tim Javanica Bandung akan segera memverifikasi pembayaranmu.",
                      "Save this transaction code for your records. Javanica Bandung will verify your payment shortly."
                    )}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/25 text-[13.5px] font-mono">
                <span>{record.orderCode}</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="text-[#ff7f33] hover:text-white cursor-pointer"
                  aria-label="Salin kode transaksi"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="mt-2 text-[11.5px] text-white/65">{formattedTime}</p>
            </div>

            {/* Details Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Customer & Delivery / Event Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#f9f7f2] border border-[#eae3d6] p-4 text-[13.5px]">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                    {record.kind === "event"
                      ? pick("Data Peserta", "Participant Info")
                      : pick("Data Konsumen", "Customer Info")}
                  </span>
                  <p className="mt-1 font-bold text-[#1e3122]">{record.customerName}</p>
                  <p className="text-[#4c5b53]">{record.whatsapp}</p>
                  {record.email && <p className="text-[#4c5b53]">{record.email}</p>}
                </div>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a]">
                    {record.kind === "event"
                      ? pick("Jadwal & Pembayaran", "Schedule & Payment")
                      : pick("Pengiriman & Pembayaran", "Delivery & Payment")}
                  </span>
                  {record.kind === "event" && record.eventDetails ? (
                    <>
                      <p className="mt-1 font-semibold text-[#1e3122]">
                        {record.eventDetails.scheduledDate}
                      </p>
                      <p className="text-[#4c5b53] text-[12.5px]">
                        {record.eventDetails.subLabel}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="mt-1 font-semibold text-[#1e3122]">
                        {deliveryLabel(record.deliveryMethod)}
                      </p>
                      {record.deliveryMethod !== "pickup" && record.address && (
                        <p className="text-[#4c5b53] text-[12.5px]">
                          {record.address}
                          {record.city ? `, ${record.city}` : ""}
                        </p>
                      )}
                    </>
                  )}
                  <p className="mt-1 text-[#2c4330] font-semibold">
                    {record.paymentMethod === "qris"
                      ? "QRIS"
                      : `Transfer Bank ${record.selectedBank || "BCA"}`}
                  </p>
                </div>
              </div>

              {/* Order / Event Items */}
              <div>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#55635a] mb-3">
                  {record.kind === "event"
                    ? pick("Rincian Event", "Event Summary")
                    : pick("Rincian Pesanan", "Order Details")}
                </h3>

                {record.kind === "event" && record.eventDetails ? (
                  <div className="py-3 border-y border-[#efe9dc] flex items-center justify-between gap-3 text-[14px]">
                    <div className="min-w-0">
                      <p className="font-bold text-[#1e3122]">
                        {record.eventDetails.eventTitle}
                      </p>
                      <p className="text-[12.5px] text-[#6d7871]">
                        {record.eventDetails.subLabel} · {record.eventDetails.pricingNote}
                      </p>
                    </div>
                    <span className="font-bold text-[#1e3122] tabular-nums shrink-0">
                      {formatRupiah(record.subtotal)}
                    </span>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#efe9dc] border-y border-[#efe9dc]">
                    {record.items.map((item) => (
                      <li
                        key={`${item.id}-${item.variant ?? "def"}`}
                        className="py-3 flex items-center justify-between gap-3 text-[14px]"
                      >
                        <div className="min-w-0">
                          <span className="font-bold text-[#1e3122]">{item.name}</span>
                          {item.variant && (
                            <span className="text-[#6d7871]"> · {item.variant}</span>
                          )}
                          <span className="text-[#6d7871]"> × {item.qty}</span>
                        </div>
                        <span className="font-bold text-[#1e3122] tabular-nums shrink-0">
                          {formatRupiah(item.price * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-[14px] font-bold text-[#1e3122]">
                    {pick("Total Pembayaran", "Total Paid")}
                  </span>
                  <span className="text-[22px] font-bold text-[#ff6002] tabular-nums">
                    {formatRupiah(record.subtotal)}
                  </span>
                </div>
              </div>

              {/* Payment Proof */}
              <div className="rounded-xl border border-[#e5ded0] p-4 bg-[#f9f7f2]">
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#75817a] mb-2">
                  {pick("Bukti Pembayaran Terlampir", "Uploaded Payment Proof")}
                </span>
                <div className="flex items-center gap-3.5">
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
                        className="w-16 h-16 rounded-lg object-cover border border-[#dcd5c9] hover:opacity-90 transition-opacity"
                      />
                    </a>
                  ) : (
                    <div className="w-14 h-14 rounded-lg bg-white border border-[#dcd5c9] flex items-center justify-center text-[#2c4330] shrink-0">
                      <FileImage className="w-6 h-6" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#1e3122] truncate">
                      {record.proofFileName || "Bukti pembayaran"}
                    </p>
                    <p className="text-[12.5px] text-[#5c6961]">
                      {pick("Pengirim:", "Sender:")} {record.senderName || record.customerName}
                    </p>
                    {record.proofUrl && record.proofUrl.startsWith("http") && (
                      <a
                        href={record.proofUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[12px] font-semibold text-[#ff6002] hover:underline"
                      >
                        {pick("Lihat file bukti →", "Open proof file →")}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Calm Assurance Note */}
              <div className="rounded-xl bg-[#f4f8f5] border border-[#d6e4d9] px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#284430]">
                <ShieldCheck className="w-4 h-4 text-[#3f6b47] shrink-0 mt-0.5" />
                <span>
                  {record.waAdminNotified
                    ? pick(
                        "Notifikasi otomatis sudah langsung dikirim ke WhatsApp Admin Javanica. Tombol WhatsApp di bawah hanya opsional jika ingin chat langsung.",
                        "An automatic notification was sent to Javanica's Admin WhatsApp. The WhatsApp button below is optional if you'd like to chat directly."
                      )
                    : pick(
                        "Bukti transaksimu sudah tercatat. Kamu boleh klik tombol WhatsApp di bawah jika ingin mempercepat respon admin.",
                        "Your transaction is recorded. Feel free to tap WhatsApp below if you want faster admin confirmation."
                      )}
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(record)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 h-12 px-5 rounded-xl bg-[#ff6002] hover:bg-[#e85500] text-white font-bold text-[13.5px] uppercase tracking-[0.05em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {pick(
                      "Chat Admin via WhatsApp (Opsional)",
                      "Chat Admin via WhatsApp (Optional)"
                    )}
                  </span>
                </a>
                <Link
                  href={record.kind === "event" ? "/events" : "/shop"}
                  className="h-12 px-5 rounded-xl border border-[#dcd5c9] bg-white hover:bg-[#f7f4ee] text-[#1e3122] font-bold text-[13.5px] inline-flex items-center justify-center transition-colors"
                >
                  {record.kind === "event"
                    ? pick("Kembali ke Events", "Back to Events")
                    : pick("Kembali ke Katalog", "Back to Shop")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
