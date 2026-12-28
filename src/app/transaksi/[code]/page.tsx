import React from "react";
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
  return <TransactionReceiptClient orderCode={decodeURIComponent(code)} />;
}
