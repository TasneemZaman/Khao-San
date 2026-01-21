"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function VideoBannerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [useVideo, setUseVideo] = useState(true);

  useEffect(() => {
    // Check if video exists
    if (videoRef.current) {
      const video = videoRef.current;
      
      video.addEventListener('error', () => {
        setUseVideo(false);
      });

      // Loop only the first 14 seconds
      const handleTimeUpdate = () => {
        if (video.currentTime >= 14) {
          video.currentTime = 0;
        }
      };

      video.addEventListener('timeupdate', handleTimeUpdate);

      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
      };
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial fade-in animation
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" }
      });

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
      })
      .from(subtitleRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
      }, "-=0.6")
      .from(ctaRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
      }, "-=0.5");

      // Parallax effect on scroll
      if (sectionRef.current && titleRef.current && subtitleRef.current) {
        gsap.to(titleRef.current, {
          y: 150,
          opacity: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });

        gsap.to(subtitleRef.current, {
          y: 100,
          opacity: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        gsap.to(ctaRef.current, {
          y: 80,
          opacity: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        // Video/Image zoom effect on scroll
        const bgElement = useVideo ? videoRef.current : document.querySelector('.banner-bg-image');
        if (bgElement) {
          gsap.to(bgElement, {
            scale: 1.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 2,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [useVideo]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Video or Image */}
      <div className="absolute inset-0 w-full h-full bg-navy">
        {useVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
          >
            <source src="/Khao%20San%20Video.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="banner-bg-image absolute inset-0 w-full h-full">
            <Image
              src="/placeholder.svg"
              alt="Khao San Background"
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
        
        {/* Video overlay gradient */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"
        />
      </div>

      {/* Content Overlay with Parallax */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-5xl mx-auto">
          {/* Main Title */}
          <h1
            ref={titleRef}
            className="font-headline text-6xl md:text-8xl lg:text-9xl text-white mb-6 drop-shadow-2xl"
          >
            Khao San
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="font-body text-xl md:text-3xl lg:text-4xl text-cream mb-8 drop-shadow-lg font-light tracking-wide"
          >
            Authentic Thai Cuisine in the Heart of Dhaka
          </p>

          {/* Call to Action */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-secondary hover:bg-secondary/90 text-white font-body font-medium text-lg rounded-md transition-all duration-300 hover:scale-105 shadow-lg">
              Explore Menu
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white font-body font-medium text-lg rounded-md transition-all duration-300 hover:scale-105 shadow-lg">
              Reserve a Table
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
