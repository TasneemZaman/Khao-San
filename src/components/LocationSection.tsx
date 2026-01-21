"use client";

import { useEffect, useRef, useState } from "react";
import { X, MapPin, Clock, Phone } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Branch data
const branches = [
  {
    id: 1,
    name: "Dhanmondi",
    address: ["Level 5, Ahmad & Kazi Tower", "House 35, Dhanmondi 2", "Dhaka 1209"],
    hours: "11 AM – 11 PM",
    phone: "+880 1XXX-XXXXXX",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14607.882108149293!2d90.37196685157389!3d23.748430398122746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b95781389031%3A0x8f10083dc740c908!2sKhao%20San%20-%20Dhanmondi!5e0!3m2!1sen!2sbd!4v1765417722835!5m2!1sen!2sbd",
    bgImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Gulshan",
    address: ["Level 1, House 1", "Road 23", "Dhaka 1212"],
    hours: "11 AM – 11 PM",
    phone: "+880 1XXX-XXXXXX",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9645.927644992566!2d90.40049520157127!3d23.772811233037363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c71d9c30fbdf%3A0x45dddc7d9b83c2d4!2sKhao%20San%20-%20Gulshan!5e0!3m2!1sen!2sbd!4v1765417636539!5m2!1sen!2sbd",
    bgImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Uttara",
    address: ["House 30, Tropical Sormi Center", "Gareeb-e-Newaz Ave", "Dhaka 1230"],
    hours: "11 AM – 11 PM",
    phone: "+880 1XXX-XXXXXX",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7201.0928356006625!2d90.38558745641065!3d23.865214416693764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c5a1e4716be9%3A0x29c74ffbc9e10073!2sKhao%20San%20Uttara!5e0!3m2!1sen!2sbd!4v1765417698565!5m2!1sen!2sbd",
    bgImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&auto=format&fit=crop",
  },
];

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInactive, setIsInactive] = useState(true);
  const [activeBranch, setActiveBranch] = useState<number | null>(null);
  const [hoveredBranch, setHoveredBranch] = useState<number | null>(null);

  useEffect(() => {
    // Initial animation - slide in cards
    const timer = setTimeout(() => {
      setIsInactive(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ScrollTrigger to animate in when section comes into view
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => setIsInactive(false),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBranchClick = (branchId: number) => {
    if (activeBranch === branchId) return;
    setActiveBranch(branchId);
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveBranch(null);
  };

  return (
    <section
      ref={sectionRef}
      id="location"
      className="relative bg-white overflow-hidden"
    >
      {/* Header */}
      <div className="container mx-auto px-4 pt-16 pb-8 text-center relative z-10">
        <span className="inline-block font-body text-secondary text-sm uppercase tracking-[0.2em] mb-4">
          Visit Us
        </span>
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ color: "#263c6d" }}>
          Find Your Way to{" "}
          <span className="text-secondary">Khao San</span>
        </h2>
        <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
          Three locations across Dhaka, ready to welcome you with authentic Thai hospitality.
        </p>
      </div>

      {/* Branch Cards Container */}
      <div
        ref={containerRef}
        className={`relative h-[70vh] min-h-[500px] px-4 md:px-8 pb-8 transition-all duration-500 ${
          isInactive ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative h-full max-w-7xl mx-auto">
          {branches.map((branch, index) => {
            const isActive = activeBranch === branch.id;
            const isHovered = hoveredBranch === branch.id;
            const hasActiveCard = activeBranch !== null;

            // Calculate positions for 3 columns
            const baseWidth = 100 / 3;
            const gap = 0.5; // percentage gap
            const cardWidth = baseWidth - gap;
            const leftPosition = index * baseWidth + gap / 2;

            return (
              <div
                key={branch.id}
                onClick={() => handleBranchClick(branch.id)}
                onMouseEnter={() => setHoveredBranch(branch.id)}
                onMouseLeave={() => setHoveredBranch(null)}
                className={`absolute top-0 h-full overflow-hidden rounded-lg transition-all duration-700 cursor-pointer ${
                  isActive ? "z-10" : "z-0"
                } ${
                  hasActiveCard && !isActive
                    ? "opacity-0 scale-50 pointer-events-none"
                    : ""
                }`}
                style={{
                  left: isActive ? "0%" : `${leftPosition}%`,
                  width: isActive ? "100%" : `${cardWidth}%`,
                  transitionTimingFunction: isActive
                    ? "cubic-bezier(0.4, 0, 0.2, 1)"
                    : "cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {/* Background Image */}
                <div
                  className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ${
                    isActive ? "scale-110" : isHovered ? "scale-105" : "scale-100"
                  }`}
                  style={{
                    backgroundImage: `url(${branch.bgImage})`,
                    transform: isInactive
                      ? "translateY(-100%) scale(1.2)"
                      : undefined,
                  }}
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                    isHovered || isActive ? "opacity-90" : "opacity-60"
                  }`}
                />

                {/* Preview State - Branch Name */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                    isActive ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
                  }`}
                >
                  <h3
                    className={`font-headline text-2xl md:text-3xl lg:text-4xl text-white text-center uppercase tracking-wider transition-transform duration-300 ${
                      isHovered ? "scale-110" : "scale-100"
                    }`}
                  >
                    {branch.name}
                  </h3>
                </div>

                {/* Active State - Full Content */}
                <div
                  className={`absolute inset-0 p-6 md:p-10 transition-all duration-500 ${
                    isActive
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                  style={{
                    transitionDelay: isActive ? "0.8s" : "0s",
                  }}
                >
                  {/* Close Button */}
                  <button
                    onClick={handleClose}
                    className={`absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 z-20 ${
                      isActive ? "scale-100 rotate-0" : "scale-0 rotate-180"
                    }`}
                    style={{
                      transitionDelay: isActive ? "1s" : "0s",
                    }}
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>

                  {/* Branch Details Layout */}
                  <div className="h-full flex flex-col md:flex-row gap-6 md:gap-10">
                    {/* Info Section */}
                    <div className="flex-1 flex flex-col justify-center text-white">
                      <h3 className="font-headline text-3xl md:text-4xl lg:text-5xl uppercase mb-6 text-secondary">
                        {branch.name} Branch
                      </h3>

                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <MapPin className="w-5 h-5 text-secondary mt-1 shrink-0" />
                          <div>
                            {branch.address.map((line, i) => (
                              <p key={i} className="font-body text-lg text-white/90">
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <Clock className="w-5 h-5 text-secondary shrink-0" />
                          <p className="font-body text-lg text-white/90">
                            {branch.hours}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <Phone className="w-5 h-5 text-secondary shrink-0" />
                          <p className="font-body text-lg text-white/90">
                            {branch.phone}
                          </p>
                        </div>
                      </div>

                      <button className="mt-8 inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white px-6 py-3 rounded-full font-body font-semibold transition-all duration-300 w-fit">
                        Get Directions
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Map Section */}
                    <div className="flex-1 min-h-[250px] md:min-h-0 rounded-xl overflow-hidden">
                      <iframe
                        src={branch.mapSrc}
                        className="w-full h-full border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${branch.name} Branch Location`}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Gradient for Preview */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="container mx-auto px-4 py-8 text-center relative z-10">
        <p className="font-body text-muted-foreground text-sm">
          Click on a location to see details and directions
        </p>
      </div>
    </section>
  );
}
