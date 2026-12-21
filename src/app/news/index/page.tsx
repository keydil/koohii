import React from "react";
import { NewsArchiveView } from "@/components/NewsArchiveView";
import { NEWS_ARCHIVE } from "@/data/subpagesData";

export default function NewsIndexPage() {
  return <NewsArchiveView bannerTitle="KOOHII JOURNAL" items={NEWS_ARCHIVE} />;
}
