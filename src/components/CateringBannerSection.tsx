import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { SkewedButton } from "./SkewedButton";

export function CateringBannerSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="wc-container">
        <div className="relative rounded-xl overflow-hidden bg-[#0e291e] text-white grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] shadow-xl">
          {/* Left Content */}
          <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center gap-5 relative z-10">
            <span className="inline-flex items-center gap-2 text-[#ff7f33] text-[13px] font-bold uppercase tracking-[0.14em]">
              <Sparkles className="w-4 h-4" />
              MOBILE ESPRESSO &amp; MATCHA BAR
            </span>
            <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] font-bold uppercase leading-[110%]">
              BRING KOOHII COFFEE CART TO YOUR EVENT
            </h2>
            <p className="text-[16px] lg:text-[17px] leading-[165%] text-[#e8dec8]/90 max-w-xl">
              From office town halls and brand launches to intimate weddings, our live espresso &amp;
              ceremonial matcha cart serves handcrafted cups straight to your guests.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] text-white/90 pt-1">
              {[
                "Starting from 100 cups / 3 hours",
                "Live Espresso + Uji Matcha Whisking",
                "Custom Co-Branded Cup Sleeves",
                "Wholesale Beans & Bottled Boxes",
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7ad09d] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-4">
              <SkewedButton href="/partnership">BOOK COFFEE CART</SkewedButton>
              <SkewedButton href="/events" className="before:bg-[#2d7a4f] hover:before:bg-[#3b9463]">
                VIEW PROMOS
              </SkewedButton>
            </div>
          </div>

          {/* Right Slanted Visual */}
          <div className="relative min-h-[280px] lg:min-h-full bg-[#ff6002]">
            <div className="w-full h-full lg:[clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)] overflow-hidden">
              <img
                src="/images/news-3.jpg"
                alt="Koohii Mobile Espresso & Matcha Bar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
