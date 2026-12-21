"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, MapPin } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { ACTIVE_PROMOS } from "@/data/fnbContent";
import { CALENDAR_EVENTS } from "@/data/siteContent";

export default function PromosAndEventsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="bg-white">
      <SubpageBanner
        title="PROMO & EVENTS"
        subtitle="DAILY DEALS · SEASONAL BUNDLES · PUBLIC CUPPINGS & TEA WORKSHOPS"
        theme="silver"
      />

      {/* Active Promos */}
      <section className="py-12 lg:py-16">
        <div className="wc-container">
          <h2 className="text-[28px] lg:text-[40px] font-bold uppercase text-[#0a1f16] mb-8">
            ACTIVE PROMOS
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ACTIVE_PROMOS.map((promo) => (
              <article
                key={promo.id}
                className="bg-white rounded-xl border border-[#e8e1d5] overflow-hidden shadow-md flex flex-col"
              >
                <div
                  className={`relative aspect-[16/10] ${
                    promo.accent === "orange"
                      ? "bg-[#ff6002]"
                      : promo.accent === "tea"
                        ? "bg-[#2d7a4f]"
                        : "bg-[#b5621e]"
                  }`}
                >
                  <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0e291e]/90 text-[#e8dec8] text-[10px] font-bold uppercase tracking-wider rounded-xs">
                    {promo.tag}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="text-[20px] font-bold text-[#0a1f16] leading-snug">
                      {promo.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#4c524e]">
                      {promo.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#f0eae0] flex flex-col gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2d7a4f]">
                      {promo.validUntil}
                    </span>
                    <div className="flex items-center justify-between gap-2 bg-[#f7f4ee] border border-dashed border-[#c7bfb2] rounded px-3.5 py-2.5">
                      <span className="font-mono font-bold text-[14px] tracking-widest text-[#0a1f16]">
                        {promo.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(promo.code)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase text-[#ff6002] hover:text-[#0e291e] cursor-pointer"
                      >
                        {copiedCode === promo.code ? (
                          <>
                            <Check className="w-4 h-4 text-[#2d7a4f]" />
                            <span className="text-[#2d7a4f]">COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>COPY</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Cupping & Tea Events */}
      <section className="py-12 lg:py-16 bg-[#f7f4ee]">
        <div className="wc-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-[28px] lg:text-[40px] font-bold uppercase text-[#0a1f16]">
              UPCOMING CUPPINGS &amp; WORKSHOPS
            </h2>
            <Link
              href="/calendar/index"
              className="text-sm font-bold uppercase tracking-wider text-[#2d7a4f] hover:text-[#ff6002]"
            >
              FULL 2026–2027 CALENDAR &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CALENDAR_EVENTS.slice(0, 4).map((ev) => (
              <Link
                key={ev.id}
                href="/calendar/index"
                className="bg-white rounded-lg p-6 border border-[#e8e1d5] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-[36px] font-bold leading-none text-[#ff6002]">
                    {ev.days}
                  </div>
                  <div className="mt-1 text-[13px] font-bold uppercase text-[#0e291e]">
                    {ev.monthYear}
                  </div>
                  <hr className="my-4 border-[#e3dcd0]" />
                  <h3 className="text-[17px] font-bold text-[#0a1f16] leading-snug">
                    {ev.title}
                  </h3>
                </div>
                <p className="text-[13px] text-[#4c524e] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#2d7a4f] shrink-0" />
                  {ev.location}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
