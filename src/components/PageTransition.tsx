"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    // Entrance animation
    const tl = gsap.timeline();
    
    tl.to(overlay, {
      scaleY: 0,
      transformOrigin: "top",
      duration: 1,
      ease: "power3.inOut",
      delay: 0.2,
    });

    // Cleanup on unmount
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-primary z-[9999] pointer-events-none"
      style={{ transformOrigin: "top" }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-headline text-6xl md:text-8xl font-bold text-primary-foreground mb-4">
            KHAO <span className="text-secondary">SAN</span>
          </h2>
          <div className="w-32 h-1 bg-secondary mx-auto" />
        </div>
      </div>
    </div>
  );
}
