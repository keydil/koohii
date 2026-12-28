"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { getBrandIdentity } from "@/lib/brandConfig";
import { GoFoodBadge, ShopeeBadge, TokopediaBadge } from "./MarketplaceLogos";
import { CoffeeBeanBackdrop } from "./CoffeeBeanBackdrop";
import { useLanguage } from "./LanguageContext";

const FOOTER_LABELS_ID: Record<string, string> = {
  SHOP: "BELANJA",
  "HOUSE BLENDS": "HOUSE BLEND",
  "SINGLE ORIGIN": "SINGLE ORIGIN",
  "GREEN BEANS": "GREEN BEANS",
  "ALL BEANS": "SEMUA KOPI",
  ORIGINS: "ORIGIN",
  EVENTS: "EVENT",
  "ORIGIN EXPERIENCE": "ORIGIN EXPERIENCE",
  "POST HARVEST": "POST HARVEST",
  MEDIA: "MEDIA",
  NEWS: "BERITA",
  PHOTOS: "FOTO",
  VIDEOS: "VIDEOS",
  ROASTERY: "ROASTERY",
  "ABOUT US": "TENTANG KAMI",
  "JL. BKR 155": "JL. BKR 155",
  CART: "KERANJANG",
  "CONTACT US": "KONTAK",
  "PRIVACY POLICY": "KEBIJAKAN PRIVASI",
  "TERMS & CONDITIONS": "SYARAT & KETENTUAN",
};

const FOOTER_JAVANICA_COLUMNS: {
  title: string;
  href?: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    title: "SHOP",
    links: [
      { label: "HOUSE BLENDS", href: "/shop?category=HOUSE+BLEND" },
      { label: "SINGLE ORIGIN", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "GREEN BEANS", href: "/shop?category=GREEN+BEANS" },
      { label: "ALL BEANS", href: "/shop" },
    ],
  },
  {
    title: "ORIGINS",
    links: [
      { label: "MANGLAYANG", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "PAPANDAYAN", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "CIKAJANG", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "GUNUNG MANIK", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "SUMEDANG", href: "/shop?category=SINGLE+ORIGIN" },
    ],
  },
  {
    title: "EVENTS",
    links: [
      { label: "ORIGIN EXPERIENCE", href: "/events/coffee-origin-experience" },
      { label: "POST HARVEST", href: "/events/post-harvest-processing" },
    ],
  },
  {
    title: "MEDIA",
    links: [
      { label: "NEWS", href: "/journal" },
      { label: "PHOTOS", href: "/photos/index" },
      { label: "VIDEOS", href: "/videos/index" },
    ],
  },
  {
    title: "ROASTERY",
    links: [
      { label: "ABOUT US", href: "/about" },
      { label: "JL. BKR 155", href: "/outlets" },
      { label: "CART", href: "/keranjang" },
    ],
  },
];

function SocialIconSvg({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor">
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.27 0 .53.04.78.12V9.67a5.68 5.68 0 0 0-.78-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.68-5.69V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.28 4.28 0 0 1-3.23-1.48Z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor">
          <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.1 26.1 0 0 0 2 12a26.1 26.1 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77c.28-1.57.42-3.19.42-4.81s-.14-3.24-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Z" />
          <path d="M16.56 14.08c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.17-.06-.11-.23-.17-.47-.29Z" />
        </svg>
      );
    case "Maps":
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
          <circle cx="12" cy="10" r="2.3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8h12l-1 12H7L6 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
  }
}

const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/javanica_coffeeroastery/" },
  { name: "TikTok", href: "https://www.instagram.com/javanica_coffeeroastery/" },
  { name: "YouTube", href: "/videos/index" },
  { name: "WhatsApp", href: "/outlets" },
  { name: "Store", href: "/shop" },
  { name: "Maps", href: "/outlets" },
];

const LEGAL_LINKS = [
  { label: "CONTACT US", href: "/outlets" },
  { label: "PRIVACY POLICY", href: "/about" },
  { label: "TERMS & CONDITIONS", href: "/about" },
];

export function Footer() {
  const brand = getBrandIdentity();
  const { lang } = useLanguage();
  const tr = (en: string) => (lang === "id" ? FOOTER_LABELS_ID[en] || en : en);

  return (
    <footer
      id="footer"
      className="relative bg-[#2c4330] text-white py-[42px] overflow-hidden"
    >
      {/* Signature Rimba Botanical Coffee Bean, Leaf & Dot-Grid SVG Backdrop */}
      <CoffeeBeanBackdrop variant="footer" />

      <div className="wc-container relative z-10">
        {/* Row 1: Brand Logo + Circular Outlined Social Icons (centered stack on mobile, left+right on lg+) */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <Link href="/" aria-label="Back to Javanica homepage">
            <BrandMark size="footer" />
          </Link>

          <nav
            aria-label="Social navigation"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-end gap-2.5"
          >
            {SOCIAL_LINKS.map((soc) => {
              const isExternal = soc.href.startsWith("http");
              const iconClass =
                "w-[36px] h-[36px] rounded-full border border-[#ebe0be]/55 flex items-center justify-center text-white opacity-85 hover:opacity-100 hover:bg-[#ff6002] hover:text-white hover:border-[#ff6002] transition-all";

              if (isExternal) {
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={soc.name}
                    className={iconClass}
                  >
                    <SocialIconSvg name={soc.name} />
                  </a>
                );
              }
              return (
                <Link
                  key={soc.name}
                  href={soc.href}
                  aria-label={soc.name}
                  className={iconClass}
                >
                  <SocialIconSvg name={soc.name} />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Top Horizontal Divider */}
        <hr className="h-px my-6 bg-[#ebe0be]/25 border-0" />

        {/* Row 2: Sitemap Navigation — LEFT-ALIGNED stack on mobile, 5-column balanced row on desktop (lg+) */}
        <div className="mb-4 flex flex-col gap-6 lg:flex-row lg:flex-nowrap lg:items-start lg:justify-center lg:gap-10 xl:gap-16">
          {FOOTER_JAVANICA_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="flex flex-col items-start text-left lg:items-center lg:text-center min-w-0"
            >
              {col.href ? (
                <Link
                  href={col.href}
                  className="text-[18px] lg:text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.03em] text-[#ebe0be] hover:text-[#ff7f33] transition-colors whitespace-nowrap"
                >
                  {tr(col.title)}
                </Link>
              ) : (
                <h3 className="text-[18px] lg:text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.03em] text-[#ebe0be] pb-[10px] whitespace-nowrap">
                  {tr(col.title)}
                </h3>
              )}

              {col.links && (
                <ul className="flex flex-col items-start lg:items-center gap-0.5 lg:gap-1.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] lg:text-[13px] xl:text-[15px] font-medium uppercase tracking-[0.02em] leading-[1.35] text-white/95 hover:text-[#ebe0be] transition-colors whitespace-nowrap"
                      >
                        {tr(link.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Row 3: 3 Centered Marketplace Logo Badges (wrapped 2+1 on mobile, 1 row on lg+) */}
        <div className="my-6 lg:my-10 flex flex-row flex-wrap items-center justify-center gap-4">
          <TokopediaBadge
            href={brand.marketplaces.tokopedia}
            variant="dark"
            subtitle="Javanica Coffee Mart"
          />
          <ShopeeBadge
            href={brand.marketplaces.shopee}
            variant="dark"
            subtitle="Roasted Coffee Beans"
          />
          <GoFoodBadge
            href={brand.marketplaces.gofood}
            variant="dark"
            subtitle="Bar Jl. BKR 155"
          />
        </div>

        {/* Row 4: Centered Legal Navigation in Warm Oat Cream */}
        <nav
          aria-label="Legal navigation"
          className="flex flex-row flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:gap-16 mb-6"
        >
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[14px] lg:text-[18px] font-semibold lg:font-bold uppercase tracking-[0.04em] text-[#ebe0be] hover:text-[#ff7f33] transition-colors"
            >
              {tr(item.label)}
            </Link>
          ))}
        </nav>

        {/* Bottom Horizontal Divider + Centered Copyright */}
        <hr className="h-px my-6 bg-[#ebe0be]/25 border-0" />
        <p className="text-center text-[13px] lg:text-[15px] text-[#ebe0be]/65">
          {brand.copyright} · Jl. BKR No. 155, Bandung
        </p>
      </div>
    </footer>
  );
}
