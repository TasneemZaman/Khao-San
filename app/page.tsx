"use client";

import { useState } from "react";
import { VideoBannerSection } from "@/src/components/VideoBannerSection";
import { AboutSection } from "@/src/components/AboutSection";
import { MenuSection } from "@/src/components/MenuSection";
import { GiftCardSection } from "@/src/components/GiftCardSection";
import { SocialFeedSection } from "@/src/components/SocialFeedSection";
import { LocationSection } from "@/src/components/LocationSection";
// import { SmoothScroll } from "@/src/components/SmoothScroll";
// import { Preloader } from "@/src/components/Preloader";

export default function Home() {
  return (
    <main>
      <VideoBannerSection />
      <AboutSection />
      <MenuSection />
      <GiftCardSection />
      <SocialFeedSection />
      <LocationSection />
    </main>
  );
}
