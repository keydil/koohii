"use client";

import React, { useState } from "react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { SkewedButton } from "@/components/SkewedButton";

const GUIDES = [
  {
    id: "espresso",
    label: "ESPRESSO",
    title: "House Espresso Extraction",
    dose: "19g",
    yieldAmount: "38g – 40g",
    temp: "93°C",
    time: "28 – 30 sec",
    image: "/images/news-1.jpg",
    steps: [
      "Grind 19g of freshly rested Koohii House Espresso Blend to fine, uniform espresso texture.",
      "Distribute evenly with a WDT tool and tamp level at firm consistent pressure.",
      "Lock in immediately and extract at 9 bars aiming for syrupy tiger-striped crema by second 7.",
      "Stop the shot at 38g–40g yield (~29 seconds). Stir gently before sipping or pouring steamed milk.",
    ],
  },
  {
    id: "matcha",
    label: "CEREMONIAL MATCHA",
    title: "Uji Usucha Whisking Ritual",
    dose: "2g",
    yieldAmount: "60ml Water",
    temp: "78°C",
    time: "45 sec",
    image: "/images/video-2.jpg",
    steps: [
      "Pre-warm your ceramic chawan and soak the bamboo chasen tines briefly in warm water.",
      "Sift 2g of first-harvest Uji ceremonial matcha through a fine mesh strainer to eliminate clumps.",
      "Add 60ml of 78°C soft mineral water (never boiling, which scorches delicate tea leaves).",
      "Whisk briskly in a tight 'M' or 'W' motion using your wrist until a fine jade microfoam crowns the surface.",
    ],
  },
  {
    id: "pourover",
    label: "V60 POUR OVER",
    title: "Kyoto 4:6 Hand-Drip Method",
    dose: "15g",
    yieldAmount: "250ml Water",
    temp: "92°C",
    time: "2:45 min",
    image: "/images/video-3.jpg",
    steps: [
      "Rinse paper filter thoroughly with hot water to preheat the glass server and remove paper taste.",
      "Add 15g medium-coarse ground Gayo Honey beans and pour 45ml water for a 40-second aromatic bloom.",
      "Pour a second 55ml circle to lock in sweetness (first 40% controls acidity/sweetness balance).",
      "Finish with three steady 50ml pours every 35 seconds for a crisp, sparkling drawdown by 2:45.",
    ],
  },
  {
    id: "coldbrew",
    label: "COLD BREW & TEA",
    title: "Mizudashi Cold-Steep Sencha",
    dose: "10g",
    yieldAmount: "600ml Cold Water",
    temp: "4°C – 8°C",
    time: "8 Hours",
    image: "/images/calendar-bg.jpg",
    steps: [
      "Place 10g whole Shizuoka sencha leaves into a clean glass carafe or filter bottle.",
      "Pour 600ml chilled soft spring water gently over the leaves with a handful of clear ice.",
      "Refrigerate for 8 hours overnight—cold extraction unlocks sweet L-theanine with zero bitterness.",
      "Swirl gently and pour into chilled glassware for a refreshing botanical afternoon cup.",
    ],
  },
];

export default function BrewGuidesPage() {
  const [activeId, setActiveId] = useState(GUIDES[0].id);
  const guide = GUIDES.find((g) => g.id === activeId) || GUIDES[0];

  return (
    <div className="bg-white">
      <SubpageBanner
        title="HOME BREW GUIDES"
        subtitle="RECIPES & RATIOS STRAIGHT FROM KOOHII HEAD BARISTAS"
        theme="silver"
      />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1220px]">
          {/* Guide Selector Tabs */}
          <div className="flex flex-wrap gap-2 pb-6 mb-10 border-b border-[#e8e1d5]">
            {GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveId(g.id)}
                className={[
                  "px-5 py-2.5 rounded text-[13px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                  activeId === g.id
                    ? "bg-[#ff6002] text-white"
                    : "bg-[#f7f4ee] text-[#0e291e] hover:bg-[#e8dec8]",
                ].join(" ")}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#0e291e] shadow-lg">
              <img
                src={guide.image}
                alt={guide.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2d7a4f]">
                KOOHII CRAFT RECIPE
              </span>
              <h2 className="mt-1 text-[30px] lg:text-[38px] font-bold text-[#0a1f16]">
                {guide.title}
              </h2>

              {/* 4 Key Brew Specs */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { k: "DOSE", v: guide.dose },
                  { k: "YIELD", v: guide.yieldAmount },
                  { k: "TEMP", v: guide.temp },
                  { k: "TIME", v: guide.time },
                ].map((spec) => (
                  <div
                    key={spec.k}
                    className="p-3.5 rounded-lg bg-[#f7f4ee] border border-[#e8e1d5]"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5b6961]">
                      {spec.k}
                    </p>
                    <p className="mt-1 text-[16px] font-bold text-[#ff6002]">{spec.v}</p>
                  </div>
                ))}
              </div>

              {/* Numbered Steps */}
              <ol className="mt-8 flex flex-col gap-4">
                {guide.steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#0e291e] text-[#ff7f33] font-bold text-sm flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-[15px] lg:text-[16px] leading-relaxed text-[#2a332d] pt-0.5">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <SkewedButton href="/shop" size="sm">
                  SHOP BEANS &amp; MATCHA
                </SkewedButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
