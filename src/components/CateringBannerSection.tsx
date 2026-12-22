import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SkewedButton } from "./SkewedButton";
import { ScrollReveal } from "./ScrollReveal";
import { CoffeeBeanBackdrop } from "./CoffeeBeanBackdrop";

export function CateringBannerSection() {
  return (
    <section className="relative py-16 lg:py-20 bg-[#2c4330] text-white border-t border-[#ebe0be]/15 overflow-hidden">
      <CoffeeBeanBackdrop variant="banner" />
      <div className="wc-container relative z-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ebe0be]">
                B2B SUPPLY · KEDAI KOPI &amp; HORECA
              </span>
              <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[44px] font-bold uppercase leading-[108%] text-white">
                SUPPLY HOUSE BLEND RUTIN UNTUK KEDAIMU.
              </h2>
              <p className="mt-4 text-[16px] leading-[165%] text-[#ebe0be]/90">
                Full Moon, Aurora, hingga Milky Way disangrai segar by order mulai 5kg/bulan —
                tersedia jasa maklon roasting dan gratis sample cupping di BKR 155 Bandung.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <SkewedButton href="/partnership">AJUKAN SAMPLE B2B</SkewedButton>
              <Link
                href="/brew-guides"
                className="group inline-flex items-center gap-2 text-[#ebe0be] hover:text-[#ff7f33] text-[14px] font-semibold uppercase tracking-[0.08em] transition-colors"
              >
                <span>PANDUAN GILINGAN</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
