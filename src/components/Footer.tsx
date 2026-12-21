import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { getBrandIdentity } from "@/lib/brandConfig";
import { GoFoodBadge, ShopeeBadge, TokopediaBadge } from "./MarketplaceLogos";

const FOOTER_JAVANICA_COLUMNS = [
  {
    title: "ROASTED BEANS",
    links: [
      { label: "HOUSE BLENDS", href: "/shop?category=HOUSE+BLEND" },
      { label: "SINGLE ORIGIN", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "GREEN BEANS G1", href: "/shop?category=GREEN+BEANS" },
      { label: "FULL CATALOG", href: "/shop" },
    ],
  },
  {
    title: "WEST JAVA ORIGINS",
    links: [
      { label: "MANGLAYANG", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "PAPANDAYAN", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "CIKAJANG GARUT", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "GUNUNG MANIK", href: "/shop?category=SINGLE+ORIGIN" },
      { label: "SUMEDANG", href: "/shop?category=SINGLE+ORIGIN" },
    ],
  },
  {
    title: "IN-STORE & B2B",
    links: [
      { label: "BAR MENU BKR 155", href: "/menu" },
      { label: "CAFE BEAN SUPPLY", href: "/partnership" },
      { label: "CUSTOM BLEND", href: "/partnership#inquiry" },
      { label: "JASA ROASTING", href: "/partnership#inquiry" },
      { label: "GRIND & BREW GUIDES", href: "/brew-guides" },
      { label: "ROASTERY JOURNAL", href: "/journal" },
      { label: "PROMO & CUPPING", href: "/events" },
    ],
  },
  { title: "OUR STORY", href: "/about" },
  { title: "VISIT US", href: "/outlets" },
  { title: "GALLERY", href: "/photos/index" },
  { title: "VIDEOS", href: "/videos/index" },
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
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21l1.65-3.8A8.5 8.5 0 1 1 7.8 19.8L3 21Z" />
          <path d="M9.5 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c-.1.1-.1.3 0 .5.4.8 1.2 1.6 2 2 .2.1.4.1.5 0l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.3-1.7.4-3.3-.3-1.8-.8-3.4-2.4-4.2-4.2-.7-1.6-.6-2.7-.3-3.3Z" />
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
  { name: "WhatsApp", href: "/partnership#inquiry" },
  { name: "Store", href: "/shop" },
  { name: "Maps", href: "/outlets" },
];

const LEGAL_LINKS = [
  { label: "CONTACTS", href: "/outlets" },
  { label: "B2B INQUIRY", href: "/partnership#inquiry" },
  { label: "PRIVACY POLICY", href: "/about" },
  { label: "TERMS & CONDITIONS", href: "/about" },
];

export function Footer() {
  const brand = getBrandIdentity();

  return (
    <footer
      id="footer"
      className="relative bg-[#0e291e] text-white py-[35px] overflow-hidden"
    >
      {/* Subtle dotted & curved pattern matching reference footer */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="javanica-footer-dots" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.5" fill="#e8dec8" />
            <circle cx="32" cy="24" r="1.2" fill="#ff6002" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#javanica-footer-dots)" />
        <circle cx="92%" cy="15%" r="260" fill="none" stroke="#7ad09d" strokeWidth="1.5" />
        <circle cx="8%" cy="85%" r="220" fill="none" stroke="#ff6002" strokeWidth="1.2" />
      </svg>

      <div className="wc-container relative z-10">
        {/* Row 1: Brand Logo + Circular Outlined Social Icons (centered stack on mobile, left+right on lg+) */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <Link href="/" aria-label="Back to Javanica homepage">
            <BrandMark size="footer" />
          </Link>

          <nav
            aria-label="Social navigation"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-end gap-2"
          >
            {SOCIAL_LINKS.map((soc) => {
              const isExternal = soc.href.startsWith("http");
              const iconClass =
                "w-[34px] h-[34px] rounded-full border border-[#e8dec8]/65 flex items-center justify-center text-white opacity-75 hover:opacity-100 hover:text-[#ff6002] hover:border-[#ff6002] transition-all";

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
        <hr className="h-px my-6 bg-[#e8dec8]/25 border-0" />

        {/* Row 2: Sitemap Navigation — LEFT-ALIGNED stack on mobile, 7-column CENTERED row on desktop (lg+) */}
        <div className="mb-4 flex flex-col gap-6 lg:flex-row lg:flex-nowrap lg:items-start lg:justify-center lg:gap-5 xl:gap-8">
          {FOOTER_JAVANICA_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="flex flex-col items-start text-left lg:items-center lg:text-center min-w-0"
            >
              {col.href ? (
                <Link
                  href={col.href}
                  className="text-[18px] lg:text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.02em] text-[#e8dec8] hover:text-[#ff7f33] transition-colors whitespace-nowrap"
                >
                  {col.title}
                </Link>
              ) : (
                <h3 className="text-[18px] lg:text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.02em] text-[#e8dec8] pb-[10px] whitespace-nowrap">
                  {col.title}
                </h3>
              )}

              {col.links && (
                <ul className="flex flex-col items-start lg:items-center gap-0.5 lg:gap-1.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] lg:text-[13px] xl:text-[15px] font-medium uppercase tracking-[0.02em] leading-[1.35] text-white/90 hover:text-[#ff7f33] transition-colors whitespace-nowrap"
                      >
                        {link.label}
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

        {/* Row 4: Centered Legal Navigation in Warm Cream */}
        <nav
          aria-label="Legal navigation"
          className="flex flex-row flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:gap-16 mb-6"
        >
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[14px] lg:text-[18px] font-semibold lg:font-bold uppercase tracking-[0.04em] text-[#e8dec8] hover:text-[#ff7f33] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Horizontal Divider + Centered Copyright */}
        <hr className="h-px my-6 bg-[#e8dec8]/25 border-0" />
        <p className="text-center text-[13px] lg:text-[15px] text-[#e8dec8]/50">
          {brand.copyright} · Jl. BKR No. 155, Bandung
        </p>
      </div>
    </footer>
  );
}
