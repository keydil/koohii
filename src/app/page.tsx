import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { BeansCatalogSection } from "@/components/BeansCatalogSection";
import { VideosSection } from "@/components/VideosSection";
import { EventsShowcaseSection } from "@/components/EventsShowcaseSection";
import { BandungFlagshipSection } from "@/components/BandungFlagshipSection";
import {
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
      <BeansCatalogSection mode="homepage" />
      <VideosSection />
      <EventsShowcaseSection />
      <BandungFlagshipSection />
      <SocialMediaSection />
      <WorldClimbingNewsSection />
      <PhotoGalleriesSection />
      <PartnersSection />
    </>
  );
}
