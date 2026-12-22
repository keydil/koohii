"use client";

import React, { useState } from "react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { SkewedButton } from "@/components/SkewedButton";
import { GRIND_OPTIONS } from "@/data/javanicaContent";

const GUIDES = [
  {
    id: "espresso",
    label: "ESPRESSO · FULL MOON",
    title: "House Espresso (Full Moon / Aurora)",
    grind: "Fine (Halus)",
    dose: "18g – 19g",
    yieldAmount: "36g – 40g",
    temp: "93°C",
    time: "27 – 30 sec",
    image: "/images/news-1.jpg",
    steps: [
      "Gunakan biji Full Moon (100% Arabica) atau Aurora (50:50) dengan gilingan Fine.",
      "Distribusi bubuk kopi secara merata di portafilter lalu tamp rata dan mantap.",
      "Ekstraksi 9 bar — targetkan crema keemasan keluar stabil di detik ke-6 sampai ke-8.",
      "Stop di 38g dalam ~29 detik. Cocok langsung diminum, jadi Americano, atau basis Es Kopi Susu.",
    ],
  },
  {
    id: "lemon-japanese",
    label: "LEMON JAPANESE COFFEE",
    title: "Lemon Japanese Iced Filter (Black Citrus)",
    grind: "Medium Fine",
    dose: "15g",
    yieldAmount: "150ml Air + 100g Es",
    temp: "92°C",
    time: "2:20 min",
    image: "/images/video-3.jpg",
    steps: [
      "Siapkan 100g es batu bersih di dalam server kaca bersama 1–2 irisan lemon segar.",
      "Gunakan 15g single origin Black Citrus (Fully Washed) gilingan Medium Fine di dripper V60.",
      "Tuang 35ml air 92°C untuk blooming selama 35 detik agar aroma citrus keluar maksimal.",
      "Lanjutkan 2 tuangan hingga total air 150ml, aduk ringan dengan es & lemon — siap disajikan dingin!",
    ],
  },
  {
    id: "v60",
    label: "V60 · RED BLOSSOM",
    title: "Manual Brew V60 (Red Blossom / Fairy Floss)",
    grind: "Medium Fine",
    dose: "15g",
    yieldAmount: "240ml Air",
    temp: "91°C",
    time: "2:40 min",
    image: "/images/hero.jpg",
    steps: [
      "Bilas paper filter dengan air panas agar server hangat dan bau kertas hilang.",
      "Masukkan 15g Red Blossom (Natural) atau Fairy Floss (Honey) dengan gilingan Medium Fine.",
      "Blooming 40ml selama 40 detik, lalu tuang melingkar perlahan hingga 140ml dan 240ml.",
      "Tunggu drawdown tuntas di 2:40 — nikmati manis berry & floral khas pegunungan Jawa Barat.",
    ],
  },
  {
    id: "matcha",
    label: "CEREMONIAL MATCHA",
    title: "Bar-Style Ceremonial Matcha Whisk",
    grind: "Stone-Milled Powder",
    dose: "2g",
    yieldAmount: "60ml Air",
    temp: "78°C",
    time: "45 sec",
    image: "/images/video-2.jpg",
    steps: [
      "Ayak 2g bubuk ceremonial matcha ke dalam chawan agar halus dan tidak menggumpal.",
      "Tuang 60ml air hangat 78°C (hindari air mendidih agar tidak pahit).",
      "Kocok cepat membentuk huruf 'M' atau 'W' dengan chasen sampai muncul microfoam hijau pekat.",
      "Nikmati langsung sebagai Usucha atau tuang di atas es batu dan susu segar / oat milk.",
    ],
  },
];

export default function BrewGuidesPage() {
  const [activeId, setActiveId] = useState(GUIDES[0].id);
  const guide = GUIDES.find((g) => g.id === activeId) || GUIDES[0];

  return (
    <div className="bg-white">
      <SubpageBanner
        title="GRIND & BREW GUIDES"
        subtitle="PANDUAN LEVEL GILINGAN JAVANICA & RESEP SEDUH DI RUMAH"
        theme="silver"
      />

      {/* Javanica 5 Grind Size Reference Strip */}
      <section className="py-10 bg-[#f7f4ee] border-b border-[#e8e1d5]">
        <div className="wc-container">
          <h2 className="text-[20px] font-bold uppercase tracking-[0.04em] text-[#1e3122] mb-5">
            PANDUAN PILIH GILINGAN SAAT ORDER BEANS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GRIND_OPTIONS.map((g) => (
              <div
                key={g.id}
                className="bg-white rounded-lg p-4 border border-[#e8e1d5] shadow-xs"
              >
                <p className="text-[14px] font-bold uppercase text-[#ff6002]">{g.shortLabel}</p>
                <p className="text-[12px] font-semibold text-[#1e3122] mt-0.5">{g.label}</p>
                <p className="text-[12px] text-[#5b6961] mt-1.5 leading-snug">
                  {g.recommendedFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Recipes */}
      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1220px]">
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
                    : "bg-[#f7f4ee] text-[#2c4330] hover:bg-[#ebe0be]",
                ].join(" ")}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#2c4330] shadow-lg">
              <img src={guide.image} alt={guide.title} className="w-full h-full object-cover" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3f6b47]">
                REKOMENDASI GILINGAN: {guide.grind}
              </span>
              <h2 className="mt-1 text-[28px] lg:text-[36px] font-bold text-[#1e3122]">
                {guide.title}
              </h2>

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
                    <p className="mt-1 text-[15px] font-bold text-[#ff6002]">{spec.v}</p>
                  </div>
                ))}
              </div>

              <ol className="mt-8 flex flex-col gap-4">
                {guide.steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#2c4330] text-[#ff7f33] font-bold text-sm flex items-center justify-center shrink-0">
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
                  BELI BIJI KOPI SEKARANG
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
