import React from "react";
import { DisciplineHubView } from "@/components/DisciplineHubView";
import { DISCIPLINE_HUBS } from "@/data/subpagesData";

export default function SpeedPage() {
  return <DisciplineHubView config={DISCIPLINE_HUBS.speed} />;
}
