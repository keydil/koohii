import React from "react";
import { Clock, Coffee, Flame, MapPin, ShoppingBag } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { getBrandIdentity } from "@/lib/brandConfig";
import { GoFoodBadge, ShopeeBadge, TokopediaBadge } from "@/components/MarketplaceLogos";

export default function VisitBandungRoasteryPage() {
  const brand = getBrandIdentity();

  return (
    <div className="bg-white">
      <SubpageBanner
        title="VISIT US · BANDUNG"
        subtitle="SINGLE FLAGSHIP ROASTERY & COFFEE BAR · JL. BKR NO. 155, CIGERELENG"
        theme="silver"
        variant="tall-slanted"
      />

      <section className="py-8 lg:py-16">
        <div className="wc-container max-w-[1220px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-6 lg:gap-x-12 xl:gap-x-14 lg:gap-y-6 items-start">
            {/* 1. Store Visual (First on both Mobile & Desktop Left-Top) */}
            <div className="lg:col-start-1 lg:row-start-1 relative rounded-xl overflow-hidden bg-[#ff6002] shadow-sm aspect-[16/10]">
              <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                <img
                  src="/images/news-3.jpg"
                  alt="Javanica Coffee & Roastery Jl. BKR 155 Bandung"
                  className="w-full h-full object-cover"
                />
              </figure>
              <span className="absolute top-3.5 left-3.5 px-3 py-1 bg-[#2c4330]/90 text-[#ebe0be] text-[10.5px] font-bold uppercase tracking-widest rounded-xs">
                BANDUNG ONLY · ONE FLAGSHIP
              </span>
            </div>

            {/* 2. Address, Hours & Maps CTA (Immediately below photo on Mobile; Right Column on Desktop) */}
            <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 bg-[#f7f4ee] rounded-xl border border-[#e8e1d5] p-6 sm:p-7 lg:p-9 flex flex-col gap-5 sm:gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3f6b47]">
                  ALAMAT RESMI · BANDUNG ONLY
                </span>
                <h2 className="mt-1 text-[24px] sm:text-[28px] lg:text-[34px] font-bold uppercase text-[#1e3122] leading-tight">
                  JAVANICA COFFEE &amp; ROASTERY
                </h2>
              </div>

              <div className="flex flex-col gap-4 text-[14.5px] sm:text-[15px] text-[#2a332d]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#ff6002] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#1e3122]">{brand.storeAddress}</p>
                    <p className="text-[13px] sm:text-sm text-[#5b6961] mt-0.5">
                      {brand.storeLandmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#3f6b47] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#1e3122]">{brand.storeHours}</p>
                    <p className="text-[13px] sm:text-sm font-semibold text-[#ff6002]">
                      {brand.storeClosedDay}
                    </p>
                  </div>
                </div>
              </div>

              <hr className="border-[#e3dcd0]" />

              <div className="flex flex-col gap-3">
                <SkewedButton href={brand.mapsUrl} className="w-full">
                  BUKA DI GOOGLE MAPS
                </SkewedButton>

                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                  <TokopediaBadge href={brand.marketplaces.tokopedia} variant="compact" />
                  <ShopeeBadge href={brand.marketplaces.shopee} variant="compact" />
                  <GoFoodBadge href={brand.marketplaces.gofood} variant="compact" />
                </div>
              </div>
            </div>

            {/* 3. Experience Highlights (Below Address on Mobile; Left-Bottom under Photo on Desktop) */}
            <div className="lg:col-start-1 lg:row-start-2 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="p-4 sm:p-5 rounded-lg bg-[#f7f4ee] border border-[#e8e1d5] flex sm:flex-col items-start gap-3 sm:gap-0">
                <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-[#ff6002] shrink-0 mt-0.5 sm:mt-0" />
                <div>
                  <h3 className="sm:mt-3 text-[14px] sm:text-[15px] font-bold uppercase text-[#1e3122]">
                    ON-SITE ROASTING
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[12.5px] sm:text-[13px] text-[#4c524e] leading-snug">
                    Mesin sangrai &amp; pipa cerobong aktif di toko — jaminan biji selalu fresh.
                  </p>
                </div>
              </div>
              <div className="p-4 sm:p-5 rounded-lg bg-[#f7f4ee] border border-[#e8e1d5] flex sm:flex-col items-start gap-3 sm:gap-0">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[#3f6b47] shrink-0 mt-0.5 sm:mt-0" />
                <div>
                  <h3 className="sm:mt-3 text-[14px] sm:text-[15px] font-bold uppercase text-[#1e3122]">
                    FRONT-DOOR GRINDER
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[12.5px] sm:text-[13px] text-[#4c524e] leading-snug">
                    Beli biji utuh atau langsung giling halus/sedang/kasar tepat di depan pintu.
                  </p>
                </div>
              </div>
              <div className="p-4 sm:p-5 rounded-lg bg-[#f7f4ee] border border-[#e8e1d5] flex sm:flex-col items-start gap-3 sm:gap-0">
                <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-[#b5621e] shrink-0 mt-0.5 sm:mt-0" />
                <div>
                  <h3 className="sm:mt-3 text-[14px] sm:text-[15px] font-bold uppercase text-[#1e3122]">
                    TASTING BAR
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[12.5px] sm:text-[13px] text-[#4c524e] leading-snug">
                    Cobain Espresso, Ceremonial Matcha, &amp; Lemon Japanese Coffee sambil belanja
                    beans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
