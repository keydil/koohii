import React from "react";
import { EditorialHubView } from "@/components/EditorialHubView";
import { EDITORIAL_PAGES } from "@/data/subpagesData";

export default function MultiSportPage() {
  return <EditorialHubView config={EDITORIAL_PAGES["multi-sport"]} />;
}
