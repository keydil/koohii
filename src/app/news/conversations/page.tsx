import React from "react";
import { NewsArchiveView } from "@/components/NewsArchiveView";
import { NEWS_ARCHIVE } from "@/data/subpagesData";

export default function ConversationsPage() {
  const conversations = NEWS_ARCHIVE.filter((n) => n.category === "CONVERSATIONS");
  return (
    <NewsArchiveView
      bannerTitle="CONVERSATIONS"
      items={conversations.length >= 3 ? [...conversations, ...NEWS_ARCHIVE.slice(0, 3)] : NEWS_ARCHIVE}
    />
  );
}
