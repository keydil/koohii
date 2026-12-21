import React from "react";
import { NewsArchiveView } from "@/components/NewsArchiveView";
import { NEWS_ARCHIVE } from "@/data/subpagesData";

export default function WorldClimbingNewsPage() {
  const journalStories = NEWS_ARCHIVE.filter((n) => n.category !== "CONVERSATIONS");
  return <NewsArchiveView bannerTitle="JAVANICA STORIES" items={journalStories} />;
}
