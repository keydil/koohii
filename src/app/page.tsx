import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { BeansCatalogSection } from "@/components/BeansCatalogSection";
import { VideosSection } from "@/components/VideosSection";
import { BarMenuShowcaseSection } from "@/components/BarMenuShowcaseSection";
import { BandungFlagshipSection } from "@/components/BandungFlagshipSection";
import {
  SocialMediaSection,
  WorldClimbingNewsSection,
} from "@/components/SocialAndNewsSections";
import {
  PartnersSection,
  PhotoGalleriesSection,
} from "@/components/GalleriesAndPartnersSections";
import { CateringBannerSection } from "@/components/CateringBannerSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BeansCatalogSection mode="homepage" />
      <VideosSection />
      <BarMenuShowcaseSection />
      <BandungFlagshipSection />
      <SocialMediaSection />
      <WorldClimbingNewsSection />
      <PhotoGalleriesSection />
      <PartnersSection />
      <CateringBannerSection />
    </>
  );
}
