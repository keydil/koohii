import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function FoundersPage() {
  return (
    <AboutUsView
      bannerTitle="FOUNDERS & CURATORS"
      leadHeading="Built by Roasters, Tea Sommeliers & Ceramic Lovers"
      leadBody="Koohii began when a Tokyo hand-drip roaster and a Kyoto tea curator started hosting shared weekend tasting tables—bringing coffee purists and green tea devotees into one joyful conversation."
      bullets={[
        "Haruto Takahashi — Co-Founder & Head Coffee Roaster",
        "Ren Morimoto — Co-Founder & Master Tea Sommelier",
        "Nadia Prameswari — Director of Nusantara Origins & Espresso Lab",
      ]}
      documents={[
        { label: "Koohii Story & Founders Interview", meta: "PDF · 1.2 MB" },
      ]}
    />
  );
}
