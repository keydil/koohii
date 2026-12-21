import React from "react";

interface LogoBadgeProps {
  href: string;
  variant?: "dark" | "light" | "compact" | "bare";
  subtitle?: string;
}

export function TokopediaBadge({ href, variant = "light", subtitle }: LogoBadgeProps) {
  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const isBare = variant === "bare";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Javanica Coffee Mart di Tokopedia"
      className={[
        "inline-flex items-center gap-2.5 transition-all group",
        isBare
          ? "px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-md hover:bg-[#f7f4ee] min-w-0"
          : isCompact
            ? "px-3 py-1.5 rounded border border-[#d6e7da] bg-white hover:border-[#03ac0e]"
            : isDark
              ? "px-4 py-2.5 rounded border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#42b549]"
              : "px-4 py-2.5 rounded border border-[#dce7de] bg-white hover:border-[#03ac0e]",
      ].join(" ")}
    >
      {/* Tokopedia Iconic Green Bag & Owl Silhouette Mark */}
      <svg
        viewBox="0 0 36 36"
        className={isCompact ? "w-5 h-5 shrink-0" : isBare ? "w-8 h-8 sm:w-9 sm:h-9 shrink-0" : "w-7 h-7 shrink-0"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M13 10.5C13 7.5 15.2 5.5 18 5.5C20.8 5.5 23 7.5 23 10.5"
          stroke="#42b549"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect x="4" y="10" width="28" height="22" rx="6" fill="#42b549" />
        <circle cx="13" cy="20" r="4.5" fill="#ffffff" />
        <circle cx="23" cy="20" r="4.5" fill="#ffffff" />
        <circle cx="13.8" cy="20" r="2.1" fill="#0e291e" />
        <circle cx="22.2" cy="20" r="2.1" fill="#0e291e" />
        <path d="M16.2 24.2L18 26.5L19.8 24.2H16.2Z" fill="#ffcf33" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={[
            "font-bold tracking-tight lowercase",
            isCompact ? "text-[14px]" : "text-[16px]",
            isDark ? "text-[#58d660]" : "text-[#03ac0e]",
          ].join(" ")}
        >
          tokopedia
        </span>
        {subtitle && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.12em] mt-1 ${
              isDark ? "text-white/60" : "text-[#5b6961]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </a>
  );
}

export function ShopeeBadge({ href, variant = "light", subtitle }: LogoBadgeProps) {
  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const isBare = variant === "bare";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Javanica Roasted Coffee Beans di Shopee"
      className={[
        "inline-flex items-center gap-2.5 transition-all group",
        isBare
          ? "px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-md hover:bg-[#f7f4ee] min-w-0"
          : isCompact
            ? "px-3 py-1.5 rounded border border-[#f5d8cc] bg-white hover:border-[#ee4d2d]"
            : isDark
              ? "px-4 py-2.5 rounded border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#ee4d2d]"
              : "px-4 py-2.5 rounded border border-[#f2ddd3] bg-white hover:border-[#ee4d2d]",
      ].join(" ")}
    >
      {/* Shopee Iconic Orange Shopping Bag + S Mark */}
      <svg
        viewBox="0 0 36 36"
        className={isCompact ? "w-5 h-5 shrink-0" : isBare ? "w-8 h-8 sm:w-9 sm:h-9 shrink-0" : "w-7 h-7 shrink-0"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12.5 11C12.5 7.7 15 5.2 18 5.2C21 5.2 23.5 7.7 23.5 11"
          stroke="#ee4d2d"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M6.5 11H29.5L31 28.5C31.2 30.7 29.5 32.5 27.3 32.5H8.7C6.5 32.5 4.8 30.7 5 28.5L6.5 11Z"
          fill="#ee4d2d"
        />
        <path
          d="M21.8 17.5C21.6 15.8 20.1 15 18.1 15C16.1 15 14.6 16 14.6 17.6C14.6 19.3 16.2 19.9 18.2 20.5C20.4 21.1 22.1 21.9 22.1 24C22.1 26.2 20.3 27.5 17.8 27.5C15.5 27.5 13.8 26.4 13.6 24.4"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={[
            "font-bold tracking-tight",
            isCompact ? "text-[14px]" : "text-[16px]",
            isDark ? "text-[#ff785a]" : "text-[#ee4d2d]",
          ].join(" ")}
        >
          Shopee
        </span>
        {subtitle && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.12em] mt-1 ${
              isDark ? "text-white/60" : "text-[#5b6961]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </a>
  );
}

export function GoFoodBadge({ href, variant = "light", subtitle }: LogoBadgeProps) {
  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const isBare = variant === "bare";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Javanica Coffee & Roastery di GoFood"
      className={[
        "inline-flex items-center gap-2.5 transition-all group",
        isBare
          ? "px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-md hover:bg-[#f7f4ee] min-w-0"
          : isCompact
            ? "px-3 py-1.5 rounded border border-[#f5d2d5] bg-white hover:border-[#ee2737]"
            : isDark
              ? "px-4 py-2.5 rounded border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#ee2737]"
              : "px-4 py-2.5 rounded border border-[#f3d8da] bg-white hover:border-[#ee2737]",
      ].join(" ")}
    >
      {/* GoFood Iconic Red Circle + Fork & Spoon Mark */}
      <svg
        viewBox="0 0 36 36"
        className={isCompact ? "w-5 h-5 shrink-0" : isBare ? "w-8 h-8 sm:w-9 sm:h-9 shrink-0" : "w-7 h-7 shrink-0"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="15" fill="#ee2737" />
        {/* Fork */}
        <path
          d="M12.5 10V16.5M14.5 10V16.5M16.5 10V16.5M14.5 16.5V26"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M12.5 15.5C12.5 17.5 16.5 17.5 16.5 15.5"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Spoon */}
        <ellipse cx="22.5" cy="14" rx="2.6" ry="3.8" fill="#ffffff" />
        <path d="M22.5 17.5V26" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={[
            "font-extrabold tracking-tight lowercase",
            isCompact ? "text-[14px]" : "text-[16px]",
            isDark ? "text-[#ff6470]" : "text-[#ee2737]",
          ].join(" ")}
        >
          gofood
        </span>
        {subtitle && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.12em] mt-1 ${
              isDark ? "text-white/60" : "text-[#5b6961]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </a>
  );
}
