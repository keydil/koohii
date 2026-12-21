import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function AnnualCuppingPage() {
  return (
    <AboutUsView
      bannerTitle="ANNUAL CUPPING & TEA FORUM"
      leadHeading="Celebrating Harvest Craft Every Autumn"
      leadBody="Once a year, Koohii invites partner farmers, guest baristas, and tea masters to our flagship roastery for three days of blind cuppings, matcha whisking showcases, and seasonal menu launches."
      bullets={[
        "Public blind cupping of 24 fresh direct-trade micro-lots.",
        "First-harvest Uji tencha stone-milling demonstration.",
        "Signature Coffee × Tea Cocktail & Mocktail Finals.",
      ]}
      documents={[
        { label: "2026 Annual Cupping Schedule & Lot List", meta: "PDF · 2.0 MB" },
      ]}
    />
  );
}
