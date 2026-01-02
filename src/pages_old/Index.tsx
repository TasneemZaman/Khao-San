import { Navbar } from "@/src/components/Navbar";
import { HeroSection } from "@/src/components/HeroSection";
import { StorySection } from "@/src/components/StorySection";
import { AboutSection } from "@/src/components/AboutSection";
import { MenuSection } from "@/src/components/MenuSection";
import { GiftCardSection } from "@/src/components/GiftCardSection";
import { SocialFeedSection } from "@/src/components/SocialFeedSection";
import { LocationSection } from "@/src/components/LocationSection";
import { Footer } from "@/src/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <StorySection />
        <AboutSection />
        <MenuSection />
        <GiftCardSection />
        <SocialFeedSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
