"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/dist/Draggable";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, Draggable);

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}

interface RestaurantTimelineProps {
  events: TimelineEvent[];
  topOffset?: number;
  sectionContained?: boolean;
}

export default function RestaurantTimeline({ 
  events, 
  topOffset = 80,
  sectionContained = false 
}: RestaurantTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLElement[]>([]);
  const navLinksRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    if (!timelineRef.current || !trackRef.current || sectionContained) return;

    const track = trackRef.current;
    const sections = sectionsRef.current;
    const navLinks = navLinksRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const lastItemWidth = () => navLinks[navLinks.length - 1]?.offsetWidth || 0;
    const getUseableHeight = () => document.documentElement.offsetHeight - window.innerHeight;
    const getDraggableWidth = () => track.offsetWidth * 0.5 - lastItemWidth();

    let st: ScrollTrigger;
    let draggableInstance: any;

    const updatePosition = () => {
      const left = track.getBoundingClientRect().left * -1;
      const width = getDraggableWidth();
      const useableHeight = getUseableHeight();
      const y = gsap.utils.mapRange(0, width, 0, useableHeight, left);
      st?.scroll(y);
    };

    // Main timeline animation
    const tl = gsap.timeline().to(track, {
      x: () => getDraggableWidth() * -1,
      ease: "none",
    });

    st = ScrollTrigger.create({
      animation: tl,
      scrub: 0,
    });

    // Draggable functionality using official GSAP Draggable
    draggableInstance = Draggable.create(track, {
      type: "x",
      inertia: true,
      bounds: {
        minX: 0,
        maxX: getDraggableWidth() * -1,
      },
      edgeResistance: 1,
      onDragStart: () => st.disable(),
      onDragEnd: () => st.enable(),
      onDrag: updatePosition,
      onThrowUpdate: updatePosition,
    });

    // Section animations
    if (!prefersReducedMotion.matches) {
      sections.forEach((section, index) => {
        const heading = section.querySelector("h2");
        const image = section.querySelector(".timeline-image");

        if (heading && image) {
          gsap.set(heading, { opacity: 0, y: 50 });
          gsap.set(image, { opacity: 0, rotateY: 15 });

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
              rotateY: -5,
              duration: 6,
              ease: "elastic",
            })
            .to(heading, { opacity: 1, y: 0, duration: 2 }, 0.5);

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

    // Keyboard navigation
    const handleKeyUp = (e: KeyboardEvent) => {
      const target = e.target as HTMLAnchorElement;
      const id = target.getAttribute("href");
      if (!id || e.key !== "Tab") return;

      const section = document.querySelector(id);
      if (section) {
        const y = section.getBoundingClientRect().top + window.scrollY;
        st?.scroll(y);
      }
    };

    track.addEventListener("keyup", handleKeyUp as any);

    return () => {
      st?.kill();
      if (draggableInstance && draggableInstance[0]) {
        draggableInstance[0].kill();
      }
      track.removeEventListener("keyup", handleKeyUp as any);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [events, sectionContained]);

  return (
    <div ref={timelineRef} className="restaurant-timeline">
      {/* Navigation Timeline */}
      <nav className="timeline-nav">
        <div className="timeline-marker"></div>
        <div ref={trackRef} className="timeline-track">
          <ul className="timeline-list">
            {events.map((event, index) => (
              <li key={event.year}>
                <a
                  href={`#timeline-section-${index}`}
                  className="timeline-link"
                  ref={(el) => {
                    if (el) navLinksRef.current[index] = el;
                  }}
                >
                  <span>{event.year}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Timeline Sections */}
      <main className="timeline-main">
        {events.map((event, index) => (
          <section
            key={event.year}
            id={`timeline-section-${index}`}
            className="timeline-section"
            style={{ "--i": index } as any}
            ref={(el) => {
              if (el) sectionsRef.current[index] = el;
            }}
          >
            <div className="timeline-container">
              <h2 className="timeline-heading">
                <span>{event.year}</span>
                <span>{event.title}</span>
              </h2>
              <div className="timeline-image">
                <Image
                  src={event.image}
                  alt={event.title}
                  width={1200}
                  height={1200}
                  className="timeline-img"
                />
              </div>
              {event.description && (
                <p className="timeline-description">{event.description}</p>
              )}
            </div>
          </section>
        ))}
      </main>

      <style jsx>{`
        .restaurant-timeline {
          position: relative;
          width: 100%;
          overflow-x: hidden;
        }

        .timeline-nav {
          position: sticky;
          top: 80px;
          left: 0;
          width: 100%;
          background: hsl(var(--secondary) / 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: hsl(var(--secondary-foreground) / 0.6);
          z-index: 40;
          height: 6rem;
          overflow: hidden;
        }

        .timeline-nav::after {
          content: "";
          position: absolute;
          top: 1.7rem;
          left: 0;
          width: 100%;
          height: 0.25rem;
          background: currentColor;
          pointer-events: none;
          opacity: 0.3;
        }

        .timeline-marker {
          display: ${sectionContained ? 'none' : 'block'};
        }

        .timeline-track {
          position: relative;
          min-width: auto;
          padding: 1.5rem 2rem;
          height: 6rem;
          user-select: auto;
          cursor: default;
        }

        .timeline-list {
          list-style: none;
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }

        .timeline-link {
          position: relative;
          display: block;
          min-width: 8rem;
          padding: 2.25rem 1rem 0.5rem;
          text-align: center;
          color: inherit;
          text-decoration: none;
          z-index: 1;
          transition: color 150ms;
          font-family: var(--font-alt-headline);
          font-weight: 600;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
        }

        .timeline-link:hover,
        .timeline-link:focus {
          color: hsl(var(--primary));
          text-decoration: none;
          outline: none;
        }

        .timeline-link::after {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          width: 0.65rem;
          height: 0.65rem;
          background-color: currentColor;
          border-radius: 50%;
          transform: translate3d(-50%, 0, 0);
          transition: all 200ms ease;
        }

        .timeline-link:hover::after {
          transform: translate3d(-50%, 0, 0) scale(1.2);
        }

        .timeline-link span {
          display: block;
          transition: transform 200ms ease;
        }

        .timeline-link.is-active span {
          transform: scale(1.4);
          color: hsl(var(--primary));
          font-weight: 700;
        }

        .timeline-link.is-active::after {
          display: none;
        }

        .timeline-main {
          padding-top: 0;
        }

        .timeline-section {
          min-height: auto;
          padding: 4rem 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: transparent;
          position: relative;
          border-bottom: 1px solid hsl(var(--border) / 0.2);
        }

        .timeline-section:last-child {
          border-bottom: none;
        }

        .timeline-container {
          width: 100%;
          max-width: 1200px;
          padding: 0 2rem;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .timeline-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
            align-items: center;
          }
        }

        .timeline-heading {
          font-size: clamp(2rem, 5vw, 3.5rem);
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin: 0 0 1.5rem;
          font-family: var(--font-headline);
          color: hsl(var(--foreground));
          text-transform: uppercase;
        }

        @media (min-width: 768px) {
          .timeline-heading {
            margin: 0;
          }
        }

        .timeline-heading span {
          display: block;
        }

        .timeline-heading span:first-child {
          font-size: clamp(1rem, 2.5vw, 1.5rem);
          color: hsl(var(--foreground) / 0.6);
          font-family: var(--font-alt-headline);
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .timeline-heading span:nth-child(2) {
          color: hsl(var(--foreground));
        }

        .timeline-image {
          position: relative;
          box-shadow: 0 10px 40px -10px rgb(0 0 0 / 0.2);
          border-radius: 1rem;
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .timeline-image:hover {
          transform: translateY(-5px);
        }

        .timeline-img {
          width: 100%;
          height: auto;
          display: block;
        }

        .timeline-description {
          grid-column: 1 / -1;
          margin-top: 2rem;
          font-family: var(--font-body);
          font-size: 1rem;
          line-height: 1.7;
          color: hsl(var(--foreground) / 0.7);
        }

        @media (min-width: 768px) {
          .timeline-description {
            grid-column: 1 / -1;
            margin-top: 2rem;
          }
        }

        @media (max-width: 767px) {
          .timeline-nav {
            top: 70px;
          }

          .timeline-marker {
            top: calc(70px + 1.75rem);
          }

          .timeline-main {
            padding-top: calc(70px + 6rem);
          }

          .timeline-image {
            margin-top: 2rem;
          }

          .timeline-description {
            margin-top: 1.5rem;
          }

          .timeline-link {
            min-width: 6rem;
            font-size: 0.875rem;
          }
        }
      `}</style>
    </div>
  );
}
