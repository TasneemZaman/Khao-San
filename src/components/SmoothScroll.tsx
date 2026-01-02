"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Add custom cursor effect
      const cursor = document.createElement("div");
      cursor.className = "custom-cursor";
      cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid rgb(234, 88, 12);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
      `;
      document.body.appendChild(cursor);

      const cursorDot = document.createElement("div");
      cursorDot.className = "cursor-dot";
      cursorDot.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background-color: rgb(234, 88, 12);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
      `;
      document.body.appendChild(cursorDot);

      const onMouseMove = (e: MouseEvent) => {
        gsap.to(cursor, {
          x: e.clientX - 10,
          y: e.clientY - 10,
          duration: 0.3,
          ease: "power2.out",
        });

        gsap.to(cursorDot, {
          x: e.clientX - 2,
          y: e.clientY - 2,
          duration: 0.1,
        });
      };

      const onMouseEnter = () => {
        gsap.to([cursor, cursorDot], {
          scale: 1.5,
          duration: 0.3,
        });
      };

      const onMouseLeave = () => {
        gsap.to([cursor, cursorDot], {
          scale: 1,
          duration: 0.3,
        });
      };

      window.addEventListener("mousemove", onMouseMove);

      // Add hover effects to interactive elements
      const interactiveElements = document.querySelectorAll(
        "a, button, [role='button']"
      );
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnter);
        el.addEventListener("mouseleave", onMouseLeave);
      });

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        interactiveElements.forEach((el) => {
          el.removeEventListener("mouseenter", onMouseEnter);
          el.removeEventListener("mouseleave", onMouseLeave);
        });
        cursor.remove();
        cursorDot.remove();
      };
    }, scrollRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={scrollRef} className="smooth-scroll-wrapper">
      {children}
    </div>
  );
}
