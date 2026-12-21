import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SkewedButton } from "./SkewedButton";
import { ScrollReveal } from "./ScrollReveal";

export function CateringBannerSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#0e291e] text-white border-t border-white/10">
      <div className="wc-container">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ff7f33]">
              B2B SUPPLY · KEDAI KOPI &amp; HORECA
            </span>
            <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[44px] font-bold uppercase leading-[108%]">
              SUPPLY HOUSE BLEND RUTIN UNTUK KEDAIMU.
            </h2>
            <p className="mt-4 text-[16px] leading-[165%] text-[#e8dec8]/85">
              Full Moon, Aurora, hingga Milky Way disangrai segar by order mulai 5kg/bulan —
              tersedia jasa maklon roasting dan gratis sample cupping di BKR 155 Bandung.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <SkewedButton href="/partnership">AJUKAN SAMPLE B2B</SkewedButton>
              <Link
                href="/brew-guides"
                className="group inline-flex items-center gap-2 text-[#e8dec8] hover:text-[#ff7f33] text-[14px] font-semibold uppercase tracking-[0.08em] transition-colors"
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
