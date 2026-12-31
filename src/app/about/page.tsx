"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Coffee, Flame, MapPin } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { SkewedButton } from "@/components/SkewedButton";
import { CoffeeBeanBackdrop } from "@/components/CoffeeBeanBackdrop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageContext";

export default function AboutJavanicaPage() {
  const { pick } = useLanguage();

  const pillars = [
    {
      num: "01",
      icon: Flame,
      title: pick("ROASTERY & GILINGAN SEGAR", "IN-HOUSE ROASTERY & GRIND"),
      desc: pick(
        "Mesin sangrai dan grinder beroperasi langsung di depan pintu Jl. BKR 155. Setiap pesanan bisa dipilih Whole Bean atau langsung digiling presisi sesuai alat seduhmu.",
        "Our roaster and grinders operate right at the entrance of Jl. BKR 155. Order whole beans or have them freshly ground to match your exact brew setup."
      ),
    },
    {
      num: "02",
      icon: MapPin,
      title: pick("ORIGIN PEGUNUNGAN JAWA BARAT", "WEST JAVA HIGHLAND ORIGINS"),
      desc: pick(
        "Dari Manglayang, Papandayan, Cikajang Garut, Gunung Manik, hingga Sumedang — kami mengurasi panen terbaik dalam profil House Blend, Single Origin, dan Green Beans G1.",
        "From Manglayang, Papandayan, Cikajang Garut, Gunung Manik, to Sumedang — we curate top harvests across House Blends, Single Origins, and Grade 1 Green Beans."
      ),
    },
    {
      num: "03",
      icon: Coffee,
      title: pick("SLOW BAR & PARTNER KEDAI", "IN-STORE BAR & B2B PARTNER"),
      desc: pick(
        "Selain belanja biji kopi dan kebutuhan seduh, mampir santai di bar kami untuk mencicipi Espresso, Ceremonial Matcha, & Lemon Japanese Coffee — atau diskusi suplai B2B.",
        "Beyond fresh beans and brew essentials, unwind at our bar for Espresso, Ceremonial Matcha, and Lemon Japanese Coffee — or chat with us about B2B wholesale supply."
      ),
    },
  ];

  return (
    <div className="bg-white">
      <SubpageBanner
        title={pick("TENTANG JAVANICA", "ABOUT JAVANICA")}
        theme="rankings"
      />

      {/* Editorial Story Section */}
      <section className="py-12 lg:py-20">
        <div className="wc-container max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 xl:gap-16 items-center">
            <ScrollReveal>
              <div className="relative rounded-xl overflow-hidden bg-[#bd4800] aspect-[16/11] shadow-sm group">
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
                  "Javanica Coffee & Roastery — Cigereleng, Regol, Kota Bandung.",
                  "Javanica Coffee & Roastery — Cigereleng, Regol, Bandung."
                )}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#3f6b47]">
                {pick("CERITA KAMI", "OUR STORY")}
              </span>
              <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-[#1e3122] leading-[112%]">
                {pick(
                  "Menyangrai Karakter Terbaik Pegunungan Jawa Barat dari Bandung.",
                  "Roasting the Finest West Java Highland Coffees from Bandung."
                )}
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] lg:text-[16.5px] leading-[175%] text-[#35403a]">
                <p>
                  {pick(
                    "Javanica Coffee & Roastery lahir dari kecintaan kami terhadap kekayaan kopi pegunungan Jawa Barat. Berlokasi di Jl. BKR No. 155 Bandung, kami menyangrai biji kopi secara rutin dalam small batch agar setiap cangkir tetap segar, bersih, dan konsisten.",
                    "Javanica Coffee & Roastery was born from a deep appreciation for West Java's volcanic coffee highlands. Based at Jl. BKR No. 155 Bandung, we roast regularly in small batches so every cup stays vibrant, sweet, and consistent."
                  )}
                </p>
                <p>
                  {pick(
                    "Mulai dari house blend harian andalan kedai kopi seperti Full Moon, Supermoon, Aurora, dan Milky Way, hingga single origin Red Blossom, Black Citrus, dan Fairy Floss — semuanya siap dinikmati di rumah, di kedai kopi partner, maupun langsung di slow bar kami.",
                    "From everyday house blends trusted by local cafes like Full Moon, Supermoon, Aurora, and Milky Way, to expressive single origins like Red Blossom, Black Citrus, and Fairy Floss — crafted for home brewers, cafe partners, and guests at our slow bar."
                  )}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <SkewedButton href="/shop" size="sm">
                  {pick("LIHAT KATALOG", "EXPLORE SHOP")}
                </SkewedButton>
                <Link
                  href="/outlets"
                  className="group inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.09em] text-[#2c4330] hover:text-[#bd4800] transition-colors"
                >
                  <span>{pick("KUNJUNGI JL. BKR 155", "VISIT JL. BKR 155")}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3 Clean Craft Pillars */}
      <section className="py-14 lg:py-20 bg-[#f7f4ee] border-y border-[#e7dfd1]">
        <div className="wc-container max-w-[1240px]">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="bg-white rounded-xl border border-[#e5ded0] p-6 lg:p-7 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-lg bg-[#2c4330] text-[#ebe0be] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[13px] font-bold tracking-[0.14em] text-[#bd4800]">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[17px] font-bold uppercase text-[#1e3122] tracking-[0.02em]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[165%] text-[#46504a]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Rimba Forest Green Invitation Strip */}
      <section className="relative py-14 lg:py-16 bg-[#2c4330] text-white overflow-hidden">
        <CoffeeBeanBackdrop variant="banner" />
        <div className="wc-container max-w-[1240px] relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ebe0be]">
              {pick("MAMPIR & CUPPING", "VISIT & CUPPING")}
            </span>
            <h2 className="mt-1.5 text-[26px] sm:text-[32px] font-bold uppercase leading-tight">
              {pick(
                "DATANG LANGSUNG KE ROASTERY KAMI DI BANDUNG.",
                "DROP BY OUR ROASTERY & BAR IN BANDUNG."
              )}
            </h2>
            <p className="mt-2 text-[14.5px] text-[#ebe0be]/90">
              {pick(
                "Jl. BKR No. 155, Cigereleng, Kec. Regol · Senin – Sabtu, 09.00 – 18.00 WIB",
                "Jl. BKR No. 155, Cigereleng, Regol · Monday – Saturday, 09:00 – 18:00 WIB"
              )}
            </p>
          </div>
          <div className="shrink-0">
            <SkewedButton href="/outlets">
              {pick("LIHAT LOKASI & KONTAK", "LOCATION & CONTACT")}
            </SkewedButton>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
