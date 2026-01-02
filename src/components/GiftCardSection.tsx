"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Gift, Mail, Calendar, Heart, Sparkles } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import giftCard1 from "@/src/assets/gift-card-1.png";
import giftCard2 from "@/src/assets/gift-card-2.png";

const features = [
  { icon: Gift, text: "Perfect for any occasion" },
  { icon: Mail, text: "Instant email delivery" },
  { icon: Calendar, text: "Never expires" },
  { icon: Heart, text: "Personalized message option" },
];

// Particle configurations for festive effect
const particles = [
  { x: -180, y: -120, size: 8, delay: 0, duration: 3, color: "bg-secondary" },
  { x: 200, y: -80, size: 6, delay: 0.5, duration: 4, color: "bg-secondary/80" },
  { x: -220, y: 60, size: 10, delay: 1, duration: 3.5, color: "bg-secondary/60" },
  { x: 180, y: 100, size: 5, delay: 0.3, duration: 4.5, color: "bg-primary-foreground/40" },
  { x: -140, y: -180, size: 7, delay: 0.8, duration: 3, color: "bg-secondary/70" },
  { x: 250, y: -150, size: 9, delay: 0.2, duration: 4, color: "bg-secondary" },
  { x: -280, y: 20, size: 6, delay: 1.2, duration: 3.5, color: "bg-primary-foreground/30" },
  { x: 160, y: 180, size: 8, delay: 0.6, duration: 4, color: "bg-secondary/50" },
  { x: -100, y: 140, size: 5, delay: 0.9, duration: 3, color: "bg-secondary/80" },
  { x: 280, y: 40, size: 7, delay: 0.4, duration: 4.5, color: "bg-secondary/60" },
  { x: -60, y: -200, size: 4, delay: 1.1, duration: 3.5, color: "bg-primary-foreground/50" },
  { x: 100, y: -180, size: 6, delay: 0.7, duration: 4, color: "bg-secondary/70" },
];

// Sparkle/star configurations
const sparkles = [
  { x: -160, y: -100, delay: 0, duration: 2 },
  { x: 220, y: -60, delay: 0.5, duration: 2.5 },
  { x: -200, y: 80, delay: 1, duration: 2 },
  { x: 170, y: 120, delay: 0.3, duration: 2.5 },
  { x: -120, y: 160, delay: 0.8, duration: 2 },
  { x: 260, y: -120, delay: 0.6, duration: 2.5 },
];

export const GiftCardSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Full section background */}
      <div className="absolute inset-0 bg-white" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-secondary/10 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-secondary/5 rounded-full" />

      <div className="relative z-10 py-24 md:py-32">
        <div className="container mx-auto px-4">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN - Text Content */}
            <div className="order-1 lg:order-1 space-y-8">
              {/* Header */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full mb-6"
                >
                  <Sparkles className="w-4 h-4 text-secondary" />
                  <span className="text-secondary font-medium tracking-widest uppercase text-xs">
                    Share the Flavors
                  </span>
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-headline text-4xl md:text-5xl lg:text-6xl text-navy leading-tight mb-4"
                >
                  Gift The <span className="text-secondary">Thai Experience</span>
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="font-cursive text-navy/80 text-lg md:text-xl"
                >
                  The perfect present for food lovers and special occasions
                </motion.p>
              </div>

              {/* Features in elegant cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="grid grid-cols-2 gap-4"
              >
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-secondary/5 backdrop-blur-sm border border-secondary/10 rounded-xl p-4 hover:bg-secondary/10 transition-colors"
                  >
                    <feature.icon className="w-6 h-6 text-secondary mb-2" />
                    <span className="text-navy/90 text-sm">{feature.text}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <Button 
                  variant="gold" 
                  size="xl"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-orange"
                >
                  Purchase Gift Card
                </Button>
              </motion.div>
            </div>

            {/* RIGHT COLUMN - Gift Cards */}
            <div className="relative flex items-center justify-center min-h-[400px] lg:min-h-[600px] order-2 lg:order-2">
              {/* Floating Particles */}
              {isInView && particles.map((particle, index) => (
                <motion.div
                  key={`particle-${index}`}
                  className={`absolute ${particle.color} rounded-full pointer-events-none`}
                  style={{
                    width: particle.size,
                    height: particle.size,
                    left: "50%",
                    top: "50%",
                  }}
                  initial={{ 
                    x: particle.x, 
                    y: particle.y, 
                    opacity: 0,
                    scale: 0 
                  }}
                  animate={{ 
                    x: [particle.x, particle.x + 20, particle.x - 10, particle.x],
                    y: [particle.y, particle.y - 30, particle.y + 20, particle.y],
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}

              {/* Sparkle Stars */}
              {isInView && sparkles.map((sparkle, index) => (
                <motion.div
                  key={`sparkle-${index}`}
                  className="absolute pointer-events-none"
                  style={{
                    left: "50%",
                    top: "50%",
                  }}
                  initial={{ 
                    x: sparkle.x, 
                    y: sparkle.y, 
                    opacity: 0,
                    scale: 0,
                    rotate: 0
                  }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: sparkle.duration,
                    delay: sparkle.delay,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-secondary">
                    <path 
                      d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" 
                      fill="currentColor"
                    />
                  </svg>
                </motion.div>
              ))}

              {/* Confetti pieces */}
              {isInView && [...Array(8)].map((_, index) => (
                <motion.div
                  key={`confetti-${index}`}
                  className="absolute pointer-events-none"
                  style={{
                    left: "50%",
                    top: "50%",
                    width: 6,
                    height: 12,
                    background: index % 2 === 0 ? "hsl(25 95% 55%)" : "hsl(35 100% 97%)",
                    borderRadius: 2,
                  }}
                  initial={{ 
                    x: (index - 4) * 80, 
                    y: -250, 
                    opacity: 0,
                    rotate: 0
                  }}
                  animate={{ 
                    y: [-250, 250],
                    x: [(index - 4) * 80, (index - 4) * 80 + (index % 2 === 0 ? 30 : -30)],
                    opacity: [0, 1, 1, 0],
                    rotate: [0, 360, 720]
                  }}
                  transition={{
                    duration: 4 + index * 0.3,
                    delay: index * 0.2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              ))}

              {/* Back Card - Rotated */}
              <motion.div
                initial={{ opacity: 0, x: -100, rotate: -15 }}
                animate={isInView ? { opacity: 1, x: 0, rotate: -8 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute z-10 group cursor-pointer"
                style={{ transformOrigin: "center center" }}
              >
                <Image
                  src={giftCard1}
                  alt="Khao San Gift Card"
                  className="w-auto h-[400px] md:h-[500px] object-contain transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 drop-shadow-2xl rotate-90 rounded-[10px]"
                />
              </motion.div>

              {/* Front Card - Main */}
              <motion.div
                initial={{ opacity: 0, x: 100, rotate: 15 }}
                animate={isInView ? { opacity: 1, x: 0, rotate: 8 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative z-20 group cursor-pointer"
                style={{ transformOrigin: "center center" }}
              >
                <Image
                  src={giftCard2}
                  alt="Khao San Gift Card - BDT 3,000"
                  className="w-auto h-[400px] md:h-[500px] object-contain transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 drop-shadow-2xl rotate-90 rounded-[10px]"
                />
                
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full shadow-orange font-semibold text-sm"
                >
                  Most Popular
                </motion.div>
              </motion.div>

              {/* Decorative dots */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.6 }}
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-secondary/40"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
