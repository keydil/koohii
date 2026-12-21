"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  ACTIVE_PROMOS,
  BAR_MENU_ITEMS,
  formatRupiah,
  ROASTERY_BEANS,
} from "@/data/javanicaContent";

type SearchFilter = "ALL" | "BEANS" | "BAR MENU" | "PROMO";

interface SearchResultItem {
  type: Exclude<SearchFilter, "ALL">;
  title: string;
  meta: string;
  href: string;
}

export default function SearchPage() {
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
    BAR_MENU_ITEMS.forEach((m) =>
      list.push({
        type: "BAR MENU",
        title: `${m.name} — ${formatRupiah(m.price)}`,
        meta: `${m.category} · Base: ${m.beanUsed}`,
        href: "/menu",
      })
    );
    ACTIVE_PROMOS.forEach((pr) =>
      list.push({
        type: "PROMO",
        title: pr.title,
        meta: `KODE: ${pr.code} · ${pr.validUntil}`,
        href: "/events",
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
      <SubpageBanner title="CARI BIJI KOPI & MENU BAR" theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1040px]">
          <div className="relative flex items-center border-2 border-[#0e291e] rounded-lg px-4 py-3 bg-white shadow-sm focus-within:border-[#ff6002]">
            <Search className="w-6 h-6 text-[#0e291e] shrink-0 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Full Moon, Red Blossom, Milky Way, Lemon Japanese, Garut..."
              className="w-full text-[17px] text-[#0a1f16] placeholder:text-[#767d78] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#e3dcd0] pb-4">
            {(["ALL", "BEANS", "BAR MENU", "PROMO"] as SearchFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={[
                    "px-4 py-1.5 rounded text-[13px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#ff6002] text-white"
                      : "bg-[#f7f4ee] text-[#0e291e] hover:bg-[#e8dec8]",
                  ].join(" ")}
                >
                  {tab}
                </button>
              );
            })}
            <span className="ml-auto text-sm font-semibold text-[#767d78]">
              {results.length} hasil
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#f0eae0]">
            {results.map((item, idx) => (
              <Link
                key={`${item.type}-${idx}`}
                href={item.href}
                className="block py-4 px-3 -mx-3 rounded hover:bg-[#faf8f4] transition-colors group"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2d7a4f]">
                  {item.type}
                </span>
                <h2 className="text-[18px] lg:text-[20px] font-bold text-[#0a1f16] group-hover:text-[#ff6002] transition-colors mt-0.5">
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
