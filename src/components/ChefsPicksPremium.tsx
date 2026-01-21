"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { StaticImageData } from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ChefsPick {
  image: StaticImageData | string;
  label: string;
  description?: string;
  price?: string;
}

interface ChefsPicksProps {
  picks: ChefsPick[];
}

export default function ChefsPicks({ picks }: ChefsPicksProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-rotate carousel
  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % picks.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [picks.length, isHovered]);

  // GSAP scroll animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Animate section title
      gsap.from(".chefs-title", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate subtitle
      gsap.from(".chefs-subtitle", {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate the showcase container
      gsap.from(".showcase-container", {
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + picks.length) % picks.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % picks.length);
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a] overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="chefs-subtitle inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-px bg-secondary" />
            <span className="font-body text-secondary text-xs uppercase tracking-[0.3em]">
              Curated Selection
            </span>
            <span className="w-8 h-px bg-secondary" />
          </div>
          <h2 className="chefs-title font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Chef&apos;s <span className="text-secondary">Signature</span> Picks
          </h2>
          <p className="font-body text-white/60 max-w-md mx-auto">
            Handcrafted dishes that define our culinary excellence
          </p>
        </div>

        {/* Showcase Container */}
        <div 
          className="showcase-container relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main Display */}
          <div className="relative aspect-[16/10] md:aspect-[21/9] rounded-2xl overflow-hidden bg-black/50 backdrop-blur-sm border border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={picks[activeIndex].image}
                  alt={picks[activeIndex].label}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Gradient overlays for depth */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="max-w-lg"
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-secondary/90 backdrop-blur-sm px-3 py-1.5 rounded-full mb-4">
                    <Star className="w-3.5 h-3.5 text-white fill-white" />
                    <span className="font-body text-xs font-semibold text-white uppercase tracking-wider">
                      Chef&apos;s Choice
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                    {picks[activeIndex].label}
                  </h3>
                  
                  {/* Description */}
                  {picks[activeIndex].description && (
                    <p className="font-body text-white/80 text-sm md:text-base mb-4 line-clamp-2">
                      {picks[activeIndex].description}
                    </p>
                  )}
                  
                  {/* Price */}
                  {picks[activeIndex].price && (
                    <span className="font-headline text-2xl md:text-3xl font-bold text-secondary">
                      {picks[activeIndex].price}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="absolute right-6 md:right-10 bottom-6 md:bottom-10 flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
                  aria-label="Previous dish"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-12 h-12 rounded-full bg-secondary/90 backdrop-blur-md border border-secondary flex items-center justify-center text-white hover:bg-secondary transition-all duration-300 hover:scale-110"
                  aria-label="Next dish"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Slide Counter */}
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2">
            <span className="font-headline text-4xl font-bold text-white">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="w-px h-8 bg-white/30" />
            <span className="font-body text-sm text-white/50">
              {String(picks.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
