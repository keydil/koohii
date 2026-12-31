import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TransactionReceiptClient } from "@/components/TransactionReceiptClient";

export const metadata: Metadata = {
  title: "Struk Transaksi",
  description: "Status & struk transaksi pemesanan Javanica Coffee & Roastery Bandung.",
};

export default async function TransactionReceiptPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-[#f9f7f2]" />}>
      <TransactionReceiptClient orderCode={decodeURIComponent(code)} />
    </Suspense>
  );
}
