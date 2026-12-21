"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import {
  CALENDAR_ARCHIVE,
  NEWS_ARCHIVE,
  PHOTO_ALBUMS_ARCHIVE,
  RANKINGS_DATA,
  VIDEOS_ARCHIVE,
} from "@/data/subpagesData";

type SearchFilter = "ALL" | "JOURNAL" | "VIDEOS" | "EVENTS" | "MASTERS" | "PHOTOS";

interface SearchResultItem {
  type: Exclude<SearchFilter, "ALL">;
  title: string;
  meta: string;
  href: string;
}

const CRAFT_NAME: Record<"boulder" | "lead" | "speed", string> = {
  boulder: "ESPRESSO",
  lead: "TEA & MATCHA",
  speed: "POUR OVER",
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("ALL");

  const allItems = useMemo<SearchResultItem[]>(() => {
    const list: SearchResultItem[] = [];
    NEWS_ARCHIVE.forEach((n) =>
      list.push({ type: "JOURNAL", title: n.title, meta: `${n.category} · ${n.date}`, href: "/news/index" })
    );
    VIDEOS_ARCHIVE.forEach((v) =>
      list.push({ type: "VIDEOS", title: v.title, meta: `${v.category} · ${v.duration} · ${v.date}`, href: "/videos/index" })
    );
    CALENDAR_ARCHIVE.forEach((c) =>
      list.push({
        type: "EVENTS",
        title: c.title,
        meta: `${c.days} ${c.monthYear} · ${c.discipline} · ${c.location}`,
        href: "/calendar/index",
      })
    );
    PHOTO_ALBUMS_ARCHIVE.forEach((p) =>
      list.push({
        type: "PHOTOS",
        title: p.title,
        meta: `${p.date} · ${p.photoCount} · ${p.location}`,
        href: "/photos/index",
      })
    );
    (["boulder", "lead", "speed"] as const).forEach((d) => {
      (["women", "men"] as const).forEach((g) => {
        RANKINGS_DATA[d][g].slice(0, 5).forEach((a) =>
          list.push({
            type: "MASTERS",
            title: `${a.firstName} ${a.lastName} (${a.noc})`,
            meta: `#${a.rank} ${CRAFT_NAME[d]} · ${a.points.toLocaleString("en-US")} pts`,
            href: `/rankings/world?discipline=${d}&gender=${g}`,
          })
        );
      });
    });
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
      <SubpageBanner title="SEARCH KOOHII" theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1040px]">
          <div className="relative flex items-center border-2 border-[#0e291e] rounded-lg px-4 py-3 bg-white shadow-sm focus-within:border-[#ff6002]">
            <Search className="w-6 h-6 text-[#0e291e] shrink-0 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search espresso, Uji matcha, pour over, events, or baristas..."
              className="w-full text-[17px] text-[#0a1f16] placeholder:text-[#767d78] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#e3dcd0] pb-4">
            {(["ALL", "JOURNAL", "VIDEOS", "EVENTS", "MASTERS", "PHOTOS"] as SearchFilter[]).map(
              (tab) => {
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
              }
            )}
            <span className="ml-auto text-sm font-semibold text-[#767d78]">
              {results.length} results
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#f0eae0]">
            {results.slice(0, 24).map((item, idx) => (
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
