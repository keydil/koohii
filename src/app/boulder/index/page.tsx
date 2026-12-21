import React from "react";
import { DisciplineHubView } from "@/components/DisciplineHubView";
import { DISCIPLINE_HUBS } from "@/data/subpagesData";

export default function BoulderPage() {
  return <DisciplineHubView config={DISCIPLINE_HUBS.boulder} />;
}
