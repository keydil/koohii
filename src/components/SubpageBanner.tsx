import React from "react";

export type BannerTheme = "silver" | "rankings" | "boulder" | "lead" | "speed" | "purple";

interface SubpageBannerProps {
  title: string;
  subtitle?: string;
  theme?: BannerTheme;
  variant?: "standard" | "tall-slanted";
}

const THEME_GRADIENT: Record<BannerTheme, string> = {
  // Deep botanical tea-leaf charcoal -> warm sage
  silver: "from-[#0e291e] via-[#1f4b37] to-[#4e7a62]",
  // Rich Japanese sencha-olive for Rankings & About
  rankings: "from-[#0d2419] via-[#234d38] to-[#5d8169]",
  // Signature Koohii Espresso Orange (#ff6002)
  boulder: "from-[#6b2400] via-[#cc4a00] to-[#ff6002]",
  // Uji Ceremonial Tea & Matcha Green
  lead: "from-[#0a2d1c] via-[#1f623d] to-[#3d9460]",
  // Roasted Hojicha & Pour-Over Copper
  speed: "from-[#4d2509] via-[#8f4914] to-[#cc752c]",
  // Botanical Cold Brew Deep Forest Teal
  purple: "from-[#0c2924] via-[#195448] to-[#2e8572]",
};

export function SubpageBanner({
  title,
  subtitle,
  theme = "silver",
  variant = "standard",
}: SubpageBannerProps) {
  const isTall = variant === "tall-slanted";

  return (
    <section
      className={[
        "relative w-full overflow-hidden bg-gradient-to-r text-white",
        THEME_GRADIENT[theme],
        isTall
          ? "min-h-[210px] lg:min-h-[250px] flex items-center wc-hero-clip"
          : "min-h-[135px] lg:min-h-[160px] flex items-center justify-center",
      ].join(" ")}
    >
      {/* Organic tea-leaf & roasted-bean silhouette + dot-matrix overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`koohii-dots-${theme}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#e8dec8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#koohii-dots-${theme})`} />
        <path
          d="M-60 120 C80 10, 260 20, 340 130 C410 220, 210 290, 60 250 Z"
          fill="rgba(255,96,2,0.16)"
        />
        <path
          d="M1120 -40 C1280 -20, 1460 60, 1380 185 C1300 270, 1080 210, 1030 95 Z"
          fill="rgba(14,41,30,0.3)"
        />
        <ellipse cx="72%" cy="55%" rx="190" ry="95" fill="rgba(232,222,200,0.1)" />
      </svg>

      <div
        className={[
          "wc-container relative z-10 py-8",
          isTall ? "text-left pb-12" : "text-center",
        ].join(" ")}
      >
        <h1 className="text-[32px] sm:text-[42px] lg:text-[52px] font-bold uppercase tracking-[0.03em] leading-[110%] drop-shadow-sm">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2.5 text-[13px] lg:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#e8dec8]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
