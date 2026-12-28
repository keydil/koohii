"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SubpageBanner } from "@/components/SubpageBanner";
import { BeansCatalogSection } from "@/components/BeansCatalogSection";
import { BeanCategory } from "@/data/javanicaContent";
import { useLanguage } from "@/components/LanguageContext";

const VALID_CATS: BeanCategory[] = ["HOUSE BLEND", "SINGLE ORIGIN", "GREEN BEANS"];

function ShopBeansContent() {
  const searchParams = useSearchParams();
  const { pick } = useLanguage();
  const rawCat = (searchParams.get("category") || "ALL") as "ALL" | BeanCategory;
  const initialCategory = VALID_CATS.includes(rawCat as BeanCategory) ? rawCat : "ALL";

  return (
    <div className="bg-[#f9f7f2]">
      <SubpageBanner title={pick("SHOP", "SHOP")} theme="silver" />
      <BeansCatalogSection mode="fullpage" initialCategory={initialCategory} />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f9f7f2]" />}>
      <ShopBeansContent />
    </Suspense>
  );
}
