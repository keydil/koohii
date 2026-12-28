import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout & Transaksi",
  description:
    "Modul transaksi pemesanan biji kopi & pendaftaran event Javanica Coffee & Roastery Bandung — pembayaran QRIS & Transfer Bank dengan upload bukti pembayaran.",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f9f7f2]" />}>
      <CheckoutClient />
    </Suspense>
  );
}
