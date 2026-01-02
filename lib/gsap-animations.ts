// GSAP Animation Utilities - Enhanced for CodePen-style effects

/**
 * Common GSAP animation configurations
 */

export const fadeIn = {
  opacity: 0,
  y: 30,
  duration: 1,
  ease: "power3.out",
};

export const fadeInUp = {
  opacity: 0,
  y: 60,
  duration: 1.2,
  ease: "power3.out",
};

export const fadeInDown = {
  opacity: 0,
  y: -60,
  duration: 1.2,
  ease: "power3.out",
};

export const fadeInLeft = {
  opacity: 0,
  x: -60,
  duration: 1.2,
  ease: "power3.out",
};

export const fadeInRight = {
  opacity: 0,
  x: 60,
  duration: 1.2,
  ease: "power3.out",
};

export const scaleIn = {
  opacity: 0,
  scale: 0.8,
  duration: 1,
  ease: "back.out(1.7)",
};

export const slideInLeft = {
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
};

export const slideInRight = {
  x: 100,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
};

// New advanced animations
export const flipIn = {
  opacity: 0,
  rotationY: -90,
  transformOrigin: "center center",
  duration: 1.2,
  ease: "back.out(1.5)",
};

export const rotate3D = {
  opacity: 0,
  rotationX: -45,
  rotationY: 45,
  scale: 0.5,
  duration: 1.5,
  ease: "elastic.out(1, 0.5)",
};

export const elasticPop = {
  opacity: 0,
  scale: 0,
  duration: 1.2,
  ease: "elastic.out(1, 0.3)",
};

export const magneticHover = {
  x: 0,
  y: 0,
  duration: 0.3,
  ease: "power2.out",
};

export const clipReveal = {
  clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
  opacity: 0,
  duration: 1.2,
  ease: "power3.out",
};

/**
 * ScrollTrigger configurations
 */

export const defaultScrollTrigger = {
  start: "top 80%",
  end: "bottom 20%",
  toggleActions: "play none none reverse",
};

export const pinScrollTrigger = {
  start: "top top",
  end: "bottom top",
  pin: true,
  scrub: true,
};

export const parallaxScrollTrigger = {
  start: "top bottom",
  end: "bottom top",
  scrub: 1,
};

export const snapScrollTrigger = {
  start: "top top",
  end: "bottom bottom",
  scrub: 0.5,
  snap: {
    snapTo: 1,
    duration: 0.5,
    ease: "power1.inOut",
  },
};

/**
 * Text animation utilities
 */
export const splitTextChars = (text: string) => {
  return text.split("").map((char, i) => ({
    char: char === " " ? "\u00A0" : char,
    index: i,
  }));
};

export const splitTextWords = (text: string) => {
  return text.split(" ").map((word, i) => ({
    word,
    index: i,
  }));
};

export const splitTextLines = (text: string) => {
  return text.split("\n").map((line, i) => ({
    line,
    index: i,
  }));
};

/**
 * Stagger configurations
 */
export const staggerConfig = {
  from: "start" as const,
  each: 0.1,
  ease: "power2.out",
};

export const gridStagger = {
  amount: 0.5,
  from: "center" as const,
  grid: "auto" as const,
  ease: "power2.inOut",
};

export const randomStagger = {
  amount: 0.8,
  from: "random" as const,
  ease: "power2.out",
};

/**
 * Hover effect utilities
 */
export const createMagneticEffect = (
  element: HTMLElement,
  strength: number = 0.3
) => {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    
    return { x, y };
  };

  return handleMouseMove;
};

/**
 * Continuous animation loops
 */
export const floatAnimation = {
  y: -10,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
};

export const pulseAnimation = {
  scale: 1.05,
  duration: 1.5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
};

export const rotateAnimation = {
  rotation: 360,
  duration: 20,
  repeat: -1,
  ease: "none",
};

export const glowAnimation = {
  boxShadow: "0 0 20px rgba(234, 88, 12, 0.5)",
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
};

/**
 * Easing presets
 */
export const easings = {
  smooth: "power2.inOut",
  snappy: "power3.out",
  elastic: "elastic.out(1, 0.5)",
  bounce: "bounce.out",
  expo: "expo.out",
  back: "back.out(1.7)",
};
