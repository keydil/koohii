import React from "react";
import { getBrandIdentity } from "@/lib/brandConfig";

interface BrandMarkProps {
  size?: "header" | "footer";
}

export function BrandMark({ size = "header" }: BrandMarkProps) {
  const brand = getBrandIdentity();
  const isFooter = size === "footer";

  return (
    <span className="inline-flex items-center select-none group">
      <img
        src={brand.logoImageUrl}
        alt={`${brand.brandTop} ${brand.brandBottom}`}
        className={[
          "w-auto object-contain brightness-[1.18] transition-transform duration-300 group-hover:scale-[1.03]",
          isFooter
            ? "h-[44px] sm:h-[52px]"
            : "h-[28px] sm:h-[34px] lg:h-[38px] xl:h-[42px]",
        ].join(" ")}
      />
    </span>
  );
}
