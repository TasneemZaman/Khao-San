"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./preloader.css";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logo1Ref = useRef<HTMLImageElement>(null);
  const logo2Ref = useRef<HTMLImageElement>(null);
  const logo3Ref = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const taglineText = "The Thai Way";
    let charIndex = 0;

    // Create GSAP timeline for logo animations
    const tl = gsap.timeline({
      onComplete: () => {
        // Start typing effect after all logo animations
        const typingInterval = setInterval(() => {
          if (charIndex < taglineText.length) {
            setTypedText(taglineText.substring(0, charIndex + 1));
            charIndex++;
          } else {
            clearInterval(typingInterval);
            
            // Animate underline after typing completes
            gsap.to(".tagline-underline", {
              scaleX: 1,
              duration: 0.8,
              ease: "power2.out",
              onComplete: () => {
                // Wait 1 second then fade out
                setTimeout(() => {
                  gsap.to(containerRef.current, {
                    opacity: 0,
                    duration: 1,
                    ease: "power2.inOut",
                    onComplete: () => {
                      onComplete();
                    }
                  });
                }, 1000);
              }
            });
          }
        }, 80); // Typing speed: 80ms per character
      }
    });

    // Set initial states
    gsap.set([logo1Ref.current, logo2Ref.current, logo3Ref.current, taglineRef.current], {
      opacity: 0,
      scale: 0.8
    });

    // Set underline to start from left with 0 width
    gsap.set(".tagline-underline", {
      scaleX: 0,
      transformOrigin: "left center"
    });

    // Logo 1 (V1) - Blue logo appears and fades
    tl.to(logo1Ref.current, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "power2.out"
    })
    .to(logo1Ref.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      ease: "power2.in"
    }, "+=0.5");

    // Logo 2 (V2) - Teal logo appears and fades
    tl.to(logo2Ref.current, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "power2.out"
    })
    .to(logo2Ref.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      ease: "power2.in"
    }, "+=0.5");

    // Logo 3 (Main) - Orange logo appears, zooms in, and moves up
    tl.to(logo3Ref.current, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "power2.out"
    })
    .to(logo3Ref.current, {
      scale: 1.2,
      y: -30,
      duration: 0.8,
      ease: "power2.inOut"
    }, "+=0.3")
    // Show tagline container (empty at first)
    .to(taglineRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.3");

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full bg-[#121212] z-[10000] flex flex-col justify-center items-center"
    >
      {/* Noise overlay */}
      <div className="preloader-noise" />
      
      {/* Logo container */}
      <div className="relative z-[101] flex flex-col items-center px-4">
        {/* Logo V1 - Blue */}
        <img
          ref={logo1Ref}
          src="/fonts/KS Logo V1.png"
          alt="Khao San Logo V1"
          className="absolute h-24 sm:h-36 md:h-48 lg:h-64 w-auto object-contain max-w-[80vw]"
        />
        
        {/* Logo V2 - Teal */}
        <img
          ref={logo2Ref}
          src="/fonts/KS Logo V2.png"
          alt="Khao San Logo V2"
          className="absolute h-24 sm:h-36 md:h-48 lg:h-64 w-auto object-contain max-w-[80vw]"
        />
        
        {/* Main Logo - Orange */}
        <img
          ref={logo3Ref}
          src="/fonts/KS Logo Main.png"
          alt="Khao San Logo"
          className="h-24 sm:h-36 md:h-48 lg:h-64 w-auto object-contain max-w-[80vw]"
        />
        
        {/* Tagline with typing effect */}
        <div
          ref={taglineRef}
          className="mt-6 sm:mt-8 md:mt-12 opacity-0 w-full max-w-[90vw] sm:max-w-none"
        >
          <div className="tagline-text">
            {typedText}
            <span className="typing-cursor">|</span>
          </div>
          <div className="tagline-underline"></div>
        </div>
      </div>
    </div>
  );
}
