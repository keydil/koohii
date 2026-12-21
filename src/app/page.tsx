import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { SignatureMenuSection } from "@/components/SignatureMenuSection";
import { VideosSection } from "@/components/VideosSection";
import { ShopCarouselSection } from "@/components/ShopCarouselSection";
import { OutletsShowcaseSection } from "@/components/OutletsShowcaseSection";
import { CateringBannerSection } from "@/components/CateringBannerSection";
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
      <SignatureMenuSection />
      <VideosSection />
      <ShopCarouselSection />
      <OutletsShowcaseSection />
      <CateringBannerSection />
      <SocialMediaSection />
      <WorldClimbingNewsSection />
      <PhotoGalleriesSection />
      <PartnersSection />
    </>
  );
}
