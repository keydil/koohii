import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function TeamPage() {
  return (
    <AboutUsView
      bannerTitle="KOOHII BARISTA & ROASTERY TEAM"
      leadHeading="The Craftspeople Behind Every Pour"
      leadBody="From green-coffee buyers and roast technicians to head baristas and tea sommeliers, our team shares a passion for warm hospitality and unhurried craft."
      bullets={[
        "Roastery & Quality Lab — small-batch roasting, green sourcing, and profiling.",
        "Espresso & Slow Bar — daily service, signature drinks, and guest education.",
        "Tea House Curators — matcha stone-milling, kyusu steeping, and seasonal blends.",
      ]}
      documents={[
        { label: "Careers & Barista Training Programme", meta: "PDF · 940 KB" },
      ]}
    />
  );
}
