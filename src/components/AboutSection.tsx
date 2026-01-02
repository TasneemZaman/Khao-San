"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal line draw animation
      gsap.from(lineRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Left column reveal with clip-path
      gsap.from(leftColRef.current, {
        clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
        opacity: 0,
        duration: 1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: leftColRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate individual words in left column
      const leftWords = leftColRef.current?.querySelectorAll(".word");
      if (leftWords) {
        gsap.from(leftWords, {
          opacity: 0,
          y: 15,
          stagger: 0.025,
          duration: 0.7,
          ease: "power1.out",
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // Right column slide in from right
      gsap.from(rightColRef.current, {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: rightColRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Character-by-character reveal for right column
      const rightChars = rightColRef.current?.querySelectorAll(".char");
      if (rightChars) {
        gsap.from(rightChars, {
          opacity: 0,
          stagger: 0.01,
          duration: 0.05,
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Helper to wrap words
  const wrapWords = (text: string) => {
    return text.split(" ").map((word, i) => (
      <span key={i} className="word inline-block mr-[0.3em]">
        {word}
      </span>
    ));
  };

  // Helper to wrap characters
  const wrapChars = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-background">
      {/* Horizontal Line */}
      <div className="container mx-auto px-6 md:px-12">
        <div ref={lineRef} className="h-px bg-border mb-16" />
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Left Column */}
          <div ref={leftColRef}>
            <p className="font-body text-xl md:text-2xl leading-relaxed text-foreground">
              {wrapWords("With a")}{" "}
              <em className="font-cursive not-italic word inline-block mr-[0.3em]">
                humble start
              </em>{" "}
              {wrapWords("as a cozy eatery, our")}{" "}
              <em className="font-cursive not-italic word inline-block mr-[0.3em]">
                Thai
              </em>{" "}
              {wrapWords(
                "restaurant's journey began with a passion for authentic flavors."
              )}
            </p>
          </div>

          {/* Right Column */}
          <div ref={rightColRef}>
            <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
              {wrapChars(
                "Nestled in the heart of Dhaka, Khao San brings authentic Thai cuisine to Bangladesh. Our chefs, trained in Bangkok, craft each dish with traditional techniques and the freshest ingredients."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
