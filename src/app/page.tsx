import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { VideosSection } from "@/components/VideosSection";
import { SeasonCalendarSection } from "@/components/SeasonCalendarSection";
import { TopAthletesSection } from "@/components/TopAthletesSection";
import {
  ConversationsSection,
  SocialMediaSection,
  WorldClimbingNewsSection,
} from "@/components/SocialAndNewsSections";
import {
  PartnersSection,
  PhotoGalleriesSection,
} from "@/components/GalleriesAndPartnersSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VideosSection />
      <SeasonCalendarSection />
      <TopAthletesSection />
      <SocialMediaSection />
      <ConversationsSection />
      <WorldClimbingNewsSection />
      <PhotoGalleriesSection />
      <PartnersSection />
    </>
  );
}
