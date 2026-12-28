"use client";

import React from "react";
import { getBrandIdentity } from "@/lib/brandConfig";
import { SkewedButton } from "./SkewedButton";
import { GoFoodBadge, ShopeeBadge, TokopediaBadge } from "./MarketplaceLogos";
import { ScrollReveal } from "./ScrollReveal";
import { useLanguage } from "./LanguageContext";

export function BandungFlagshipSection() {
  const brand = getBrandIdentity();
  const { pick } = useLanguage();

  return (
    <section id="bandung-roastery" className="py-16 lg:py-24 bg-white">
      <div className="wc-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 xl:gap-16 items-center">
          {/* Left: Clean Architectural Roastery Photo */}
          <ScrollReveal>
            <div className="relative aspect-[16/10] overflow-hidden bg-[#ff6002] group">
              <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                <img
                  src="/images/news-3.jpg"
                  alt="Javanica Coffee & Roastery Jl. BKR 155 Bandung"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </figure>
            </div>
            <p className="mt-3 text-[12px] uppercase tracking-[0.1em] text-[#7a827d]">
              {pick(
                "Mesin roaster & grinder tepat di depan pintu — aroma sangrai segar setiap hari.",
                "In-house roaster & front-door grinder — freshly roasted aroma every day."
              )}
            </p>
          </ScrollReveal>

          {/* Right: Clean Structured Store Information */}
          <ScrollReveal delay={110} className="flex flex-col gap-6">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#3f6b47]">
                {pick("SATU-SATUNYA OUTLET & ROASTERY", "OUR ONLY FLAGSHIP ROASTERY")}
              </span>
              <h2 className="mt-1.5 text-[32px] lg:text-[44px] font-bold uppercase leading-[108%] text-[#1e3122]">
                JL. BKR NO. 155, BANDUNG
              </h2>
            </div>

            <p className="text-[16px] leading-[170%] text-[#3a443e]">
              {pick(
                "Datang langsung untuk melihat rak biji kopi Jawa Barat, mencium aroma mesin sangrai kami, dan minta gilingan presisi sesuai alat seduh di rumah — atau duduk santai di bar.",
                "Visit us to browse our West Java bean shelves, experience the aroma of our roaster firsthand, get your beans ground precisely for home brewing, or unwind at the bar."
              )}
            </p>

            {/* Hairline Editorial Info Table */}
            <dl className="border-y border-[#e5ded0] divide-y divide-[#ece6dc] text-[14px]">
              <div className="py-3.5 grid grid-cols-[110px_1fr] gap-4">
                <dt className="font-bold uppercase tracking-[0.08em] text-[#6d7670] text-[12px]">
                  {pick("ALAMAT", "ADDRESS")}
                </dt>
                <dd className="text-[#1e3122] font-medium">
                  Jl. BKR No. 155, Cigereleng, Kec. Regol, Bandung{" "}
                  <span className="text-[#6d7670]">
                    {pick("(sebelah sebelum Patung Ikan)", "(right before Patung Ikan landmark)")}
                  </span>
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-[110px_1fr] gap-4">
                <dt className="font-bold uppercase tracking-[0.08em] text-[#6d7670] text-[12px]">
                  {pick("JAM BUKA", "HOURS")}
                </dt>
                <dd className="text-[#1e3122] font-medium">
                  {pick("Senin – Sabtu, 09.00 – 18.00 WIB", "Monday – Saturday, 09:00 – 18:00 WIB")}{" "}
                  <span className="text-[#ff6002] font-semibold">
                    · {pick("Minggu Tutup", "Closed Sunday")}
                  </span>
                </dd>
              </div>
              <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-center">
                <dt className="font-bold uppercase tracking-[0.08em] text-[#6d7670] text-[12px]">
                  ONLINE
                </dt>
                <dd className="flex flex-wrap items-center gap-2.5">
                  <TokopediaBadge href={brand.marketplaces.tokopedia} variant="compact" />
                  <ShopeeBadge href={brand.marketplaces.shopee} variant="compact" />
                  <GoFoodBadge href={brand.marketplaces.gofood} variant="compact" />
                </dd>
              </div>
            </dl>

            <div className="pt-1">
              <SkewedButton href={brand.mapsUrl} size="sm">
                {pick("BUKA GOOGLE MAPS", "OPEN GOOGLE MAPS")}
              </SkewedButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
