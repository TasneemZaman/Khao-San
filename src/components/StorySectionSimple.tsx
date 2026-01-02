'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const StorySectionSimple = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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
  ];

  if (!mounted) return null;

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 bg-gradient-to-br from-amber-50 to-orange-50"
    >
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-8xl font-bold text-gray-900">Our Story</h2>
          <p className="text-xl md:text-2xl text-gray-600 mt-4">A Journey of Flavors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {storyItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-105"
            >
              <div className="relative h-[300px] overflow-hidden">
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
              <div className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
