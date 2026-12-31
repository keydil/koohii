import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { DEFAULT_SHIPPING_RATES, ShippingRateItem } from "@/lib/shippingRates";

export const runtime = "nodejs";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      source: "default",
      rates: DEFAULT_SHIPPING_RATES,
    });
  }

  try {
    const { data, error } = await supabase
      .from("shipping_rates")
      .select("id, code, delivery_type, region_name, courier_name, estimate_etd, price")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("price", { ascending: true });

    if (error || !data || data.length === 0) {
      return NextResponse.json({
        ok: true,
        source: "default",
        rates: DEFAULT_SHIPPING_RATES,
      });
    }

    const rates: ShippingRateItem[] = data.map((row) => ({
      id: String(row.id),
      code: String(row.code),
      deliveryType: row.delivery_type === "instant" ? "instant" : "ekspedisi",
      regionName: String(row.region_name),
      courierName: String(row.courier_name),
      estimateEtd: String(row.estimate_etd || "1-3 hari"),
      price: Number(row.price || 0),
    }));

    return NextResponse.json({
      ok: true,
      source: "supabase",
      rates,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      source: "default",
      rates: DEFAULT_SHIPPING_RATES,
    });
  }
}
