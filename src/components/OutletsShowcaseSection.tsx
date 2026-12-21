import React from "react";
import { Clock, ExternalLink, MapPin } from "lucide-react";
import { OUTLET_LOCATIONS } from "@/data/fnbContent";
import { SkewedButton } from "./SkewedButton";

export function OutletsShowcaseSection() {
  return (
    <section
      id="outlets-showcase"
      className="relative py-12 lg:py-16 bg-[#f7f4ee] overflow-hidden"
    >
      {/* Subtle botanical rings */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.45] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="koohii-outlets-rings" width="260" height="260" patternUnits="userSpaceOnUse">
            <circle cx="130" cy="130" r="105" fill="none" stroke="#e4dccf" strokeWidth="1.2" />
            <circle cx="130" cy="130" r="68" fill="none" stroke="#dce5de" strokeWidth="1" strokeDasharray="6 8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#koohii-outlets-rings)" />
      </svg>

      <div className="wc-container relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8 lg:mb-10">
          <div>
            <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#0a1f16]">
              OUR COFFEE BARS
            </h2>
            <p className="mt-1 text-[19px] lg:text-[26px] font-medium uppercase leading-[130%] text-[#2d7a4f]">
              VISIT KOOHII ROASTERY &amp; TEA HOUSES
            </p>
          </div>
          <SkewedButton href="/outlets">ALL OUTLETS</SkewedButton>
        </div>

        {/* 3-Column Outlet Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUTLET_LOCATIONS.map((outlet) => (
            <article
              key={outlet.id}
              className="group bg-white rounded-lg overflow-hidden border border-[#e8e1d5] shadow-[0_4px_20px_rgba(14,41,30,0.06)] hover:shadow-[0_10px_28px_rgba(14,41,30,0.12)] transition-shadow flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-[#2d7a4f]">
                <figure className="w-full h-full overflow-hidden wc-cutter-bottom">
                  <img
                    src={outlet.image}
                    alt={outlet.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0e291e]/90 text-[#e8dec8] text-[10px] font-bold uppercase tracking-[0.12em] rounded-xs">
                  {outlet.city}
                </span>
                <span className="absolute bottom-4 right-3 px-2.5 py-0.5 bg-[#ff6002] text-white text-[10px] font-bold uppercase tracking-wider rounded-xs">
                  {outlet.badge}
                </span>
              </div>

              <div className="p-5 lg:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="text-[20px] font-bold text-[#0a1f16] group-hover:text-[#ff6002] transition-colors">
                    {outlet.name}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#4c524e] flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 text-[#ff6002] mt-0.5" />
                    <span>{outlet.address}</span>
                  </p>
                  <p className="mt-1.5 text-[13px] font-semibold text-[#2d7a4f] flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{outlet.hours}</span>
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {outlet.features.map((f) => (
                      <span
                        key={f}
                        className="px-2 py-0.5 text-[11px] font-semibold bg-[#f7f4ee] text-[#35463d] rounded"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pt-3 border-t border-[#f0eae0] inline-flex items-center justify-between text-[13px] font-bold uppercase tracking-[0.06em] text-[#0e291e] hover:text-[#ff6002] transition-colors"
                >
                  <span>OPEN IN GOOGLE MAPS</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
