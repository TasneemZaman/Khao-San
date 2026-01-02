'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const StorySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !wrapperRef.current) return;

    const section = sectionRef.current;
    const wrapper = wrapperRef.current;

    // Wait a bit to ensure SmoothScroll is initialized
    const timer = setTimeout(() => {
      // Calculate scroll distance
      const scrollDistance = wrapper.scrollWidth - section.offsetWidth;

      // Create horizontal scroll animation
      const tl = gsap.fromTo(
        wrapper,
        { x: 0 },
        {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        }
      );

      return () => {
        tl.kill();
        ScrollTrigger.getAll().forEach(trigger => {
          if (trigger.vars.trigger === section) {
            trigger.kill();
          }
        });
      };
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const storyItems = [
    {
      year: '1995',
      title: 'The Beginning',
      description: 'Khao San Road opened its first location, bringing authentic Thai street food to the heart of the city.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop',
    },
    {
      year: '2005',
      title: 'Growing Family',
      description: 'Expanded to three locations, each maintaining the same commitment to authentic flavors and quality ingredients.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=800&fit=crop',
    },
    {
      year: '2015',
      title: 'Award Winning',
      description: 'Recognized as one of the best Thai restaurants, winning multiple culinary awards for our signature dishes.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop',
    },
    {
      year: '2020',
      title: 'Culinary Innovation',
      description: 'Introduced our farm-to-table initiative, partnering with local farmers for the freshest ingredients.',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&h=800&fit=crop',
    },
    {
      year: 'Today',
      title: 'Legacy Continues',
      description: 'Still serving the community with the same passion and dedication that started it all.',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=800&fit=crop',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50"
    >
      <div className="absolute top-8 left-8 z-10">
        <h2 className="text-6xl md:text-8xl font-bold text-primary font-headline">Our Story</h2>
        <p className="text-xl md:text-2xl text-foreground mt-2 font-body">A Journey of Flavors</p>
      </div>

      <div 
        ref={wrapperRef}
        className="flex items-center h-full pt-32 md:pt-40"
      >
        {storyItems.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[90vw] md:w-[60vw] max-w-4xl px-8 md:px-16"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-105">
              <div className="relative h-[300px] md:h-[400px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-orange-600 text-white px-6 py-3 rounded-full text-2xl font-bold shadow-lg">
                  {item.year}
                </div>
              </div>
              <div className="p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">
                  {item.title}
                </h3>
                <p className="text-lg md:text-xl text-foreground leading-relaxed font-body">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
        {/* Add spacing at the end */}
        <div className="flex-shrink-0 w-[10vw]" />
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-8 flex items-center gap-3 text-foreground animate-bounce">
        <span className="text-lg font-medium font-body">Scroll to explore</span>
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M9 5l7 7-7 7" 
          />
        </svg>
      </div>
    </section>
  );
};
