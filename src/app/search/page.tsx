"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { formatRupiah, ROASTERY_BEANS } from "@/data/javanicaContent";
import { COFFEE_ORIGIN_EVENTS, POST_HARVEST_LEVELS } from "@/data/eventsData";
import { useLanguage } from "@/components/LanguageContext";

type SearchFilter = "ALL" | "BEANS" | "EVENTS";

interface SearchResultItem {
  type: Exclude<SearchFilter, "ALL">;
  title: string;
  meta: string;
  href: string;
}

export default function SearchPage() {
  const { pick } = useLanguage();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("ALL");

  const allItems = useMemo<SearchResultItem[]>(() => {
    const list: SearchResultItem[] = [];
    ROASTERY_BEANS.forEach((b) =>
      list.push({
        type: "BEANS",
        title: `${b.name} (${b.subtitle}) — mulai ${formatRupiah(b.basePrice200g)}`,
        meta: `${b.category} · ${b.origin} · ${b.tastingNotes.join(", ")}`,
        href: `/produk/${b.slug}`,
      })
    );
    COFFEE_ORIGIN_EVENTS.forEach((ev) =>
      list.push({
        type: "EVENTS",
        title: `${ev.name} — mulai ${formatRupiah(ev.openPricePerPerson)}`,
        meta: `OPEN (10 Person) & PRIVATE (Max 3 Person) · ${ev.location}`,
        href: "/events/coffee-origin-experience",
      })
    );
    POST_HARVEST_LEVELS.forEach((lvl) =>
      list.push({
        type: "EVENTS",
        title: `${lvl.title} — ${formatRupiah(lvl.pricePerPerson)}`,
        meta: `OPEN Class · ${lvl.durationId}`,
        href: "/events/post-harvest-processing",
      })
    );
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (filter !== "ALL" && item.type !== filter) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
    });
  }, [allItems, query, filter]);

  return (
    <div className="bg-white">
      <SubpageBanner title={pick("CARI KOPI & EVENT", "SEARCH BEANS & EVENTS")} theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1040px]">
          <div className="relative flex items-center border-2 border-[#2c4330] rounded-xl px-4 py-3 bg-white shadow-sm focus-within:border-[#ff6002]">
            <Search className="w-5 h-5 text-[#2c4330] shrink-0 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(
                "Cari Full Moon, Red Blossom, Origin Experience, Post Harvest...",
                "Search Full Moon, Red Blossom, Origin Experience, Post Harvest..."
              )}
              className="w-full text-[16px] text-[#1e3122] placeholder:text-[#7a857e] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#e5ded0] pb-4">
            {(["ALL", "BEANS", "EVENTS"] as SearchFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={[
                    "px-4 py-1.5 rounded-full text-[13px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#2c4330] text-white"
                      : "bg-[#f7f4ee] text-[#2c4330] hover:bg-[#ebe0be]",
                  ].join(" ")}
                >
                  {tab}
                </button>
              );
            })}
            <span className="ml-auto text-sm font-semibold text-[#75817a]">
              {results.length} {pick("hasil", "results")}
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#f0eae0]">
            {results.map((item, idx) => (
              <Link
                key={`${item.type}-${idx}`}
                href={item.href}
                className="block py-4 px-3 -mx-3 rounded-xl hover:bg-[#faf8f4] transition-colors group"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#3f6b47]">
                  {item.type}
                </span>
                <h2 className="text-[18px] lg:text-[20px] font-bold text-[#1e3122] group-hover:text-[#ff6002] transition-colors mt-0.5">
                  {item.title}
                </h2>
                <p className="text-[13px] text-[#5b6961] mt-1">{item.meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
