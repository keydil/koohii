import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { TransactionRecord } from "@/lib/transactions";

export const runtime = "nodejs";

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

  const transaction: TransactionRecord = {
    orderCode: data.order_code,
    kind: data.kind,
    status: data.status,
    createdAt: data.created_at,
    customerName: data.customer_name,
    whatsapp: data.whatsapp,
    email: data.email || undefined,
    deliveryMethod: data.delivery_method || undefined,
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

  return NextResponse.json({ ok: true, transaction });
}
