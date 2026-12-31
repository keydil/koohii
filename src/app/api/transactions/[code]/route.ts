import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { TransactionRecord } from "@/lib/transactions";

export const runtime = "nodejs";

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRowToTransaction(data: Record<string, any>): TransactionRecord {
  return {
    orderCode: data.order_code,
    kind: data.kind,
    status: data.status,
    rejectionReason: data.rejection_reason || undefined,
    createdAt: data.created_at,
    customerName: data.customer_name,
    whatsapp: data.whatsapp,
    email: data.email || undefined,
    deliveryMethod: data.delivery_method || undefined,
    shippingLabel: data.shipping_label || undefined,
    shippingCost: Number(data.shipping_cost || 0),
    city: data.city || undefined,
    address: data.address || undefined,
    notes: data.notes || undefined,
    items: Array.isArray(data.items) ? data.items : [],
    eventDetails: data.event_details || null,
    subtotal: Number(data.subtotal || 0),
    paymentMethod: data.payment_method,
    selectedBank: data.selected_bank || undefined,
    senderName: data.sender_name || undefined,
    proofUrl: data.proof_url || null,
    proofFileName: data.proof_file_name || undefined,
    proofIsPdf: Boolean(data.proof_is_pdf),
    persistedToSupabase: true,
    waAdminNotified: Boolean(data.wa_admin_notified),
    waCustomerNotified: Boolean(data.wa_customer_notified),
  };
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const orderCode = decodeURIComponent(code || "").trim();

  if (!orderCode) {
    return NextResponse.json(
      { ok: false, error: "Kode transaksi tidak valid." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "SUPABASE_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("order_code", orderCode)
    .maybeSingle();

  if (error) {
    console.error("[GET /api/transactions/[code] Error]", error);
    return NextResponse.json(
      { ok: false, error: "Gagal mengambil data transaksi." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      { ok: false, error: "Transaksi tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, transaction: mapRowToTransaction(data) });
}

/**
 * Upload or re-upload payment proof:
 * - When a shop order moves from `awaiting_payment` (or `awaiting_shipping` preview) to `pending_verification`
 * - Or when a receipt was declined/rejected and the customer uploads a clearer receipt
 */
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const orderCode = decodeURIComponent(code || "").trim();

  if (!orderCode) {
    return NextResponse.json(
      { ok: false, error: "Kode transaksi tidak valid." },
      { status: 400 }
    );
  }

  try {
    const formData = await req.formData();
    const proof = formData.get("proof");
    const rawPaymentMethod = formData.get("paymentMethod");
    const rawSelectedBank = formData.get("selectedBank");
    const rawSenderName = formData.get("senderName");
    const rawShippingCost = formData.get("shippingCost");
    const rawSubtotal = formData.get("subtotal");

    if (!(proof instanceof File) || proof.size === 0) {
      return NextResponse.json(
        { ok: false, error: "File bukti pembayaran wajib dilampirkan." },
        { status: 400 }
      );
    }

    if (proof.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { ok: false, error: "Ukuran file bukti bayar maksimal 5 MB." },
        { status: 400 }
      );
    }

    const proofIsPdf =
      proof.type === "application/pdf" || proof.name.toLowerCase().endsWith(".pdf");

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({
        ok: true,
        localFallback: true,
        proofFileName: proof.name,
        proofIsPdf,
      });
    }

    const safeName = sanitizeFileName(proof.name || "proof-upload.jpg");
    const objectPath = `${orderCode}/${Date.now()}-${safeName}`;
    const arrayBuf = await proof.arrayBuffer();

    const { error: uploadErr } = await supabase.storage
      .from("payment-proofs")
      .upload(objectPath, Buffer.from(arrayBuf), {
        contentType: proof.type || "application/octet-stream",
        upsert: true,
      });

    if (uploadErr) {
      console.error("[Supabase Storage Re-upload Error]", uploadErr);
      return NextResponse.json(
        { ok: false, error: "Gagal mengunggah file bukti bayar." },
        { status: 500 }
      );
    }

    const { data: pubData } = supabase.storage
      .from("payment-proofs")
      .getPublicUrl(objectPath);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatePayload: Record<string, any> = {
      status: "pending_verification",
      rejection_reason: null,
      proof_url: pubData?.publicUrl || null,
      proof_path: objectPath,
      proof_file_name: proof.name,
      proof_is_pdf: proofIsPdf,
      updated_at: new Date().toISOString(),
    };

    if (rawPaymentMethod === "qris" || rawPaymentMethod === "bank_transfer") {
      updatePayload.payment_method = rawPaymentMethod;
      updatePayload.selected_bank =
        rawPaymentMethod === "bank_transfer"
          ? String(rawSelectedBank || "BCA").trim()
          : null;
    }

    if (typeof rawSenderName === "string" && rawSenderName.trim()) {
      updatePayload.sender_name = rawSenderName.trim();
    }

    if (typeof rawShippingCost === "string" && rawShippingCost.trim() !== "") {
      const parsedShip = Number(rawShippingCost);
      if (Number.isFinite(parsedShip) && parsedShip >= 0) {
        updatePayload.shipping_cost = Math.round(parsedShip);
      }
    }

    if (typeof rawSubtotal === "string" && rawSubtotal.trim() !== "") {
      const parsedSub = Number(rawSubtotal);
      if (Number.isFinite(parsedSub) && parsedSub >= 0) {
        updatePayload.subtotal = Math.round(parsedSub);
      }
    }

    const { data: updated, error: updateErr } = await supabase
      .from("transactions")
      .update(updatePayload)
      .eq("order_code", orderCode)
      .select("*")
      .maybeSingle();

    if (updateErr || !updated) {
      console.error("[Supabase Transaction Re-upload Update Error]", updateErr);
      return NextResponse.json(
        { ok: false, error: "Gagal memperbarui data transaksi." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      transaction: mapRowToTransaction(updated),
    });
  } catch (err) {
    console.error("[PATCH /api/transactions/[code] Error]", err);
    return NextResponse.json(
      { ok: false, error: "Terjadi kesalahan saat mengunggah ulang bukti bayar." },
      { status: 500 }
    );
  }
}
