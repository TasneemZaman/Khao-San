"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";

// Animated NavLink component with GSAP effects
function AnimatedNavLink({ 
  href, 
  children, 
  isExternal = false,
  delay = 0,
  isScrolled = false
}: { 
  href: string; 
  children: string; 
  isExternal?: boolean;
  delay?: number;
  isScrolled?: boolean;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    const underline = underlineRef.current;
    if (!link) return;

    // Slow, elegant entrance animation
    gsap.fromTo(link, 
      { opacity: 0, y: 24 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.1, 
        delay: delay,
        ease: "power2.out" 
      }
    );

    // Underline animation only
    const handleMouseEnter = () => {
      if (underline) {
        gsap.fromTo(
          underline,
          { scaleX: 0, transformOrigin: "center" },
          { scaleX: 1, duration: 0.85, ease: "power1.inOut" }
        );
      }
    };
    const handleMouseLeave = () => {
      if (underline) {
        gsap.to(underline, {
          scaleX: 0,
          duration: 0.7,
          ease: "power1.inOut"
        });
      }
    };
    link.addEventListener("mouseenter", handleMouseEnter);
    link.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      link.removeEventListener("mouseenter", handleMouseEnter);
      link.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [delay]);

  const className = `relative font-body text-sm uppercase tracking-wider inline-block px-1 transition-colors duration-500 ${
    isScrolled ? 'text-foreground' : 'text-white'
  }`;

  const content = (
    <>
      <span>{children}</span>
      <span 
        ref={underlineRef} 
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-4/5 h-[2px] bg-secondary scale-x-0 rounded transition-transform"
      />
    </>
  );

  if (isExternal) {
    return (
      <a ref={linkRef} href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link ref={linkRef} href={href} className={className}>
      {content}
    </Link>
  );
}

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Logo bounce animation on load
    if (logoRef.current) {
      gsap.fromTo(logoRef.current,
        { opacity: 0, scale: 0.8, y: -30 },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "back.out(1.7)"
        }
      );
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-center">
        {/* Left Navigation */}
        <nav className="hidden md:flex items-center justify-end gap-8 flex-1">
          <AnimatedNavLink href="/menu" delay={0.3} isScrolled={isScrolled}>Menu</AnimatedNavLink>
          <AnimatedNavLink href="/#location" delay={0.4} isScrolled={isScrolled}>Visit</AnimatedNavLink>
        </nav>

        {/* Center Logo */}
        <Link ref={logoRef} href="/" className="mx-8">
          <Image 
            src="/fonts/Khao San Logo.png" 
            alt="Khao San Logo" 
            width={120} 
            height={60}
            className="h-12 w-auto md:h-16"
            priority
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 ml-auto transition-colors ${
            isScrolled ? 'text-foreground' : 'text-white'
          }`}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Right Navigation */}
        <nav className="hidden md:flex items-center justify-start gap-8 flex-1">
          <AnimatedNavLink href="/reservation" delay={0.5} isScrolled={isScrolled}>Reserve</AnimatedNavLink>
          <AnimatedNavLink href="tel:+8801234567890" isExternal delay={0.6} isScrolled={isScrolled}>Contact</AnimatedNavLink>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-t border-border"
          >
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
              <Link
                href="/menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Menu
              </Link>
              <Link
                href="/#location"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Visit
              </Link>
              <Link
                href="/reservation"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Reserve
              </Link>
              <a
                href="tel:+8801234567890"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Contact
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
