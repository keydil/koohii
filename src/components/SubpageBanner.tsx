import React from "react";

export type BannerTheme = "silver" | "rankings" | "boulder" | "lead" | "speed" | "purple";

interface SubpageBannerProps {
  title: string;
  subtitle?: string;
  theme?: BannerTheme;
  variant?: "standard" | "tall-slanted";
}

export function SubpageBanner({
  title,
  subtitle,
  variant = "standard",
}: SubpageBannerProps) {
  const isTall = variant === "tall-slanted";

  return (
    <section
      className={[
        "relative w-full overflow-hidden bg-[#f6f2ea] text-[#0e291e] border-b border-[#e5ded0]",
        isTall
          ? "min-h-[185px] lg:min-h-[215px] flex items-center wc-hero-clip"
          : "min-h-[130px] lg:min-h-[155px] flex items-center justify-center",
      ].join(" ")}
    >
      <div
        className={[
          "wc-container relative z-10 py-8 flex flex-col",
          isTall ? "items-start text-left pb-11" : "items-center text-center",
        ].join(" ")}
      >
        <h1 className="text-[30px] sm:text-[40px] lg:text-[48px] font-bold uppercase tracking-[0.02em] leading-[108%] text-[#0e291e]">
          {title}
        </h1>
        <span
          className="mt-3 block h-1 w-14 -skew-x-[45deg] bg-[#ff6002]"
          aria-hidden="true"
        />
        {subtitle && (
          <p className="mt-3 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4c5b53]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
