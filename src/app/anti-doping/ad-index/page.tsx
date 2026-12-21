import React from "react";
import { EditorialHubView } from "@/components/EditorialHubView";
import { EDITORIAL_PAGES } from "@/data/subpagesData";

export default function AntiDopingPage() {
  return <EditorialHubView config={EDITORIAL_PAGES["anti-doping"]} />;
}
