import React from "react";
import { EditorialHubView } from "@/components/EditorialHubView";
import { EDITORIAL_PAGES } from "@/data/subpagesData";

export default function SportEquipmentPage() {
  return <EditorialHubView config={EDITORIAL_PAGES["sport-equipment"]} />;
}
