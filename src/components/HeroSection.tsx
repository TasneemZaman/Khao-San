"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import restaurantInterior from "@/src/assets/restaurant-interior.jpg";
import heroThaiFoodImage from "@/src/assets/hero-thai-food.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

const heroImages = [
  restaurantInterior,
  heroThaiFoodImage,
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const thaiTextRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [showThai, setShowThai] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [initialAnimationComplete, setInitialAnimationComplete] = useState(false);

  useEffect(() => {
    // Text swap animation - alternates between English and Thai
    // Wait for initial animation to complete before starting swap
    const startDelay = setTimeout(() => {
      const swapInterval = setInterval(() => {
        setShowThai((prev) => !prev);
      }, 4000); // Swap every 4 seconds

      return () => clearInterval(swapInterval);
    }, 2000); // Wait 2 seconds for initial animation

    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    // Image carousel with column wipe animation - changes every 5 seconds
    const imageInterval = setInterval(() => {
      if (!isAnimating) {
        animateImageTransition();
      }
    }, 5000);

    return () => clearInterval(imageInterval);
  }, [currentImageIndex, isAnimating]);

  const animateImageTransition = () => {
    setIsAnimating(true);
    const next = (currentImageIndex + 1) % heroImages.length;
    setNextImageIndex(next);

    // Animate columns from left to right
    const tl = gsap.timeline({
      onComplete: () => {
        setCurrentImageIndex(next);
        setIsAnimating(false);
      },
    });

    // Stagger the column reveal from left to right
    columnsRef.current.forEach((col, index) => {
      if (col) {
        tl.to(
          col,
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power2.inOut",
          },
          index * 0.08 // Stagger delay
        );
      }
    });

    // Reset columns after transition
    tl.to(columnsRef.current, {
      scaleX: 0,
      duration: 0,
    });
  };

  useEffect(() => {
    // Smooth crossfade animation with blur effect - only run after initial animation
    if (titleRef.current && initialAnimationComplete) {
      const tl = gsap.timeline();
      
      tl.to(titleRef.current, {
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.6,
        ease: "power2.inOut",
      })
      .set(titleRef.current, {
        filter: "blur(10px)",
      })
      .to(titleRef.current, {
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "power2.inOut",
      });
    }
  }, [showThai, initialAnimationComplete]);

  useEffect(() => {
    // Allow time for the component to mount
    const initTimeout = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Split text animation for title - slides from left
        const titleChars = titleRef.current?.querySelectorAll(".char");
        if (titleChars) {
          gsap.fromTo(titleChars, 
            {
              opacity: 0,
              x: -80,
            },
            {
              opacity: 1,
              x: 0,
              stagger: 0.04,
              duration: 1,
              delay: 0.3,
              ease: "power1.out",
            }
          );
        }

        // Thai text reveal - starts after title begins (0.3 + 0.4 = 0.7s)
        gsap.fromTo(thaiTextRef.current, 
          {
            opacity: 0,
            scale: 0,
            rotation: -180,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.2,
            delay: 0.7,
            ease: "back.out(1.2)",
          }
        );

        // Tagline - slides from left after title animation completes (0.3 + 1.0 = 1.3s)
        gsap.fromTo(taglineRef.current, 
          {
            opacity: 0,
            x: -60,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            delay: 1.3,
            ease: "power1.out",
          }
        );

        // Image - starts last, after tagline begins (1.3 + 0.4 = 1.7s)
        gsap.fromTo(imageRef.current, 
          {
            y: 150,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.8,
            delay: 1.7,
            ease: "power1.out",
            onComplete: () => {
              setInitialAnimationComplete(true);
            },
          }
        );

        // Refresh ScrollTrigger to ensure proper calculations
        ScrollTrigger.refresh();

        // Enhanced parallax scroll effect for image container
        if (imageRef.current) {
          gsap.to(imageRef.current, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.5,
              invalidateOnRefresh: true,
            },
          });
        }

        // Parallax effect for title (slower movement) - very subtle
        if (titleRef.current) {
          gsap.to(titleRef.current, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 2,
              invalidateOnRefresh: true,
            },
          });
        }

        // No parallax for tagline - keep it fully visible and static
        // Tagline stays in place without any scroll-based movement

        // Parallax effect for Thai text
        if (thaiTextRef.current) {
          gsap.to(thaiTextRef.current, {
            yPercent: -40,
            rotation: 8,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          });
        }

        // Parallax effect for background gradients
        const gradients = sectionRef.current?.querySelectorAll(".gradient-accent");
        if (gradients && gradients.length > 0) {
          gsap.to(gradients[0], {
            yPercent: -50,
            xPercent: 30,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });

          if (gradients[1]) {
            gsap.to(gradients[1], {
              yPercent: 40,
              xPercent: -20,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1.3,
                invalidateOnRefresh: true,
              },
            });
          }

          // Animated pulse effect
          gsap.to(gradients, {
            scale: 1.5,
            opacity: 0.3,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.5,
          });
        }
      }, sectionRef);

      return () => {
        ctx.revert();
        clearTimeout(initTimeout);
      };
    }, 100);

    return () => clearTimeout(initTimeout);
  }, []);

  // Split text into characters for animation
  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-20 sm:pt-24 pb-8 sm:pb-16 bg-background overflow-hidden min-h-[100dvh] flex items-center"
    >
      {/* Subtle gradient accent */}
      <div className="gradient-accent absolute top-0 right-0 w-1/2 h-48 sm:h-96 bg-gradient-to-bl from-secondary/10 to-transparent pointer-events-none will-change-transform" />
      <div className="gradient-accent absolute bottom-1/4 left-0 w-32 sm:w-64 h-32 sm:h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none will-change-transform" />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 w-full">
        {/* Large Title */}
        <div className="relative">
          <h1
            ref={titleRef}
            className="font-headline text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[5vw] font-bold text-foreground leading-[0.9] sm:leading-[0.85] tracking-tight will-change-transform transition-all duration-500"
          >
            {showThai ? (
              <span className="inline-block">{splitText("วิธีแบบไทยแท้")}</span>
            ) : (
              <>
                {splitText("THE THAI ")}<span className="text-secondary">{splitText("WAY")}</span>
              </>
            )}
          </h1>

          {/* Thai Script Accent - Hidden on very small screens */}
          <span
            ref={thaiTextRef}
            className="absolute right-0 top-0 sm:top-1/4 md:top-1/3 font-body text-secondary text-sm sm:text-lg md:text-xl tracking-widest will-change-transform hidden sm:block"
          >
            ข้าวสาร
          </span>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-body text-base sm:text-lg md:text-xl text-foreground mt-4 sm:mt-8 mb-6 sm:mb-10 max-w-xs sm:max-w-md will-change-transform"
        >
          Discover an exquisite{" "}
          <em className="font-cursive not-italic text-secondary">
            authentic Thai
          </em>{" "}
          culinary journey.
        </p>

        {/* Hero Image with orange border accent - Column Wipe Animation */}
        <div
          ref={imageRef}
          className="relative w-full overflow-hidden will-change-transform"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary opacity-20 blur-sm z-10" />
          
          {/* Image container */}
          <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
            {/* Current Image (background layer) */}
            <div className="absolute inset-0 z-0">
              <Image
                src={heroImages[currentImageIndex]}
                alt="Khao San restaurant"
                className="w-full h-full object-cover"
                priority
                fill
              />
            </div>

            {/* Column reveal overlay - shows next image through columns */}
            <div className="absolute inset-0 z-[1] flex">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className="relative flex-1 h-full overflow-hidden"
                >
                  <div 
                    ref={(el) => {
                      columnsRef.current[index] = el;
                    }}
                    className="absolute inset-0 origin-left"
                    style={{
                      transform: 'scaleX(0)',
                      left: `-${index * (100 / 12)}%`,
                      width: '1200%',
                    }}
                  >
                    <Image
                      src={heroImages[nextImageIndex]}
                      alt="Khao San Thai food"
                      className="w-full h-full object-cover"
                      fill
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating && currentImageIndex !== index) {
                    setNextImageIndex(index);
                    animateImageTransition();
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentImageIndex === index 
                    ? 'bg-secondary w-8' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
