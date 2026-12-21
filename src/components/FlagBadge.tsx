import React from "react";

export type FlagCode =
  | "jpn"
  | "idn"
  | "gbr"
  | "usa"
  | "chn"
  | "fra"
  | "aut"
  | "slo"
  | "kor"
  | "ita"
  | "pol"
  | "aus";

export function FlagBadge({ type, size = 30 }: { type: FlagCode; size?: number }) {
  const cls = "rounded-full border border-[#d9d2c5] shrink-0 overflow-hidden";

  switch (type) {
    case "jpn":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect width="32" height="32" fill="#ffffff" />
          <circle cx="16" cy="16" r="7.5" fill="#bc002d" />
        </svg>
      );
    case "idn":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect y="0" width="32" height="16" fill="#ce1126" />
          <rect y="16" width="32" height="16" fill="#ffffff" />
        </svg>
      );
    case "chn":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect width="32" height="32" fill="#de2910" />
          <polygon
            points="10,7 11.4,11.2 15.8,11.2 12.2,13.8 13.6,18 10,15.4 6.4,18 7.8,13.8 4.2,11.2 8.6,11.2"
            fill="#ffde00"
          />
          <circle cx="19" cy="8.5" r="1.2" fill="#ffde00" />
          <circle cx="21" cy="12" r="1.2" fill="#ffde00" />
          <circle cx="21" cy="16" r="1.2" fill="#ffde00" />
          <circle cx="19" cy="19.5" r="1.2" fill="#ffde00" />
        </svg>
      );
    case "usa":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect width="32" height="32" fill="#ffffff" />
          <rect y="0" width="32" height="3" fill="#b22234" />
          <rect y="6" width="32" height="3" fill="#b22234" />
          <rect y="12" width="32" height="3" fill="#b22234" />
          <rect y="18" width="32" height="3" fill="#b22234" />
          <rect y="24" width="32" height="3" fill="#b22234" />
          <rect y="30" width="32" height="3" fill="#b22234" />
          <rect width="16" height="16" fill="#3c3b6e" />
          <circle cx="5" cy="5" r="1" fill="#fff" />
          <circle cx="10" cy="5" r="1" fill="#fff" />
          <circle cx="7.5" cy="9" r="1" fill="#fff" />
          <circle cx="5" cy="12.5" r="1" fill="#fff" />
          <circle cx="10" cy="12.5" r="1" fill="#fff" />
        </svg>
      );
    case "fra":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect x="0" width="11" height="32" fill="#002395" />
          <rect x="11" width="10" height="32" fill="#ffffff" />
          <rect x="21" width="11" height="32" fill="#ed2939" />
        </svg>
      );
    case "ita":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect x="0" width="11" height="32" fill="#009246" />
          <rect x="11" width="10" height="32" fill="#ffffff" />
          <rect x="21" width="11" height="32" fill="#ce2b37" />
        </svg>
      );
    case "aut":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect y="0" width="32" height="11" fill="#ed2939" />
          <rect y="11" width="32" height="10" fill="#ffffff" />
          <rect y="21" width="32" height="11" fill="#ed2939" />
        </svg>
      );
    case "pol":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect y="0" width="32" height="16" fill="#ffffff" />
          <rect y="16" width="32" height="16" fill="#dc143c" />
        </svg>
      );
    case "slo":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect y="0" width="32" height="11" fill="#ffffff" />
          <rect y="11" width="32" height="10" fill="#005da4" />
          <rect y="21" width="32" height="11" fill="#ed1c24" />
          <circle cx="10" cy="11" r="3" fill="#005da4" stroke="#ffffff" strokeWidth="1" />
        </svg>
      );
    case "kor":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect width="32" height="32" fill="#ffffff" />
          <path d="M16 9 A7 7 0 0 1 16 23 A3.5 3.5 0 0 1 16 16 A3.5 3.5 0 0 0 16 9 Z" fill="#cd2e3a" />
          <path d="M16 23 A7 7 0 0 1 16 9 A3.5 3.5 0 0 1 16 16 A3.5 3.5 0 0 0 16 23 Z" fill="#0047a0" />
        </svg>
      );
    case "aus":
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect width="32" height="32" fill="#00008b" />
          <rect width="16" height="16" fill="#012169" />
          <path d="M0 0 L16 16 M16 0 L0 16" stroke="#ffffff" strokeWidth="2.5" />
          <path d="M8 0 V16 M0 8 H16" stroke="#c8102e" strokeWidth="2.5" />
          <circle cx="24" cy="10" r="1.6" fill="#ffffff" />
          <circle cx="22" cy="19" r="1.4" fill="#ffffff" />
          <circle cx="26" cy="23" r="1.6" fill="#ffffff" />
          <circle cx="8" cy="23" r="2.2" fill="#ffffff" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" width={size} height={size} className={cls}>
          <rect width="32" height="32" fill="#012169" />
          <path d="M0 0 L32 32 M32 0 L0 32" stroke="#ffffff" strokeWidth="6" />
          <path d="M0 0 L32 32 M32 0 L0 32" stroke="#c8102e" strokeWidth="2.4" />
          <path d="M16 0 V32 M0 16 H32" stroke="#ffffff" strokeWidth="8" />
          <path d="M16 0 V32 M0 16 H32" stroke="#c8102e" strokeWidth="4.5" />
        </svg>
      );
  }
}
