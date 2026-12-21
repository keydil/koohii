import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function AboutBrandPage() {
  return (
    <AboutUsView
      bannerTitle="ABOUT KOOHII COFFEE & TEA"
      leadHeading="Crafted Daily — Japanese Tea Calm Meets Vibrant Specialty Coffee"
      leadBody="KOOHII (コーヒー) brings together small-batch light-roasted specialty coffee and stone-milled Uji ceremonial tea under one modern roof. Whether you stop by for a quick morning Persimmon Latte, an unhurried V60 hand-drip, or a calm bowl of Usucha matcha, every cup is weighed, calibrated, and poured with heart."
      bullets={[
        "Freshly roasted weekly in small 15kg batches using direct-trade Indonesian & East African micro-lots.",
        "First-harvest Uji ceremonial matcha, Shizuoka sencha, and charcoal-roasted hojicha.",
        "Signature #ff6002 stoneware vessels & calm deep tea-leaf spaces designed for everyday ritual.",
        "Available across dine-in bars, WhatsApp pickup, GoFood, GrabFood, and mobile event coffee carts.",
      ]}
      documents={[
        { label: "Koohii 2026 Full Drink & Pastry Menu", meta: "PDF · 2.4 MB" },
        { label: "Coffee Cart & Event Catering Lookbook", meta: "PDF · 3.1 MB" },
        { label: "Direct-Trade Farm & Tea Estate Report", meta: "PDF · 1.8 MB" },
      ]}
    />
  );
}
