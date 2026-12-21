import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function AboutKoohiiPage() {
  return (
    <AboutUsView
      bannerTitle="ABOUT KOOHII COFFEE & TEA"
      leadHeading="Where Japanese Tea Craft Meets Modern Specialty Coffee"
      leadBody="KOOHII (コーヒー) was founded on a simple belief: the quiet discipline of a Kyoto tea house and the bright creative energy of a modern specialty espresso bar belong together. From single-cultivar Uji matcha to light-roasted Indonesian and Ethiopian micro-lots, every cup celebrates honest ingredients and thoughtful craft."
      bullets={[
        "Small-batch coffee roasted weekly for luminous sweetness and clean acidity.",
        "First-harvest Uji ceremonial matcha, Shizuoka sencha, and charcoal-roasted hojicha.",
        "Direct-trade farm partnerships across Japan, Aceh Gayo, Kintamani, and East Africa.",
        "Signature #ff6002 Mashiko stoneware crafted exclusively for Koohii bars.",
      ]}
      documents={[
        { label: "Koohii 2026 Seasonal Menu & Tasting Notes", meta: "PDF · 2.4 MB" },
        { label: "Home Brewing Guide: Espresso, V60 & Matcha", meta: "PDF · 3.1 MB" },
        { label: "Direct-Trade Harvest & Farm Transparency Report", meta: "PDF · 1.8 MB" },
      ]}
    />
  );
}
