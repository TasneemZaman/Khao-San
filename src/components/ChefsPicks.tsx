"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import type { StaticImageData } from "next/image";

interface ChefsPick {
  image: StaticImageData | string;
  label: string;
}

interface ChefsPicksProps {
  picks: ChefsPick[];
}

export default function ChefsPicks({ picks }: ChefsPicksProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselItemsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !carouselItemsRef.current || !titleRef.current) return;

    const CONFIG = {
      totalCards: picks.length,
      wheelRadius: 50, // Increased to 50 for maximum spacing
      animations: {
        transitionDuration: 1
      }
    };

    const carouselItemsEl = carouselItemsRef.current;
    const centerTitle = titleRef.current;

    function setupCirclePositions(animated = true) {
      const cards = gsap.utils.toArray<HTMLElement>(".carousel-item");
      const viewportSize = Math.min(window.innerWidth, window.innerHeight);
      const radius = viewportSize * (CONFIG.wheelRadius / 100);
      
      // Ensure cards fit within the container
      const cardHeight = 400; // max card height
      const containerHeight = containerRef.current?.clientHeight || 800;
      const maxRadius = (containerHeight - cardHeight) / 2.5; // Add buffer
      const finalRadius = Math.min(radius, maxRadius);
      
      const angleStep = (Math.PI * 2) / CONFIG.totalCards;

      const rotation = gsap.getProperty(carouselItemsEl, "rotation") || 0;
      const rotationRad = ((rotation as number) * Math.PI) / 180;

      const tl = gsap.timeline();

      cards.forEach((card, index) => {
        const angle = index * angleStep + rotationRad;
        const x = finalRadius * Math.cos(angle);
        const y = finalRadius * Math.sin(angle);

        if (animated) {
          tl.to(
            card,
            {
              x,
              y,
              rotation: -(rotation as number),
              scale: 0.85,
              duration: CONFIG.animations.transitionDuration,
              ease: "power2.inOut",
              opacity: 1
            },
            0
          );
        } else {
          gsap.set(card, {
            x,
            y,
            rotation: -(rotation as number),
            scale: 0.85,
            opacity: 1
          });
        }
      });

      return tl;
    }

    function initializeCarousel() {
      const cards = gsap.utils.toArray<HTMLElement>(".carousel-item");

      gsap.set(cards, { opacity: 0, scale: 0 });
      gsap.set(centerTitle, { opacity: 0 });

      const tl = gsap.timeline({
        onComplete() {
          gsap.to(centerTitle, { 
            opacity: 1, 
            duration: 0.6,
            onComplete: () => {
              // Wait 2 seconds then transition to grid
              setTimeout(() => {
                transitionToGrid();
              }, 2000);
            }
          });
        }
      });

      // Sequential card fade-in
      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            opacity: 1,
            scale: 0.85,
            duration: 0.4,
            ease: "power2.out"
          },
          i * 0.12
        );
      });

      tl.to({}, { duration: 0.3 });
      tl.add(setupCirclePositions(true));
    }

    function transitionToGrid() {
      const cards = gsap.utils.toArray<HTMLElement>(".carousel-item");
      
      // Fade out title
      gsap.to(centerTitle, { opacity: 0, duration: 0.5 });
      
      // Transition cards to grid layout
      const tl = gsap.timeline({
        onComplete: () => {
          setAnimationComplete(true);
        }
      });

      cards.forEach((card, index) => {
        tl.to(
          card,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut"
          },
          index * 0.1
        );
      });
    }

    const handleResize = () => {
      setupCirclePositions(false);
    };

    window.addEventListener("resize", handleResize);
    
    // Initialize after a short delay to ensure DOM is ready
    setTimeout(initializeCarousel, 100);

    return () => {
      window.removeEventListener("resize", handleResize);
      gsap.killTweensOf(".carousel-item");
    };
  }, [picks]);

  return (
    <section className="chefs-picks-section py-4 bg-white relative overflow-hidden">
      {!animationComplete ? (
        // Circular Animation View
        <div 
          ref={containerRef} 
          className="carousel-container relative w-full h-[800px] md:h-[900px] lg:h-[1000px] flex justify-center items-center"
          style={{ perspective: '2500px' }}
        >
          <div 
            ref={carouselItemsRef} 
            className="carousel-items absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ transformOrigin: 'center center' }}
          >
            {picks.map((pick, index) => (
              <div
                key={index}
                className="carousel-item absolute cursor-pointer"
                style={{
                  width: 'min(280px, 70vw)',
                  height: 'min(400px, 70vh)',
                  maxWidth: '280px',
                  maxHeight: '400px',
                  transform: 'translate(-50%, -50%)',
                  transformOrigin: 'center center',
                  zIndex: 100 + index
                }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={pick.image}
                    alt={pick.label}
                    fill
                    className="object-contain"
                    sizes="280px"
                    priority
                  />
                </div>
              </div>
            ))}
          </div>

          <h2
            ref={titleRef}
            className="center-title absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl md:text-4xl lg:text-5xl font-bold text-primary pointer-events-none z-50 text-center whitespace-nowrap px-4"
            style={{ 
              fontFamily: "'Good Brush', cursive",
              opacity: 0,
              textShadow: '3px 3px 12px rgba(0,0,0,0.4), 0 0 30px rgba(255,255,255,0.6)',
              letterSpacing: '0.1em',
              transition: 'opacity 0.6s ease',
              WebkitTextStroke: '1px rgba(255,255,255,0.3)'
            }}
          >
            Chef&apos;s Picks
          </h2>
        </div>
      ) : (
        // Grid Card View
        <div className="container mx-auto px-4 py-8">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-center mb-8"
            style={{ fontFamily: "'Good Brush', cursive" }}
          >
            Chef&apos;s Picks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {picks.map((pick, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-border"
                style={{
                  opacity: 0,
                  animation: `fadeInUp 0.6s ease forwards ${index * 0.1}s`
                }}
              >
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={pick.image}
                    alt={pick.label}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="font-headline text-xl md:text-2xl font-bold text-white drop-shadow-lg uppercase tracking-wide">
                    {pick.label}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-secondary/30 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-secondary/30 pointer-events-none" />
      
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
