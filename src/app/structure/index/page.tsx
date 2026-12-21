import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function PhilosophyPage() {
  return (
    <AboutUsView
      bannerTitle="KOOHII PHILOSOPHY"
      leadHeading="Slow Precision, Vibrant Everyday Ritual"
      leadBody="Inspired by the Japanese principle of Ichigo Ichie—treasuring each singular encounter—our brewing bars pair energetic persimmon-orange warmth with the grounded stillness of fresh green tea leaves."
      bullets={[
        "Water First: Remineralised soft water calibrated separately for filter coffee and delicate green tea.",
        "Zero Rushed Extractions: Every espresso, pour-over, and bowl of matcha is weighed to 0.1g.",
        "Seasonality Always: Menus shift four times a year with fresh coffee and spring/autumn tea harvests.",
      ]}
      documents={[
        { label: "Koohii Water & Extraction Standards", meta: "PDF · 1.4 MB" },
      ]}
    />
  );
}
