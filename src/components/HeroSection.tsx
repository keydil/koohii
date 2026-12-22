"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { AccentKey, HERO_HIGHLIGHTS } from "@/data/javanicaContent";
import { SkewedButton } from "./SkewedButton";
import { EDITORIAL_EASE } from "./ScrollReveal";

const ACCENT_BG: Record<AccentKey, string> = {
  orange: "bg-[#ff6002]",
  tea: "bg-[#3f6b47]",
  hojicha: "bg-[#b5621e]",
  forest: "bg-[#1a5c45]",
};

export function HeroSection() {
  return (
    <section id="hero" className="relative mb-14 lg:mb-20">
      {/* Full-bleed Hero with signature diagonal bottom cut */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8] min-h-[520px] max-h-[760px] overflow-hidden wc-hero-clip bg-[#2c4330]">
        <motion.img
          src="/images/hero-matcha-latte.jpg"
          alt="Javanica Coffee & Roastery — Ceremonial Matcha Latte Art & West Java Beans"
          initial={{ scale: 1.1, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
          className="absolute inset-0 w-full h-full object-cover object-[72%_center] lg:object-center"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1e3122]/92 via-[#1e3122]/50 to-transparent lg:bg-gradient-to-r lg:from-[#1e3122]/90 lg:via-[#1e3122]/50 lg:to-transparent lg:w-[66%]"
          aria-hidden="true"
        />

        <div className="relative z-10 h-full wc-container flex flex-col justify-end pb-14 sm:pb-20 lg:pb-28 xl:pb-44 2xl:pb-48">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.09, delayChildren: 0.05 },
              },
            }}
            className="max-w-[660px] flex flex-col gap-4 lg:gap-5"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EDITORIAL_EASE },
                },
              }}
              className="text-[#ff7f33] text-[12px] lg:text-[14px] font-bold uppercase tracking-[0.16em]"
            >
              BANDUNG ROASTERY · JL. BKR NO. 155
            </motion.span>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease: EDITORIAL_EASE },
                },
              }}
              className="text-white text-[34px] sm:text-[44px] lg:text-[54px] font-bold leading-[106%] tracking-[-0.01em]"
            >
              Freshly Roasted West Java Beans.
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: EDITORIAL_EASE },
                },
              }}
              className="text-[#ebe0be]/90 text-[15px] lg:text-[18px] leading-[155%] max-w-lg font-normal"
            >
              House blend &amp; single origin pegunungan Jawa Barat. Disangrai rutin di tempat,
              bisa giling langsung sesuai alat seduhmu.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EDITORIAL_EASE },
                },
              }}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <SkewedButton href="/shop">BELI BIJI KOPI</SkewedButton>
              <Link
                href="/outlets"
                className="group/visit inline-flex items-center gap-2 text-white hover:text-[#ff7f33] text-[14px] lg:text-[16px] font-semibold uppercase tracking-[0.06em] transition-colors"
              >
                <span>KUNJUNGI BKR 155</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/visit:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 3 Overlapping Pillar Cards with Punchy Staggered Spring Entrance */}
      <div className="wc-container relative z-20 -mt-10 sm:-mt-14 lg:-mt-20 xl:-mt-32 2xl:-mt-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {HERO_HIGHLIGHTS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 38, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.3 + idx * 0.11,
                ease: EDITORIAL_EASE,
              }}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
              className="group flex flex-col"
            >
              <Link href={card.href} className="flex flex-col h-full">
                <div
                  className={`relative w-full aspect-video overflow-hidden shrink-0 shadow-md ${ACCENT_BG[card.accent]}`}
                >
                  <figure className="absolute inset-0 w-full h-full overflow-hidden wc-cutter-bottom">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </figure>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5b6961]">
                    {card.tag}
                  </span>
                  <h3 className="text-[19px] lg:text-[21px] font-semibold leading-[126%] text-[#1e3122] group-hover:text-[#ff6002] transition-colors">
                    {card.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
