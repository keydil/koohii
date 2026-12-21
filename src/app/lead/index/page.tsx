import React from "react";
import { DisciplineHubView } from "@/components/DisciplineHubView";
import { DISCIPLINE_HUBS } from "@/data/subpagesData";

export default function LeadPage() {
  return <DisciplineHubView config={DISCIPLINE_HUBS.lead} />;
}
