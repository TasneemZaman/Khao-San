"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/dist/Draggable";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, Draggable);

interface BranchEvent {
  year: string;
  title: string;
  description: string;
  image: string;
  location: string;
}

interface BranchesTimelineProps {
  branches: BranchEvent[];
}

export default function BranchesTimeline({ branches }: BranchesTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLElement[]>([]);
  const navLinksRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    if (!timelineRef.current || !trackRef.current) return;

    const track = trackRef.current;
    const sections = sectionsRef.current;
    const navLinks = navLinksRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Section animations
    if (!prefersReducedMotion.matches) {
      sections.forEach((section, index) => {
        const heading = section.querySelector("h2");
        const image = section.querySelector(".branch-image");
        const description = section.querySelector(".branch-description");

        if (heading && image) {
          gsap.set(heading, { opacity: 0, y: 50 });
          gsap.set(image, { opacity: 0, scale: 0.9 });
          if (description) {
            gsap.set(description, { opacity: 0, y: 30 });
          }

          const sectionTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top center",
              end: `+=${window.innerHeight}`,
              toggleActions: "play reverse play reverse",
            },
          });

          sectionTl
            .to(image, {
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: "power2.out",
            })
            .to(heading, { opacity: 1, y: 0, duration: 0.8 }, 0.3);

          if (description) {
            sectionTl.to(description, { opacity: 1, y: 0, duration: 0.8 }, 0.5);
          }

          // Active nav link
          gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 20px",
              end: "bottom top",
              toggleActions: "play none play reverse",
              onToggle: ({ isActive }) => {
                const sectionLink = navLinks[index];
                if (sectionLink) {
                  if (isActive) {
                    sectionLink.classList.add("is-active");
                  } else {
                    sectionLink.classList.remove("is-active");
                  }
                }
              },
            },
          });
        }
      });
    }

    // Smooth scroll to section on click
    const handleClick = (e: Event) => {
      e.preventDefault();
      const target = e.currentTarget as HTMLAnchorElement;
      const id = target.getAttribute("href");
      if (!id) return;

      const section = document.querySelector(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    navLinks.forEach((link) => {
      link.addEventListener("click", handleClick);
    });

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("click", handleClick);
      });
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [branches]);

  return (
    <div ref={timelineRef} className="branches-timeline">
      {/* Navigation Timeline */}
      <nav className="branches-nav">
        <div className="branches-marker"></div>
        <div className="branches-track-wrapper">
          <div ref={trackRef} className="branches-track">
            <ul className="branches-list">
              {branches.map((branch, index) => (
                <li key={branch.year}>
                  <a
                    href={`#branch-section-${index}`}
                    className="branches-link"
                    ref={(el) => {
                      if (el) navLinksRef.current[index] = el;
                    }}
                  >
                    <span className="text-sm md:text-base font-bold">{branch.year}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Timeline Sections with Alternating Grid Layout */}
      <main className="branches-main">
        {branches.map((branch, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <section
              key={branch.year}
              id={`branch-section-${index}`}
              className="branch-section"
              style={{ 
                "--i": index,
                "--hue": index * 30,
              } as any}
              ref={(el) => {
                if (el) sectionsRef.current[index] = el;
              }}
            >
              <div className="branch-container">
                <div className={`branch-grid ${isEven ? 'branch-grid-normal' : 'branch-grid-reverse'}`}>
                  {/* Image Section */}
                  <div className="branch-image-wrapper">
                    <div className="branch-image">
                      <Image
                        src={branch.image}
                        alt={`${branch.title} - ${branch.year}`}
                        width={600}
                        height={600}
                        className="rounded-lg object-cover w-full h-full"
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="branch-content">
                    <h2 className="branch-heading">
                      <span className="branch-year">{branch.year}</span>
                      <span className="branch-title">{branch.title}</span>
                    </h2>
                    <div className="branch-description">
                      <p className="branch-location">📍 {branch.location}</p>
                      <p className="branch-text">{branch.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <style jsx global>{`
        .branches-timeline {
          position: relative;
          min-height: 100vh;
        }

        /* Navigation */
        .branches-nav {
          position: sticky;
          top: 80px;
          left: 0;
          width: 100%;
          background: rgba(30, 41, 59, 0.95);
          backdrop-filter: blur(10px);
          color: rgb(255, 255, 255);
          z-index: 40;
          height: 5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .branches-nav::after {
          content: '';
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          left: 0;
          width: 100%;
          height: 0.2rem;
          background: rgba(255, 255, 255, 0.2);
          pointer-events: none;
        }

        .branches-marker {
          position: fixed;
          top: calc(80px + 2.5rem);
          left: 4rem;
          width: 0.875rem;
          height: 0.875rem;
          transform: translate3d(-50%, -50%, 0);
          background: rgb(255, 165, 0);
          border-radius: 100%;
          z-index: 100;
        }

        .branches-marker::before {
          content: '';
          position: absolute;
          top: calc(50% - 0.15rem);
          right: 100%;
          width: 4rem;
          height: 0.3rem;
          background-color: rgb(255, 165, 0);
        }

        .branches-track-wrapper {
          position: relative;
          width: 100%;
          height: 5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
        }

        .branches-track {
          position: relative;
          width: auto;
          user-select: none;
          display: inline-block;
        }

        .branches-list {
          display: flex;
          gap: 0;
          list-style: none;
          margin: 0;
          padding: 0;
          align-items: center;
          justify-content: center;
          height: 5rem;
        }

        .branches-link {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4rem;
          height: 5rem;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: all 0.3s ease;
          font-family: 'Aeroport', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 700;
          font-size: 1rem;
        }
        
        @media (min-width: 768px) {
          .branches-link {
            padding: 0 6rem;
            font-size: 1.125rem;
          }
        }

        .branches-link:hover,
        .branches-link:focus {
          color: rgb(255, 165, 0);
          transform: scale(1.05);
        }

        .branches-link.is-active {
          color: rgb(255, 165, 0);
          font-weight: bold;
        }

        /* Main Content */
        .branches-main {
          padding-top: 0;
        }

        .branch-section {
          min-height: 100vh;
          padding: 6rem 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(
            135deg,
            hsl(calc(var(--hue) + 20), 20%, 95%),
            hsl(calc(var(--hue) + 40), 25%, 98%)
          );
        }

        .branch-container {
          width: 100%;
          max-width: 80rem;
          padding: 0 max(5vw, 1rem);
        }

        .branch-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: center;
        }

        @media (min-width: 768px) {
          .branch-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 4rem;
          }

          .branch-grid-reverse {
            direction: rtl;
          }

          .branch-grid-reverse > * {
            direction: ltr;
          }
        }

        .branch-image-wrapper {
          position: relative;
          transform-style: preserve-3d;
          perspective: 1000px;
        }

        .branch-image {
          position: relative;
          aspect-ratio: 1;
          overflow: hidden;
          border-radius: 0.5rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
                      0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .branch-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .branch-heading {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .branch-year {
          font-family: 'Good Brush', cursive;
          font-size: 1.5rem;
          font-weight: normal;
          color: rgb(255, 165, 0);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        @media (min-width: 768px) {
          .branch-year {
            font-size: 2rem;
          }
        }

        .branch-title {
          font-family: 'Good Brush', cursive;
          font-size: 2rem;
          font-weight: normal;
          color: rgb(30, 41, 59);
          line-height: 1.2;
        }

        @media (min-width: 768px) {
          .branch-title {
            font-size: 3rem;
          }
        }

        .branch-description {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .branch-location {
          font-size: 1rem;
          font-weight: 600;
          color: rgb(100, 116, 139);
          margin: 0;
          font-family: 'Aeroport', sans-serif;
        }

        .branch-text {
          font-size: 1rem;
          line-height: 1.75;
          color: rgb(71, 85, 105);
          margin: 0;
          font-family: 'Aeroport', sans-serif;
        }

        @media (min-width: 768px) {
          .branch-location {
            font-size: 1.125rem;
          }
          
          .branch-text {
            font-size: 1.125rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .branches-timeline * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
