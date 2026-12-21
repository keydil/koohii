"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, FileText } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { HISTORY_TIMELINE } from "@/data/subpagesData";

const ABOUT_NAV = [
  { label: "OUR STORY", href: "/ifsc/index" },
  { label: "PHILOSOPHY", href: "/structure/index" },
  { label: "FOUNDERS", href: "/executive-board/index" },
  { label: "ANNUAL CUPPING", href: "/general-assembly/26-trn/index" },
  { label: "PARTNER CAFES", href: "/national-federations/index" },
  { label: "SENSORY PANEL", href: "/commissions/index" },
  { label: "TEAM", href: "/staff/index" },
  { label: "SITE INDEX", href: "/ifsc/inside-world-climbing" },
];

interface AboutUsViewProps {
  bannerTitle: string;
  leadHeading: string;
  leadBody: string;
  bullets: string[];
  documents: { label: string; meta: string }[];
  showHistoryAccordion?: boolean;
}

export function AboutUsView({
  bannerTitle,
  leadHeading,
  leadBody,
  bullets,
  documents,
  showHistoryAccordion = true,
}: AboutUsViewProps) {
  const pathname = usePathname();
  const [openYear, setOpenYear] = useState<string | null>("2026");

  return (
    <div className="bg-white">
      <SubpageBanner title={bannerTitle} theme="rankings" />

      <div className="border-b border-[#e8e1d5] bg-[#f7f4ee]">
        <div className="wc-container py-3.5 overflow-x-auto no-scrollbar">
          <nav aria-label="About Koohii" className="flex items-center gap-6 whitespace-nowrap">
            {ABOUT_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "text-[13px] lg:text-[14px] font-bold uppercase tracking-[0.06em] pb-1 transition-colors",
                    active
                      ? "text-[#0a1f16] border-b-2 border-[#ff6002]"
                      : "text-[#5b6961] hover:text-[#0a1f16]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1280px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 items-start">
            <div>
              <h2 className="text-[28px] lg:text-[36px] font-bold text-[#0a1f16] leading-tight">
                {leadHeading}
              </h2>
              <p className="mt-5 text-[17px] lg:text-[18px] leading-[175%] text-[#2a332d]">
                {leadBody}
              </p>

              <ul className="mt-7 flex flex-col gap-3 text-[16px] leading-[165%] text-[#2a332d] list-disc pl-5 marker:text-[#2d7a4f]">
                {bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>

              <div className="mt-12">
                <h3 className="text-[22px] font-bold uppercase tracking-[0.04em] text-[#0a1f16] pb-2 border-b border-[#e3dcd0]">
                  Brewing Guides &amp; Reports
                </h3>
                <ul className="mt-4 divide-y divide-[#f0eae0]">
                  {documents.map((doc) => (
                    <li key={doc.label} className="py-3.5 flex items-center justify-between gap-4">
                      <a
                        href="#documents"
                        className="inline-flex items-center gap-3 text-[16px] font-semibold text-[#2d7a4f] underline underline-offset-4 hover:text-[#ff6002]"
                      >
                        <FileText className="w-5 h-5 shrink-0" />
                        <span>{doc.label}</span>
                      </a>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#767d78] shrink-0">
                        {doc.meta}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {showHistoryAccordion && (
              <aside className="bg-[#f7f4ee] rounded-lg border border-[#e8e1d5] p-6">
                <h3 className="text-[18px] font-bold uppercase tracking-[0.06em] text-[#0a1f16] mb-4">
                  KOOHII TIMELINE
                </h3>
                <div className="divide-y divide-[#e8e1d5]">
                  {HISTORY_TIMELINE.map((item) => {
                    const isOpen = openYear === item.year;
                    return (
                      <div key={item.year} className="py-2.5">
                        <button
                          type="button"
                          onClick={() => setOpenYear(isOpen ? null : item.year)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between text-left py-1 cursor-pointer group"
                        >
                          <span className="text-[19px] font-bold text-[#2d7a4f] group-hover:text-[#ff6002]">
                            {item.year}
                          </span>
                          <ChevronRight
                            className={`w-5 h-5 text-[#2d7a4f] transition-transform ${
                              isOpen ? "rotate-90 text-[#ff6002]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2 pb-2 text-[14px] leading-relaxed text-[#2a332d]">
                            {item.text}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
