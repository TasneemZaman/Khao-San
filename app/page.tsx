"use client";

import { useState } from "react";
import { VideoBannerSection } from "@/src/components/VideoBannerSection";
import { MenuSection } from "@/src/components/MenuSection";
import { GiftCardSection } from "@/src/components/GiftCardSection";
import { SocialFeedSection } from "@/src/components/SocialFeedSection";
import { LocationSection } from "@/src/components/LocationSection";
// import { SmoothScroll } from "@/src/components/SmoothScroll";
import { Preloader } from "@/src/components/Preloader";
import { PromoPopup } from "@/src/components/PromoPopup";
import ChefsPicks from "@/src/components/ChefsPicksPremium";
import { VisionSection } from "@/src/components/VisionSection";

// Import images for Chef's Picks
import padThai from "@/src/assets/pad-thai.jpg";
import greenCurry from "@/src/assets/green-curry.jpg";
import tomYum from "@/src/assets/tom-yum.jpg";
import mangoRice from "@/src/assets/mango-sticky-rice.jpg";

// Chef's Picks data
const chefsPicks = [
  { 
    image: padThai, 
    label: "Classic Pad Thai",
    description: "Stir-fried rice noodles with shrimp, tofu, bean sprouts, and our signature tamarind sauce",
    price: "৳ 650"
  },
  { 
    image: greenCurry, 
    label: "Green Curry",
    description: "Aromatic Thai green curry with tender chicken, bamboo shoots, and Thai basil",
    price: "৳ 580"
  },
  { 
    image: tomYum, 
    label: "Tom Yum Goong",
    description: "Spicy and sour soup with jumbo prawns, mushrooms, and lemongrass",
    price: "৳ 720"
  },
  { 
    image: mangoRice, 
    label: "Mango Sticky Rice",
    description: "Sweet coconut sticky rice served with fresh ripe mango and coconut cream",
    price: "৳ 450"
  },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  // Popup content configuration - customize this as needed
  const popupContent = {
    type: "combined" as const,
    image: "/placeholder-promo.jpg", // Replace with your actual image
    title: "Special Offer",
    subtitle: "Limited Time Only",
    description: "Get 20% off on your first order! Use code KHAOSAN20 at checkout.",
    buttonText: "Order Now",
    buttonLink: "/menu",
  };

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      
      {/* Promo Popup - shows 3 seconds after preloader completes */}
      {!isLoading && (
        <PromoPopup 
          delay={3000}
          showOncePerSession={true}
          content={popupContent}
        />
      )}
      
      <main style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.5s ease-in-out' }}>
        <VideoBannerSection />
        <VisionSection />
        <ChefsPicks picks={chefsPicks} />
        <MenuSection />
        <GiftCardSection />
        <SocialFeedSection />
        <LocationSection />
      </main>
    </>
  );
}
