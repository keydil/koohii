"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SkewedButton } from "./SkewedButton";
import { ScrollReveal } from "./ScrollReveal";
import { CoffeeBeanBackdrop } from "./CoffeeBeanBackdrop";
import { useLanguage } from "./LanguageContext";

export function CateringBannerSection() {
  const { pick } = useLanguage();

  return (
    <section className="relative py-16 lg:py-20 bg-[#2c4330] text-white border-t border-[#ebe0be]/15 overflow-hidden">
      <CoffeeBeanBackdrop variant="banner" />
      <div className="wc-container relative z-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ebe0be]">
                {pick("SUPLAI B2B · KEDAI KOPI & HORECA", "B2B SUPPLY · CAFES & HOSPITALITY")}
              </span>
              <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[44px] font-bold uppercase leading-[108%] text-white">
                {pick(
                  "SUPPLY HOUSE BLEND RUTIN UNTUK KEDAIMU.",
                  "CONSISTENT HOUSE BLEND SUPPLY FOR YOUR CAFE."
                )}
              </h2>
              <p className="mt-4 text-[16px] leading-[165%] text-[#ebe0be]/90">
                {pick(
                  "Full Moon, Aurora, hingga Milky Way disangrai segar by order mulai 5kg/bulan — tersedia jasa maklon roasting dan gratis sample cupping di BKR 155 Bandung.",
                  "Full Moon, Aurora, and Milky Way roasted to order starting from 5kg/month — custom roasting services and complimentary cupping sessions available at Jl. BKR 155 Bandung."
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <SkewedButton href="/partnership">
                {pick("AJUKAN SAMPLE B2B", "REQUEST B2B SAMPLE")}
              </SkewedButton>
              <Link
                href="/brew-guides"
                className="group inline-flex items-center gap-2 text-[#ebe0be] hover:text-[#ff7f33] text-[14px] font-semibold uppercase tracking-[0.08em] transition-colors"
              >
                <span>{pick("PANDUAN GILINGAN", "GRIND GUIDES")}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
