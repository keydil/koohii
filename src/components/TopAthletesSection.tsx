import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TOP_ATHLETES } from "@/data/siteContent";
import { FlagBadge } from "./FlagBadge";

const DISCIPLINE_TEXT: Record<"boulder" | "lead" | "speed", string> = {
  boulder: "text-[#ff6002]",
  lead: "text-[#2d7a4f]",
  speed: "text-[#b5621e]",
};

export function TopAthletesSection() {
  return (
    <section
      id="top-athletes"
      className="relative py-12 lg:py-16 bg-[#f7f4ee] overflow-hidden"
    >
      {/* Subtle botanical ring pattern on warm washi background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.45] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="koohii-masters-rings" width="260" height="260" patternUnits="userSpaceOnUse">
            <circle cx="130" cy="130" r="105" fill="none" stroke="#e4dccf" strokeWidth="1.2" />
            <circle cx="130" cy="130" r="68" fill="none" stroke="#dce5de" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="24" cy="24" r="18" fill="none" stroke="#e8e0d2" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#koohii-masters-rings)" />
      </svg>

      <div className="wc-container relative z-10">
        {/* Stacked Header */}
        <div className="mb-8 lg:mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-bold uppercase leading-[115%] text-[#0a1f16]">
            TOP MASTERS
          </h2>
          <p className="mt-1 text-[20px] lg:text-[28px] font-medium uppercase leading-[130%] text-[#2d7a4f]">
            COFFEE &amp; TEA CRAFT LEADERS
          </p>
        </div>

        {/* 3-Column x 2-Row Grid grouped vertically by craft */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-2 gap-x-6 gap-y-10">
          {TOP_ATHLETES.map((athlete) => (
            <div key={athlete.id} className="flex flex-col">
              {/* White Rounded Master Card */}
              <div className="group relative bg-white rounded-lg h-[260px] p-6 overflow-hidden flex shadow-[0_4px_22px_rgba(14,41,30,0.06)] border border-[#e9e2d6] hover:shadow-[0_10px_28px_rgba(14,41,30,0.12)] transition-shadow">
                {/* Left Typography & Flag Column */}
                <div className="relative z-10 flex flex-col justify-between max-w-[66%]">
                  <div>
                    <div className="text-[14px] lg:text-[15px] font-bold uppercase tracking-[0.06em] text-[#0e291e]">
                      {athlete.genderLabel}
                    </div>
                    <div
                      className={`text-[34px] xl:text-[44px] font-bold leading-[105%] -mt-0.5 ${DISCIPLINE_TEXT[athlete.disciplineTone]}`}
                    >
                      {athlete.discipline}
                    </div>
                    <div className="mt-3 text-[15px] lg:text-[17px] font-bold uppercase tracking-[0.04em] text-[#0a1f16]">
                      {athlete.firstName}
                    </div>
                    <div className="text-[21px] lg:text-[25px] font-semibold uppercase leading-[110%] text-[#0a1f16] line-clamp-2">
                      {athlete.lastName}
                    </div>
                  </div>

                  {/* Bottom-left circular flag + 3-letter code */}
                  <div className="flex items-center gap-2.5 pt-2">
                    <FlagBadge type={athlete.flagColors.type} size={30} />
                    <span className="text-[15px] font-bold uppercase tracking-[0.08em] text-[#0e291e]">
                      {athlete.noc}
                    </span>
                  </div>
                </div>

                {/* Right Cutout Portrait */}
                <div
                  className="absolute right-[-18px] bottom-0 h-[92%] w-[56%] pointer-events-none flex items-end justify-end"
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 92%, transparent 100%)",
                  }}
                >
                  <img
                    src={athlete.image}
                    alt={`${athlete.firstName} ${athlete.lastName}`}
                    className="h-full w-full object-contain object-right-bottom mix-blend-multiply brightness-[1.06] contrast-[1.06] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Standalone Ranking CTA Link below card */}
              <Link
                href={`/rankings/world?discipline=${athlete.disciplineTone}&gender=${
                  athlete.genderLabel === "LEAD CURATOR" ? "women" : "men"
                }`}
                className="mt-4 inline-flex items-center gap-1.5 text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.03em] text-[#0e291e] hover:text-[#ff6002] transition-colors self-start"
              >
                <span>{athlete.ctaLabel}</span>
                <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
