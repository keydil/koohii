import React from "react";
import { getBrandIdentity } from "@/lib/brandConfig";

interface BrandMarkProps {
  size?: "header" | "footer";
}

export function BrandMark({ size = "header" }: BrandMarkProps) {
  const brand = getBrandIdentity();
  const isFooter = size === "footer";

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 select-none group">
      {/* Real Javanica Coffee & Roastery circular #ff6002 emblem */}
      <span
        className={[
          "relative rounded-full overflow-hidden shrink-0 ring-2 ring-[#ff6002]/40 shadow-[0_2px_12px_rgba(255,96,2,0.28)] transition-transform duration-300 group-hover:scale-105 bg-[#ff6002]",
          isFooter
            ? "w-[60px] h-[60px]"
            : "w-[38px] h-[38px] sm:w-[46px] sm:h-[46px] lg:w-[52px] lg:h-[52px]",
        ].join(" ")}
      >
        <img
          src={brand.logoImageUrl}
          alt={`${brand.brandTop} ${brand.brandBottom}`}
          className="w-full h-full object-contain scale-[1.03]"
        />
      </span>

      <span className="flex flex-col leading-[0.98] tracking-[0.04em] font-bold uppercase text-left">
        <span
          className={
            isFooter
              ? "text-[22px] text-[#ff6002]"
              : "text-[15px] sm:text-[18px] lg:text-[20px] text-[#ff6002]"
          }
        >
          {brand.brandTop}
        </span>
        <span className="flex items-center gap-1.5 mt-0.5">
          <span
            className={
              isFooter
                ? "text-[13px] tracking-[0.12em] text-white"
                : "text-[9px] sm:text-[11px] lg:text-[12px] tracking-[0.1em] sm:tracking-[0.12em] text-white whitespace-nowrap"
            }
          >
            {brand.brandBottom}
          </span>
        </span>
      </span>
    </span>
  );
}
