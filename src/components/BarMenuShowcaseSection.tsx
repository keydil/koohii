"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BAR_MENU_ITEMS, formatRupiah } from "@/data/javanicaContent";
import { EDITORIAL_EASE, ScrollReveal } from "./ScrollReveal";
import { useLanguage } from "./LanguageContext";

export function BarMenuShowcaseSection() {
  const { pick } = useLanguage();
  const signatureDrinks = BAR_MENU_ITEMS.slice(0, 5);

  return (
    <section
      id="bar-menu-showcase"
      className="py-12 lg:py-20 bg-[#f7f4ee] border-y border-[#e7e0d3]"
    >
      <div className="wc-container">
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-14 items-center">
          {/* Left: Quiet Editorial Bar Photo & Context */}
          <ScrollReveal>
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#3f6b47]">
              IN-STORE SLOW BAR · JL. BKR 155
            </span>
            <h2 className="mt-1.5 text-[32px] lg:text-[44px] font-bold uppercase leading-[108%] text-[#1e3122]">
              {pick("MENU BAR", "BAR MENU")}
            </h2>
            <p className="mt-3 text-[14px] lg:text-[16px] leading-[160%] text-[#46504a] max-w-md">
              {pick(
                "Mampir belanja biji kopi sambil ngopi langsung di bar. Semua minuman diseduh memakai roastingan Javanica yang baru digiling di tempat.",
                "Drop by for fresh beans and enjoy a cup at our slow bar. Every drink is pulled and brewed from freshly ground Javanica roasts."
              )}
            </p>

            <div className="mt-5 lg:mt-6 relative aspect-[16/9] lg:aspect-[4/3] overflow-hidden bg-[#3f6b47] group">
              <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                <img
                  src="/images/video-2.jpg"
                  alt="Javanica In-Store Bar Ceremonial Matcha & Coffee"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </figure>
            </div>
          </ScrollReveal>

          {/* Right: Compact Printed-Style Editorial Café Menu Board (5 Signature Highlights) */}
          <ScrollReveal delay={110}>
            <div className="bg-white border border-[#e5ded0] p-5 sm:p-8 lg:p-9">
              <div className="flex items-baseline justify-between pb-3.5 border-b-2 border-[#2c4330]">
                <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#2c4330]">
                  BAR SIGNATURES · BKR 155
                </span>
                <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7a827d]">
                  DINE-IN &amp; GOFOOD
                </span>
              </div>

              <ul className="divide-y divide-[#ece6dc]">
                {signatureDrinks.map((drink, idx) => (
                  <motion.li
                    key={drink.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                    whileHover={{ x: 5, transition: { duration: 0.18 } }}
                    className="py-3.5 sm:py-4 flex items-baseline justify-between gap-4 group"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="text-[16px] lg:text-[19px] font-bold text-[#1e3122] group-hover:text-[#bd4800] transition-colors">
                          {drink.name}
                        </h3>
                        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7a827d]">
                          {drink.serve.join(" / ")}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#555e58] truncate">
                        {drink.beanUsed}
                      </p>
                    </div>

                    <span className="text-[15px] lg:text-[17px] font-bold text-[#1e3122] tabular-nums shrink-0">
                      {formatRupiah(drink.price)}
                    </span>
                  </motion.li>
                ))}
              </ul>

            <div className="pt-4 mt-1 border-t border-[#e5ded0] flex items-center justify-between gap-4">
              <span className="text-[11px] sm:text-[12px] text-[#7a827d]">
                +{BAR_MENU_ITEMS.length - signatureDrinks.length}{" "}
                {pick("menu lainnya di halaman bar", "more drinks on the full bar menu")}
              </span>
                <Link
                  href="/menu"
                  className="group/all inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.09em] text-[#2c4330] hover:text-[#bd4800] transition-colors shrink-0"
                >
                  <span>
                    {pick(
                      `LIHAT SEMUA ${BAR_MENU_ITEMS.length} MENU`,
                      `VIEW ALL ${BAR_MENU_ITEMS.length} DRINKS`
                    )}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover/all:translate-x-1" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
