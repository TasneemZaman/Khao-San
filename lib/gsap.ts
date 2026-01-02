"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Custom hook for GSAP animations with cleanup
 * @param callback - Function containing GSAP animation code
 * @param dependencies - Dependencies array for useEffect
 */
export const useGSAP = (callback: () => void | (() => void), dependencies: any[] = []) => {
  useEffect(() => {
    const cleanup = callback();
    return () => {
      if (typeof cleanup === "function") {
        cleanup();
      }
    };
  }, dependencies);
};

/**
 * Hook for scroll-triggered animations
 * @returns ref to attach to the element
 */
export const useScrollAnimation = <T extends HTMLElement>(
  animationProps: gsap.TweenVars,
  scrollTriggerProps?: ScrollTrigger.Vars
) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        ...animationProps,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
          ...scrollTriggerProps,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return ref;
};

/**
 * Hook for fade in animation on mount
 * @returns ref to attach to the element
 */
export const useFadeIn = <T extends HTMLElement>(duration: number = 1, delay: number = 0) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        y: 30,
        duration,
        delay,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, [duration, delay]);

  return ref;
};

/**
 * Hook for stagger animation
 * @returns ref to attach to the parent element
 */
export const useStaggerAnimation = <T extends HTMLElement>(
  childSelector: string,
  animationProps: gsap.TweenVars,
  stagger: number = 0.1
) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll(childSelector), {
        ...animationProps,
        stagger,
      });
    });

    return () => ctx.revert();
  }, [childSelector, stagger]);

  return ref;
};

export { gsap, ScrollTrigger };
