"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SubpageBanner } from "@/components/SubpageBanner";
import { BeansCatalogSection } from "@/components/BeansCatalogSection";
import { BeanCategory } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import { ShopeeBadge, TokopediaBadge } from "@/components/MarketplaceLogos";

const VALID_CATS: BeanCategory[] = ["HOUSE BLEND", "SINGLE ORIGIN", "GREEN BEANS"];

function ShopBeansContent() {
  const searchParams = useSearchParams();
  const brand = getBrandIdentity();
  const rawCat = (searchParams.get("category") || "ALL") as "ALL" | BeanCategory;
  const initialCategory = VALID_CATS.includes(rawCat as BeanCategory) ? rawCat : "ALL";

  return (
    <div className="bg-white">
      <SubpageBanner
        title="ROASTED BEANS & GREEN BEANS"
        subtitle="HOUSE BLENDS · SINGLE ORIGIN JAWA BARAT · CUSTOM GILINGAN ON REQUEST"
        theme="boulder"
        variant="tall-slanted"
      />

      {/* Quick Marketplace Bar */}
      <div className="bg-[#f7f4ee] border-b border-[#e8e1d5]">
        <div className="wc-container py-3.5 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <span className="font-semibold text-[#2a332d]">
            Bisa pesan langsung via <strong>Keranjang WhatsApp</strong> di sini, ambil di{" "}
            <strong>Jl. BKR 155 Bandung</strong>, atau checkout lewat marketplace resmi:
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <TokopediaBadge href={brand.marketplaces.tokopedia} variant="compact" />
            <ShopeeBadge href={brand.marketplaces.shopee} variant="compact" />
          </div>
        </div>
      </div>

      <BeansCatalogSection mode="fullpage" initialCategory={initialCategory} />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ShopBeansContent />
    </Suspense>
  );
}
