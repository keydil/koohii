import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function SensoryPanelPage() {
  return (
    <AboutUsView
      bannerTitle="KOOHII SENSORY PANEL"
      leadHeading="Q-Graders & Japanese Tea Advisors"
      leadBody="Our internal sensory panel evaluates every single green coffee sample and tea leaf harvest blind before approval—ensuring every bag and tin reflects peak sweetness, clarity, and origin character."
      bullets={[
        "Weekly production quality-control cuppings across all espresso & filter roasts.",
        "Bi-weekly matcha colour, aroma, and umami grading checks.",
        "Water mineral & grinder burr calibration audits across all Koohii bars.",
      ]}
      documents={[
        { label: "Sensory Grading Protocol & Flavour Wheel", meta: "PDF · 1.7 MB" },
      ]}
    />
  );
}
