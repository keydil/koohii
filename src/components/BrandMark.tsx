import React from "react";
import { SITE_META } from "@/data/siteContent";

interface BrandMarkProps {
  size?: "header" | "footer";
}

export function BrandMark({ size = "header" }: BrandMarkProps) {
  const iconSize = size === "footer" ? 56 : 50;

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Signature #ff6002 Koohii Emblem: Roasted Coffee Bean + Japanese Tea Leaf */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:rotate-6"
        aria-hidden="true"
      >
        {/* Solid vibrant #ff6002 circular crest */}
        <circle cx="32" cy="32" r="30" fill="#ff6002" />
        {/* Subtle inner ring */}
        <circle cx="32" cy="32" r="25.5" stroke="#0e291e" strokeWidth="1.5" strokeOpacity="0.22" />

        {/* Stylized Roasted Coffee Bean (left-center) */}
        <ellipse
          cx="26.5"
          cy="34"
          rx="12.5"
          ry="16.5"
          transform="rotate(-18 26.5 34)"
          fill="#0e291e"
        />
        {/* Crisp S-curve center bean crease in #ff6002 */}
        <path
          d="M21 20 C26 26, 22 33, 27 39 C30 43, 31 46, 31 48"
          stroke="#ff6002"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Fresh Japanese Tea Leaf sprouting upper-right in deep tea green + cream vein */}
        <path
          d="M36 27 C36 16, 46 11, 53 14 C52 24, 45 31, 36 27 Z"
          fill="#1b4d37"
          stroke="#faf7f2"
          strokeWidth="1.6"
        />
        <path
          d="M38 25.5 C42 22, 46.5 18.5, 50.5 16"
          stroke="#e8dec8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Rising aroma accent spark */}
        <circle cx="44" cy="43" r="3.2" fill="#faf7f2" fillOpacity="0.92" />
      </svg>

      {/* Stacked KOOHII / COFFEE wordmark with #ff6002 brand accent */}
      <span className="flex flex-col leading-[0.94] tracking-[0.05em] font-bold uppercase">
        <span
          className={
            size === "footer"
              ? "text-[23px] text-[#ff6002]"
              : "text-[21px] text-[#ff6002]"
          }
        >
          {SITE_META.brandTop}
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className={
              size === "footer"
                ? "text-[19px] text-white"
                : "text-[17px] text-white"
            }
          >
            {SITE_META.brandBottom}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.12em] text-[#7ad09d]">
            コーヒー
          </span>
        </span>
      </span>
    </span>
  );
}
