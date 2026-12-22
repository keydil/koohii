import React from "react";
import Link from "next/link";

interface OriginLogoProps {
  name: string;
  subtitle: string;
  href?: string;
  emblem: React.ReactNode;
}

function OriginLogoLockup({ name, subtitle, href = "/shop?category=SINGLE+ORIGIN", emblem }: OriginLogoProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 sm:gap-3 px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-md transition-all hover:bg-[#f7f4ee] min-w-0 justify-start"
    >
      <span className="shrink-0 transition-transform duration-300 group-hover:scale-105">
        {emblem}
      </span>
      <span className="flex flex-col leading-none text-left min-w-0">
        <span className="text-[11.5px] sm:text-[14px] lg:text-[15px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.11em] text-[#2c4330] group-hover:text-[#ff6002] transition-colors truncate">
          {name}
        </span>
        <span className="text-[7.5px] sm:text-[9px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.18em] text-[#6a756e] mt-1 truncate">
          {subtitle}
        </span>
      </span>
    </Link>
  );
}

/** 1. Mount Manglayang — Twin peaks + rising highland sun */
export function ManglayangLogo() {
  return (
    <OriginLogoLockup
      name="MANGLAYANG"
      subtitle="1,600 MASL · BANDUNG"
      emblem={
        <svg viewBox="0 0 44 44" className="w-8 h-8 sm:w-10 sm:h-10" fill="none" aria-hidden="true">
          <circle cx="22" cy="22" r="20" stroke="#2c4330" strokeWidth="1.6" />
          <circle cx="28" cy="14" r="4" fill="#ff6002" />
          <path
            d="M7 29L16.5 14.5L22.5 23.5L27 18L37 29H7Z"
            fill="#2c4330"
          />
          <path
            d="M16.5 14.5L19.5 22L16.5 20.5L13.5 22.5L16.5 14.5Z"
            fill="#ebe0be"
          />
          <path d="M11 33.5H33" stroke="#3f6b47" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      }
    />
  );
}

/** 2. Mount Papandayan — Caldera rim + volcanic crater plume seal */
export function PapandayanLogo() {
  return (
    <OriginLogoLockup
      name="PAPANDAYAN"
      subtitle="2,200 MASL · GARUT"
      emblem={
        <svg viewBox="0 0 44 44" className="w-8 h-8 sm:w-10 sm:h-10" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="38" height="38" rx="10" stroke="#2c4330" strokeWidth="1.6" />
          {/* Steam plume rising from crater */}
          <path
            d="M19 16C19 13.5 21 12.5 21 10.5M24.5 16C24.5 13.8 26.5 12.5 26.5 10"
            stroke="#ff6002"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Volcanic caldera silhouette */}
          <path
            d="M8 33L16 19H28L36 33H8Z"
            fill="#2c4330"
          />
          <path
            d="M18.5 19L22 23.5L25.5 19"
            stroke="#ebe0be"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M13 33C17 29.5 27 29.5 31 33" stroke="#ff6002" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      }
    />
  );
}

/** 3. Cikajang Garut — Botanical coffee branch & ripe natural cherries */
export function CikajangLogo() {
  return (
    <OriginLogoLockup
      name="CIKAJANG"
      subtitle="GARUT · NATURAL"
      emblem={
        <svg viewBox="0 0 44 44" className="w-8 h-8 sm:w-10 sm:h-10" fill="none" aria-hidden="true">
          <circle cx="22" cy="22" r="20" stroke="#1c5439" strokeWidth="1.6" strokeDasharray="3 2.5" />
          {/* Curved branch */}
          <path
            d="M11 31C16 25 22 19 32 13"
            stroke="#2c4330"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Coffee leaves */}
          <path
            d="M15 26C11 22 12 16 18 15C19 20 18 24 15 26Z"
            fill="#1c5439"
          />
          <path
            d="M23 19C26 14 31 14 34 19C30 22 26 22 23 19Z"
            fill="#3f6b47"
          />
          {/* Ripe coffee cherries */}
          <circle cx="22" cy="26.5" r="3.4" fill="#ff6002" />
          <circle cx="29" cy="25.5" r="3.1" fill="#ff6002" />
          <circle cx="25.5" cy="31.5" r="2.8" fill="#2c4330" />
        </svg>
      }
    />
  );
}

/** 4. Gunung Manik — Diamond ridge crest & roasted bean gem core */
export function GunungManikLogo() {
  return (
    <OriginLogoLockup
      name="GUNUNG MANIK"
      subtitle="1,500 MASL · ORIGIN"
      emblem={
        <svg viewBox="0 0 44 44" className="w-8 h-8 sm:w-10 sm:h-10" fill="none" aria-hidden="true">
          {/* Diamond crest */}
          <path
            d="M22 3L41 22L22 41L3 22L22 3Z"
            stroke="#2c4330"
            strokeWidth="1.7"
            fill="#faf7f1"
          />
          {/* Stylized peak outline inside diamond */}
          <path
            d="M11 25L18.5 15L22 19.5L25.5 15L33 25"
            stroke="#2c4330"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center bean jewel */}
          <ellipse cx="22" cy="27.5" rx="4.2" ry="5.5" fill="#ff6002" />
          <path
            d="M22 22.8C20.8 25.3 23.2 29.7 22 32.2"
            stroke="#ffffff"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      }
    />
  );
}

/** 5. Sumedang Daendels Lot — Winding highland road & terraced hills */
export function SumedangLogo() {
  return (
    <OriginLogoLockup
      name="SUMEDANG"
      subtitle="DAENDELS LOT · 1,350M"
      emblem={
        <svg viewBox="0 0 44 44" className="w-8 h-8 sm:w-10 sm:h-10" fill="none" aria-hidden="true">
          {/* Heritage arch frame */}
          <path
            d="M6 22C6 12.6 13.2 5 22 5C30.8 5 38 12.6 38 22V36H6V22Z"
            stroke="#2c4330"
            strokeWidth="1.6"
          />
          {/* Highland rolling hills */}
          <path
            d="M6 25C12 20 18 20 24 24C29 27 34 25 38 22V36H6V25Z"
            fill="#2c4330"
          />
          {/* Winding heritage Daendels path */}
          <path
            d="M20 36C20 31.5 26 30 24.5 26.5C23.2 23.5 19.5 22.8 21.5 19"
            stroke="#ff6002"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Sun / altitude star */}
          <circle cx="22" cy="12.5" r="2.6" fill="#ff6002" />
        </svg>
      }
    />
  );
}
