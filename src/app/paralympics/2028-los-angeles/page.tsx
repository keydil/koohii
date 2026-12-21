import React from "react";
import Link from "next/link";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";

export default function TeaHousePage() {
  return (
    <div className="bg-white">
      <SubpageBanner
        title="KOOHII TEA HOUSE"
        subtitle="UJI CEREMONIAL MATCHA · SHIZUOKA SENCHA · ROASTED HOJICHA"
        theme="lead"
      />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-10 lg:gap-14 items-start">
            <div className="flex flex-col gap-6 text-[16px] lg:text-[17px] leading-[175%] text-[#2a332d]">
              <p className="text-[19px] lg:text-[21px] font-semibold text-[#0a1f16] leading-[155%]">
                Alongside our specialty coffee bar, Koohii Tea House honours centuries-old Japanese
                tea-leaf craft—serving single-cultivar ceremonial matcha, bright first-flush sencha,
                and deeply aromatic roasted hojicha.
              </p>

              <p>
                Every tea leaf is sourced directly from family-run gardens in Uji, Kyoto and
                Shizuoka, milled slowly on granite stone wheels and whisked to order. Explore our
                full steeping ratios on the{" "}
                <Link href="/lead/index" className="text-[#2d7a4f] underline font-semibold">
                  Tea &amp; Matcha Craft Hub
                </Link>
                .
              </p>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#0a1f16] mb-3">
                  SEASONAL TEA MENU
                </h3>
                <p>
                  Taste pure Usucha ceremonial matcha, silky iced Uji Matcha Latte over crystal ice,
                  slow-steeped Mizudashi cold green tea, and smoky evening Hojicha brewed in black
                  cast-iron kyusu teapots.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#0a1f16] mb-3">
                  TEA CEREMONY SESSIONS
                </h3>
                <p>
                  Reserve a guided three-course tea leaf flight—comparing raw tencha, hand-whisked
                  matcha, and charcoal-roasted hojicha—via our{" "}
                  <Link href="/calendar/index" className="text-[#2d7a4f] underline font-semibold">
                    Events Calendar
                  </Link>
                  .
                </p>
              </div>
            </div>

            <aside className="bg-[#f7f4ee] rounded-lg border border-[#e8e1d5] p-8 flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#0e291e] to-[#2d7a4f] text-white flex flex-col items-center justify-center shadow-lg border-4 border-[#e8dec8]">
                <span className="text-[28px] font-extrabold tracking-tight leading-none text-[#e8dec8]">
                  抹茶 · 茶
                </span>
                <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff7f33]">
                  UJI TEA HOUSE
                </span>
              </div>
              <p className="mt-5 text-[14px] text-[#4c524e] leading-relaxed">
                Single-Cultivar Japanese Green Tea · Stone-Milled Ceremonial Matcha · Daily Steeping
                Bar.
              </p>
              <div className="mt-6">
                <SkewedButton href="/lead/index" size="sm">
                  Explore Tea Craft
                </SkewedButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
