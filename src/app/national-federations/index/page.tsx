import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function PartnerCafesPage() {
  return (
    <AboutUsView
      bannerTitle="PARTNER CAFES & STOCKISTS"
      leadHeading="Serving Koohii Beans & Matcha Across Asia"
      leadBody="Beyond our own flagship bars in Tokyo and Jakarta, Koohii wholesale supplies curated specialty cafés, boutique hotels, and bakeries with freshly roasted coffee and ceremonial-grade Japanese tea."
      bullets={[
        "Tokyo & Kyoto — 14 partner espresso & tea bars",
        "Jakarta & Bandung — 11 specialty coffee houses",
        "Seoul & Melbourne — 8 guest roaster stockists",
      ]}
      documents={[
        { label: "Wholesale Partner Catalogue 2026", meta: "PDF · 2.8 MB" },
      ]}
    />
  );
}
