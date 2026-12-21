import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { getBrandIdentity } from "@/lib/brandConfig";

const FOOTER_FNB_COLUMNS = [
  {
    title: "MENU",
    links: [
      { label: "ESPRESSO & COFFEE", href: "/menu" },
      { label: "TEA & MATCHA", href: "/menu" },
      { label: "SIGNATURE DRINKS", href: "/menu" },
      { label: "COLD BREW", href: "/menu" },
      { label: "FRESH PASTRIES", href: "/menu" },
    ],
  },
  {
    title: "SHOP",
    links: [
      { label: "COFFEE BEANS", href: "/shop" },
      { label: "UJI MATCHA TIN", href: "/shop" },
      { label: "CERAMICS & GEAR", href: "/shop#gear" },
      { label: "BREW GUIDES", href: "/brew-guides" },
    ],
  },
  {
    title: "OUTLETS",
    links: [
      { label: "JAKARTA SENOPATI", href: "/outlets" },
      { label: "JAKARTA KEMANG", href: "/outlets" },
      { label: "BANDUNG ROAST LAB", href: "/outlets" },
      { label: "BALI CANGGU", href: "/outlets" },
      { label: "TOKYO KIYOSUMI", href: "/outlets" },
    ],
  },
  {
    title: "PARTNERSHIP",
    links: [
      { label: "COFFEE CART", href: "/partnership" },
      { label: "WHOLESALE B2B", href: "/partnership#wholesale" },
      { label: "FRANCHISE", href: "/partnership#inquiry" },
    ],
  },
  { title: "PROMO & EVENTS", href: "/events" },
  { title: "JOURNAL", href: "/journal" },
  { title: "ABOUT US", href: "/about" },
];

const SOCIAL_LINKS = [
  { name: "Instagram", label: "IG" },
  { name: "TikTok", label: "TT" },
  { name: "YouTube", label: "YT" },
  { name: "WhatsApp", label: "WA" },
  { name: "X", label: "X" },
  { name: "LINE", label: "LN" },
];

export function Footer() {
  const brand = getBrandIdentity();

  return (
    <footer
      id="footer"
      className="relative bg-[#0e291e] text-white py-[42px] overflow-hidden"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="koohii-footer-dots" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.5" fill="#e8dec8" />
            <circle cx="32" cy="24" r="1.2" fill="#ff6002" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#koohii-footer-dots)" />
        <circle cx="92%" cy="15%" r="260" fill="none" stroke="#7ad09d" strokeWidth="1.5" />
        <circle cx="8%" cy="85%" r="220" fill="none" stroke="#ff6002" strokeWidth="1.2" />
      </svg>

      <div className="wc-container relative z-10">
        {/* Row 1: Brand Logo + Socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link href="/" aria-label="Back to homepage">
            <BrandMark size="footer" />
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href="#social-media"
                aria-label={soc.name}
                className="w-[34px] h-[34px] rounded-full border border-[#e8dec8]/60 flex items-center justify-center text-[11px] font-bold tracking-tight text-white opacity-75 hover:opacity-100 hover:text-[#ff6002] hover:border-[#ff6002] transition-all"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>

        <hr className="h-px my-7 bg-[#e8dec8]/25 border-0" />

        {/* Row 2: 7-Column Centered Sitemap */}
        <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center lg:items-start justify-center gap-7 lg:gap-6 xl:gap-8 text-center">
          {FOOTER_FNB_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col items-center gap-2.5 min-w-0">
              {col.href ? (
                <Link
                  href={col.href}
                  className="text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.02em] text-[#e8dec8] hover:text-[#ff7f33] transition-colors whitespace-nowrap"
                >
                  {col.title}
                </Link>
              ) : (
                <h3 className="text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.02em] text-[#e8dec8] whitespace-nowrap">
                  {col.title}
                </h3>
              )}

              {col.links && (
                <ul className="flex flex-col items-center gap-1.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] xl:text-[14px] font-medium uppercase tracking-[0.02em] text-white/85 hover:text-[#ff7f33] transition-colors whitespace-nowrap"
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

        {/* Row 3: Order Delivery Platform Badges */}
        <div className="my-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={brand.deliveryLinks.gofood}
            target="_blank"
            rel="noreferrer"
            className="w-[210px] h-[52px] border border-[#e8dec8]/25 hover:border-[#ff6002] rounded flex flex-col items-center justify-center px-3 text-[#e8dec8] transition-colors"
          >
            <span className="text-[13px] font-extrabold tracking-[0.14em]">ORDER ON GOFOOD</span>
            <span className="text-[9px] tracking-[0.2em] text-[#7ad09d]">INSTANT DELIVERY</span>
          </a>

          <a
            href={brand.deliveryLinks.grabfood}
            target="_blank"
            rel="noreferrer"
            className="w-[210px] h-[52px] border border-[#e8dec8]/25 hover:border-[#ff6002] rounded flex flex-col items-center justify-center px-3 text-[#e8dec8] transition-colors"
          >
            <span className="text-[13px] font-extrabold tracking-[0.14em]">ORDER ON GRABFOOD</span>
            <span className="text-[9px] tracking-[0.2em] text-[#7ad09d]">PICKUP &amp; DELIVERY</span>
          </a>

          <a
            href={brand.deliveryLinks.shopeefood}
            target="_blank"
            rel="noreferrer"
            className="w-[210px] h-[52px] border border-[#e8dec8]/25 hover:border-[#ff6002] rounded flex flex-col items-center justify-center px-3 text-[#e8dec8] transition-colors"
          >
            <span className="text-[13px] font-extrabold tracking-[0.14em]">SHOPEEFOOD</span>
            <span className="text-[9px] tracking-[0.2em] text-[#ff7f33]">DAILY PROMO</span>
          </a>
        </div>

        {/* Row 4: Legal Nav */}
        <nav
          aria-label="Legal navigation"
          className="flex flex-wrap items-center justify-center gap-6 lg:gap-14 mb-8"
        >
          {[
            { label: "CONTACT", href: "/partnership#inquiry" },
            { label: "CAREERS", href: "/about" },
            { label: "PRIVACY POLICY", href: "/about" },
            { label: "TERMS", href: "/about" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[15px] lg:text-[17px] font-bold uppercase tracking-[0.04em] text-[#e8dec8] hover:text-[#ff7f33] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <hr className="h-px my-6 bg-[#e8dec8]/20 border-0" />
        <p className="text-center text-[14px] lg:text-[15px] text-[#e8dec8]/55">
          {brand.copyright}
        </p>
      </div>
    </footer>
  );
}
