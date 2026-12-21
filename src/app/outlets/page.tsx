"use client";

import React, { useMemo, useState } from "react";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { OUTLET_LOCATIONS, OutletLocation } from "@/data/fnbContent";

const CITIES: ("All" | OutletLocation["city"])[] = [
  "All",
  "Jakarta",
  "Bandung",
  "Bali",
  "Tokyo",
];

export default function OutletsPage() {
  const [city, setCity] = useState<"All" | OutletLocation["city"]>("All");

  const filtered = useMemo(() => {
    if (city === "All") return OUTLET_LOCATIONS;
    return OUTLET_LOCATIONS.filter((o) => o.city === city);
  }, [city]);

  return (
    <div className="bg-white">
      <SubpageBanner
        title="OUR OUTLETS"
        subtitle="FIND A KOOHII COFFEE BAR & TEA HOUSE NEAR YOU"
        theme="lead"
        variant="tall-slanted"
      />

      <section className="py-10 lg:py-14">
        <div className="wc-container">
          {/* City Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#e8e1d5]">
            {CITIES.map((c) => {
              const active = city === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={[
                    "px-5 py-2 rounded text-[13px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#ff6002] text-white"
                      : "bg-[#f7f4ee] text-[#0e291e] hover:bg-[#e8dec8]",
                  ].join(" ")}
                >
                  {c}
                </button>
              );
            })}
            <span className="ml-auto text-sm font-semibold text-[#5b6961]">
              {filtered.length} locations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((outlet) => (
              <article
                key={outlet.id}
                className="group bg-white rounded-lg overflow-hidden border border-[#e8e1d5] shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#2d7a4f]">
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

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h2 className="text-[21px] font-bold text-[#0a1f16]">{outlet.name}</h2>
                    <div className="mt-3 flex flex-col gap-2 text-[14px] text-[#4c524e]">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 shrink-0 text-[#ff6002] mt-0.5" />
                        <span>{outlet.address}</span>
                      </p>
                      <p className="flex items-center gap-2 text-[#2d7a4f] font-semibold">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{outlet.hours}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="w-4 h-4 shrink-0 text-[#0e291e]" />
                        <span>{outlet.phone}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {outlet.features.map((f) => (
                        <span
                          key={f}
                          className="px-2.5 py-0.5 text-[11px] font-semibold bg-[#f7f4ee] text-[#35463d] rounded"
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
                    className="pt-3.5 border-t border-[#f0eae0] inline-flex items-center justify-between text-[13px] font-bold uppercase tracking-[0.06em] text-[#0e291e] hover:text-[#ff6002]"
                  >
                    <span>GET DIRECTIONS</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
