import React from "react";

interface CoffeeBeanBackdropProps {
  variant?: "footer" | "section" | "banner";
}

/**
 * Botanical Coffee Bean & Dot-Grid SVG Backdrop (Rimba Forest Green theme)
 * 3-layer composition:
 * 1. Evenly spaced soft dot matrix
 * 2. Oversized low-contrast translucent coffee bean silhouettes
 * 3. Delicate outlined coffee beans (with S-crease) & coffee leaves
 */
export function CoffeeBeanBackdrop({ variant = "footer" }: CoffeeBeanBackdropProps) {
  const patternId = `rimba-dots-${variant}`;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1440 620"
      aria-hidden="true"
    >
      <defs>
        <pattern id={patternId} width="54" height="54" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="1.7" fill="#d9e4d7" fillOpacity="0.18" />
        </pattern>
      </defs>

      {/* Layer 1: Subtle Dot Matrix */}
      <rect width="1440" height="620" fill={`url(#${patternId})`} />

      {/* Layer 2: Large Soft Translucent Coffee-Bean Silhouettes */}
      <g fill="#3b5740" fillOpacity="0.46">
        {/* Top-center oversized organic bean */}
        <ellipse cx="810" cy="145" rx="165" ry="225" transform="rotate(-34 810 145)" />
        {/* Mid-left oversized organic bean */}
        <ellipse cx="95" cy="240" rx="150" ry="215" transform="rotate(26 95 240)" />
        {/* Bottom-left soft silhouette */}
        <ellipse cx="195" cy="610" rx="195" ry="155" transform="rotate(-14 195 610)" />
        {/* Bottom-right soft silhouette */}
        <ellipse cx="1310" cy="540" rx="185" ry="215" transform="rotate(32 1310 540)" />
      </g>

      {/* Layer 3: Delicate Outlined Coffee Beans & Leaves Line-Art */}
      <g
        fill="none"
        stroke="#86a38a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.34"
      >
        {/* Coffee Bean 1 — Top Right */}
        <g transform="translate(1125 185) rotate(-24)">
          <ellipse cx="0" cy="0" rx="30" ry="44" />
          <path d="M0 -42 C-11 -16, 11 16, 0 42" />
        </g>

        {/* Coffee Bean 2 — Bottom Center-Left */}
        <g transform="translate(468 488) rotate(36)">
          <ellipse cx="0" cy="0" rx="34" ry="50" />
          <path d="M0 -48 C-13 -18, 13 18, 0 48" />
        </g>

        {/* Coffee Bean 3 — Bottom Right */}
        <g transform="translate(935 585) rotate(-42)">
          <ellipse cx="0" cy="0" rx="28" ry="42" />
          <path d="M0 -40 C-10 -15, 10 15, 0 40" />
        </g>

        {/* Coffee Leaf 1 — Mid Left */}
        <g transform="translate(310 295) rotate(22)">
          <path d="M0 -46 C26 -24, 28 20, 0 46 C-28 20, -26 -24, 0 -46 Z" />
          <path d="M0 -44 L0 48" />
          <path d="M0 -14 L14 -24 M0 4 L-15 -7 M0 20 L13 10" />
        </g>

        {/* Coffee Leaf 2 — Mid Right */}
        <g transform="translate(1335 315) rotate(-28)">
          <path d="M0 -38 C22 -18, 22 16, 0 38 C-22 16, -22 -18, 0 -38 Z" />
          <path d="M0 -36 L0 40" />
          <path d="M0 -10 L11 -18 M0 6 L-11 -2" />
        </g>

        {/* Small Coffee Bean — Upper Left */}
        <g transform="translate(165 92) rotate(48)">
          <ellipse cx="0" cy="0" rx="20" ry="30" />
          <path d="M0 -28 C-7 -10, 7 10, 0 28" />
        </g>
      </g>
    </svg>
  );
}
