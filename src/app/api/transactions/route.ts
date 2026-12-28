import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, PAYMENT_PROOFS_BUCKET } from "@/lib/supabaseAdmin";
import { sendFonnteWhatsApp } from "@/lib/fonnte";
import type {
  TransactionDeliveryMethod,
  TransactionKind,
  TransactionPaymentMethod,
  TransactionRecord,
} from "@/lib/transactions";
import type { BagItem } from "@/components/CartContext";
import type { EventBookingDraft } from "@/data/eventsData";
import { formatRupiah } from "@/data/javanicaContent";

export const runtime = "nodejs";

const MAX_PROOF_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "application/pdf",
]);

interface IncomingPayload {
  kind: TransactionKind;
  customerName: string;
  whatsapp: string;
  email?: string;
  deliveryMethod?: TransactionDeliveryMethod;
  city?: string;
  address?: string;
  notes?: string;
  items?: BagItem[];
  eventDetails?: EventBookingDraft | null;
  subtotal: number;
  paymentMethod: TransactionPaymentMethod;
  selectedBank?: string;
  senderName?: string;
}

function generateOrderCode(kind: TransactionKind): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return kind === "event" ? `JVN-EVT-${y}${m}${d}-${rand}` : `JVN-${y}${m}${d}-${rand}`;
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
}

function getDeliveryLabel(method?: TransactionDeliveryMethod): string {
  if (method === "instant") return "Kurir Instan Bandung";
  if (method === "ekspedisi") return "Ekspedisi Luar Kota";
  return "Ambil di Roastery (Jl. BKR 155)";
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const rawPayload = formData.get("payload");
    const proofFile = formData.get("proof");

    if (typeof rawPayload !== "string") {
      return NextResponse.json(
        { ok: false, error: "Payload transaksi tidak ditemukan." },
        { status: 400 }
      );
    }

    let payload: IncomingPayload;
    try {
      payload = JSON.parse(rawPayload) as IncomingPayload;
    } catch {
      return NextResponse.json(
        { ok: false, error: "Format payload transaksi tidak valid." },
        { status: 400 }
      );
    }

    const kind: TransactionKind = payload.kind === "event" ? "event" : "shop";
    const customerName = String(payload.customerName || "").trim();
    const whatsapp = String(payload.whatsapp || "").trim();
    const email = String(payload.email || "").trim();
    const city = String(payload.city || "").trim();
    const address = String(payload.address || "").trim();
    const notes = String(payload.notes || "").trim();
    const senderName = String(payload.senderName || "").trim() || customerName;
    const paymentMethod: TransactionPaymentMethod =
      payload.paymentMethod === "bank_transfer" ? "bank_transfer" : "qris";
    const selectedBank =
      paymentMethod === "bank_transfer" ? String(payload.selectedBank || "BCA").trim() : undefined;
    const deliveryMethod: TransactionDeliveryMethod | undefined =
      kind === "shop" ? payload.deliveryMethod || "pickup" : undefined;
    const items: BagItem[] = Array.isArray(payload.items) ? payload.items : [];
    const eventDetails: EventBookingDraft | null =
      kind === "event" && payload.eventDetails ? payload.eventDetails : null;
    const subtotal = Number(payload.subtotal || 0);

    if (!customerName || whatsapp.replace(/\D/g, "").length < 9) {
      return NextResponse.json(
        { ok: false, error: "Nama lengkap dan nomor WhatsApp aktif wajib diisi." },
        { status: 400 }
      );
    }

    if (kind === "shop" && items.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Daftar produk pesanan tidak boleh kosong." },
        { status: 400 }
      );
    }

    if (kind === "event" && !eventDetails) {
      return NextResponse.json(
        { ok: false, error: "Detail pendaftaran event tidak ditemukan." },
        { status: 400 }
      );
    }

    if (!(proofFile instanceof File) || proofFile.size === 0) {
      return NextResponse.json(
        { ok: false, error: "Bukti pembayaran wajib diunggah." },
        { status: 400 }
      );
    }

    if (proofFile.size > MAX_PROOF_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Ukuran file bukti pembayaran maksimal 5 MB." },
        { status: 400 }
      );
    }

    const mimeType = proofFile.type || "application/octet-stream";
    if (!ALLOWED_MIME_TYPES.has(mimeType) && !mimeType.startsWith("image/")) {
      return NextResponse.json(
        { ok: false, error: "Format bukti bayar harus berupa gambar (JPG/PNG/WebP) atau PDF." },
        { status: 400 }
      );
    }

    const orderCode = generateOrderCode(kind);
    const createdAt = new Date().toISOString();
    const proofIsPdf = mimeType === "application/pdf";
    const safeFileName = sanitizeFilename(proofFile.name || "bukti-bayar.jpg");

    let proofUrl: string | null = null;
    let proofPath: string | null = null;
    let persistedToSupabase = false;

    const supabase = getSupabaseAdmin();

    if (supabase) {
      const arrayBuf = await proofFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuf);
      proofPath = `${orderCode}/${Date.now()}-${safeFileName}`;

      const { error: uploadErr } = await supabase.storage
        .from(PAYMENT_PROOFS_BUCKET)
        .upload(proofPath, buffer, {
          contentType: mimeType,
          upsert: true,
        });

      if (uploadErr) {
        console.error("[Supabase Storage Upload Error]", uploadErr);
        return NextResponse.json(
          {
            ok: false,
            error: `Gagal mengunggah bukti pembayaran ke server (${uploadErr.message}).`,
          },
          { status: 500 }
        );
      }

      const { data: pubData } = supabase.storage
        .from(PAYMENT_PROOFS_BUCKET)
        .getPublicUrl(proofPath);
      proofUrl = pubData.publicUrl;

      const { error: insertErr } = await supabase.from("transactions").insert({
        order_code: orderCode,
        kind,
        status: "pending_verification",
        customer_name: customerName,
        whatsapp,
        email: email || null,
        delivery_method: deliveryMethod || null,
        city: city || null,
        address: address || null,
        notes: notes || null,
        items,
        event_details: eventDetails,
        subtotal,
        payment_method: paymentMethod,
        selected_bank: selectedBank || null,
        sender_name: senderName,
        proof_url: proofUrl,
        proof_path: proofPath,
        proof_file_name: proofFile.name,
        proof_is_pdf: proofIsPdf,
        created_at: createdAt,
      });

      if (insertErr) {
        console.error("[Supabase DB Insert Error]", insertErr);
        return NextResponse.json(
          {
            ok: false,
            error: `Gagal menyimpan transaksi ke database (${insertErr.message}).`,
          },
          { status: 500 }
        );
      }

      persistedToSupabase = true;
    }

    // Build WhatsApp auto-notification messages (Fonnte)
    const siteBase =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      req.nextUrl.origin;
    const receiptUrl = `${siteBase}/transaksi/${orderCode}`;
    const paymentLabel =
      paymentMethod === "qris" ? "QRIS" : `Transfer Bank ${selectedBank || "BCA"}`;

    const summaryLines =
      kind === "event" && eventDetails
        ? [
            `Event: ${eventDetails.eventTitle}`,
            `Opsi: ${eventDetails.subLabel}`,
            `Jadwal: ${eventDetails.scheduledDate}`,
            `Lokasi: ${eventDetails.location}`,
          ]
        : [
            `Pengiriman: ${getDeliveryLabel(deliveryMethod)}`,
            ...(deliveryMethod !== "pickup" && address
              ? [`Alamat: ${address}${city ? `, ${city}` : ""}`]
              : []),
            "Item:",
            ...items.map(
              (item, idx) =>
                `${idx + 1}. ${item.name}${item.variant ? ` (${item.variant})` : ""} x${item.qty} — ${formatRupiah(item.price * item.qty)}`
            ),
          ];

    const adminMessage = [
      `*[${kind === "event" ? "PENDAFTARAN EVENT BARU" : "ORDER BARU"}] JAVANICA*`,
      `Kode: *${orderCode}*`,
      "",
      `Nama: ${customerName}`,
      `WhatsApp: ${whatsapp}`,
      ...(email ? [`Email: ${email}`] : []),
      ...(notes ? [`Catatan: ${notes}`] : []),
      "",
      ...summaryLines,
      "",
      `Total: *${formatRupiah(subtotal)}*`,
      `Metode: ${paymentLabel}`,
      `Pengirim: ${senderName}`,
      `Struk & Bukti Bayar: ${receiptUrl}`,
    ].join("\n");

    const customerMessage = [
      `Halo *${customerName}*,`,
      `Terima kasih! ${kind === "event" ? "Pendaftaran event" : "Pesanan"} & bukti pembayaran kamu di *Javanica Coffee & Roastery* sudah kami terima.`,
      "",
      `Kode Transaksi: *${orderCode}*`,
      `Total: *${formatRupiah(subtotal)}* (${paymentLabel})`,
      `Status: Menunggu Verifikasi Pembayaran`,
      "",
      `Lihat struk & status transaksimu kapan saja di sini:`,
      receiptUrl,
    ].join("\n");

    const adminWa =
      process.env.ADMIN_WA_NUMBER || process.env.NEXT_PUBLIC_BRAND_WA || "";

    const [adminRes, customerRes] = await Promise.all([
      adminWa
        ? sendFonnteWhatsApp({
            target: adminWa,
            message: adminMessage,
            imageUrl: !proofIsPdf ? proofUrl : null,
          })
        : Promise.resolve({ sent: false }),
      sendFonnteWhatsApp({
        target: whatsapp,
        message: customerMessage,
      }),
    ]);

    if (supabase && (adminRes.sent || customerRes.sent)) {
      await supabase
        .from("transactions")
        .update({
          wa_admin_notified: adminRes.sent,
          wa_customer_notified: customerRes.sent,
          updated_at: new Date().toISOString(),
        })
        .eq("order_code", orderCode);
    }

    const transaction: TransactionRecord = {
      orderCode,
      kind,
      status: "pending_verification",
      createdAt,
      customerName,
      whatsapp,
      email: email || undefined,
      deliveryMethod,
      city: city || undefined,
      address: address || undefined,
      notes: notes || undefined,
      items,
      eventDetails,
      subtotal,
      paymentMethod,
      selectedBank,
      senderName,
      proofUrl,
      proofFileName: proofFile.name,
      proofIsPdf,
      persistedToSupabase,
      waAdminNotified: adminRes.sent,
      waCustomerNotified: customerRes.sent,
    };

    return NextResponse.json({ ok: true, transaction }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/transactions Error]", err);
    return NextResponse.json(
      { ok: false, error: "Terjadi kesalahan saat memproses transaksi." },
      { status: 500 }
    );
  }
}
