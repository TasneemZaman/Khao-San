'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const StoryGallerySection = () => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    sectionsRef.current.forEach((section, index) => {
      if (!section) return;

      const wrapper = section.querySelector('.gallery-wrapper') as HTMLElement;
      if (!wrapper) return;

      // Alternate scroll direction for each section
      const isEven = index % 2 === 0;
      const scrollDistance = wrapper.scrollWidth - section.offsetWidth;
      const [startX, endX] = isEven 
        ? [0, -scrollDistance] 
        : [-scrollDistance, 0];

      gsap.fromTo(
        wrapper,
        { x: startX },
        {
          x: endX,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const gallerySections = [
    {
      title: 'Authentic Thai Cuisine',
      images: [
        'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1604908815386-2b13c5b0337c?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=1200&h=800&fit=crop',
      ],
    },
    {
      title: 'Fresh Ingredients',
      images: [
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1610440042036-5e4d8bf81b4b?w=1200&h=800&fit=crop',
      ],
    },
    {
      title: 'Warm Atmosphere',
      images: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=800&fit=crop',
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop',
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white to-orange-50 py-20">
      {/* Header */}
      <div className="text-center mb-20 px-8">
        <h2 className="text-6xl md:text-8xl font-bold text-gray-900 mb-4">
          Our Story
        </h2>
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
          From Bangkok&apos;s streets to your table, a journey of passion and authentic flavors
        </p>
      </div>

      {/* Gallery Sections */}
      {gallerySections.map((section, sectionIndex) => (
        <section
          key={sectionIndex}
          ref={el => { sectionsRef.current[sectionIndex] = el; }}
          className="mb-8 overflow-hidden"
        >
          <div className="px-8 mb-6">
            <h3 className="text-3xl md:text-5xl font-bold text-gray-800">
              {section.title}
            </h3>
          </div>
          <div className="gallery-wrapper flex gap-6 px-8">
            {section.images.map((image, imageIndex) => (
              <div
                key={imageIndex}
                className="flex-shrink-0 w-[80vw] md:w-[60vw] max-w-4xl"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                  <img
                    src={image}
                    alt={`${section.title} ${imageIndex + 1}`}
                    className="w-full h-[400px] md:h-[600px] object-cover transform transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Text Section */}
      <section
        ref={el => { sectionsRef.current[gallerySections.length] = el; }}
        className="mt-20 overflow-hidden"
      >
        <div className="gallery-wrapper flex">
          <div className="text-[12rem] md:text-[20rem] font-black text-orange-200 whitespace-nowrap leading-none">
            KHAO SAN ROAD
          </div>
        </div>
      </section>
    </div>
  );
};
