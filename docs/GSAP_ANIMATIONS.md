# GSAP Animations Documentation

This document outlines the GSAP animations implemented throughout the Khao San website, inspired by modern CodePen examples.

## Table of Contents

1. [Overview](#overview)
2. [Dependencies](#dependencies)
3. [Animation Components](#animation-components)
4. [Animation Utilities](#animation-utilities)
5. [Custom Effects](#custom-effects)
6. [Usage Examples](#usage-examples)

## Overview

The website uses **GSAP (GreenSock Animation Platform)** for smooth, professional animations. Key features include:

- **Scroll-triggered animations** with ScrollTrigger
- **Parallax effects** on background elements
- **3D transformations** for cards and images
- **Magnetic hover effects** for interactive elements
- **Text reveal animations** with character-by-character reveals
- **Custom cursor** for enhanced UX (desktop only)
- **Page transitions** with smooth overlays

## Dependencies

```json
{
  "gsap": "^3.12.5"
}
```

## Animation Components

### 1. HeroSection (`src/components/HeroSection.tsx`)

**Animations:**
- **Title character animation**: Each letter animates in with 3D rotation
- **Thai text reveal**: Elastic rotation animation
- **Image parallax**: Scroll-based parallax effect
- **Gradient accents**: Continuous pulsing effect

**Code Example:**
```typescript
gsap.from(titleChars, {
  opacity: 0,
  y: 100,
  rotationX: -90,
  stagger: 0.05,
  duration: 1.2,
  ease: "back.out(1.7)",
});
```

### 2. AboutSection (`src/components/AboutSection.tsx`)

**Animations:**
- **Line draw**: Horizontal line animates from left to right
- **Clip-path reveal**: Text reveals with clip-path animation
- **Word-by-word reveal**: Left column text animates word by word
- **Character-by-character**: Right column text types out

**Code Example:**
```typescript
gsap.from(lineRef.current, {
  scaleX: 0,
  transformOrigin: "left center",
  duration: 1.5,
  ease: "power2.inOut",
});
```

### 3. MenuSection (`src/components/MenuSection.tsx`)

**Animations:**
- **3D card flip**: Cards flip in on scroll
- **Hover lift effects**: Cards elevate on hover
- **Image zoom**: Images scale on card hover
- **CTA pulse**: Button continuously pulses

**Code Example:**
```typescript
gsap.from(card, {
  opacity: 0,
  rotationY: -90,
  transformOrigin: "center center",
  duration: 1,
  ease: "back.out(1.5)",
});
```

### 4. LocationSection (`src/components/LocationSection.tsx`)

**Animations:**
- **Parallax decorations**: Background elements move at different speeds
- **Contact cards stagger**: Cards reveal with 3D rotation stagger
- **Magnetic hover**: Cards follow mouse movement
- **Floating icons**: Icons continuously float up and down

**Code Example:**
```typescript
const handleCardMouseMove = (e, index) => {
  const x = (e.clientX - rect.left - rect.width / 2) * 0.1;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.1;
  
  gsap.to(card, {
    x: x,
    y: y,
    duration: 0.3,
    ease: "power2.out",
  });
};
```

### 5. SmoothScroll (`src/components/SmoothScroll.tsx`)

**Features:**
- Custom animated cursor (desktop only)
- Smooth cursor following with GSAP
- Interactive element detection
- Cursor scale on hover

### 6. PageTransition (`src/components/PageTransition.tsx`)

**Animation:**
- Full-screen overlay with logo
- Vertical wipe transition
- Smooth entrance to content

## Animation Utilities

Located in `lib/gsap-animations.ts`:

### Basic Animations

```typescript
import { fadeIn, fadeInUp, scaleIn, flipIn } from '@/lib/gsap-animations';

// Usage in GSAP
gsap.from(element, fadeIn);
```

### Scroll Trigger Configs

```typescript
import { defaultScrollTrigger, parallaxScrollTrigger } from '@/lib/gsap-animations';

gsap.from(element, {
  ...fadeIn,
  scrollTrigger: {
    ...defaultScrollTrigger,
    trigger: element,
  },
});
```

### Text Utilities

```typescript
import { splitTextChars, splitTextWords } from '@/lib/gsap-animations';

// Split text into characters
const chars = splitTextChars("Hello World");

// Render with animation
return chars.map(({ char, index }) => (
  <span key={index} className="char">{char}</span>
));
```

### Stagger Configs

```typescript
import { staggerConfig, gridStagger, randomStagger } from '@/lib/gsap-animations';

gsap.from(elements, {
  opacity: 0,
  stagger: staggerConfig,
});
```

### Continuous Animations

```typescript
import { floatAnimation, pulseAnimation, rotateAnimation } from '@/lib/gsap-animations';

// Apply floating effect
gsap.to(element, floatAnimation);
```

## Custom Effects

### 1. Magnetic Hover Effect

Apply to any element to make it follow the cursor:

```typescript
const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.3;

  gsap.to(e.currentTarget, {
    x,
    y,
    duration: 0.3,
    ease: "power2.out",
  });
};
```

### 2. 3D Card Flip

Reveal elements with 3D rotation:

```typescript
gsap.from(card, {
  opacity: 0,
  rotationY: -90,
  transformOrigin: "center center",
  duration: 1,
  ease: "back.out(1.5)",
  scrollTrigger: {
    trigger: card,
    start: "top 80%",
  },
});
```

### 3. Parallax Scrolling

Create depth with different scroll speeds:

```typescript
gsap.to(element, {
  y: 150,
  scrollTrigger: {
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    scrub: 1, // Smooth scrubbing
  },
});
```

### 4. Character-by-Character Reveal

Animate text character by character:

```typescript
const chars = text.split("").map((char, i) => (
  <span key={i} className="char">{char}</span>
));

gsap.from(".char", {
  opacity: 0,
  stagger: 0.01,
  duration: 0.05,
});
```

## CSS Utilities

Custom CSS classes in `app/globals.css`:

- `.custom-cursor` - Custom animated cursor
- `.thai-pattern` - Thai-inspired pattern overlay
- `.gradient-text` - Gradient text effect
- `.animated-underline` - Animated underline on hover
- `.glow` - Glow box shadow
- `.card-hover-lift` - Card lift on hover
- `.shimmer` - Shimmer loading effect
- `.glass` - Glass morphism effect
- `.magnetic-btn` - Magnetic button effect

## Usage Examples

### Adding Animation to a New Section

```typescript
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section ref={sectionRef}>
      <h2 ref={titleRef}>My Animated Title</h2>
    </section>
  );
}
```

### Adding Hover Effects

```typescript
const card = useRef<HTMLDivElement>(null);

useEffect(() => {
  const element = card.current;
  if (!element) return;

  const handleMouseEnter = () => {
    gsap.to(element, {
      scale: 1.05,
      y: -10,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      scale: 1,
      y: 0,
      duration: 0.3,
      ease: "power2.inOut",
    });
  };

  element.addEventListener("mouseenter", handleMouseEnter);
  element.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    element.removeEventListener("mouseenter", handleMouseEnter);
    element.removeEventListener("mouseleave", handleMouseLeave);
  };
}, []);
```

## Performance Tips

1. **Use `gsap.context()`** for automatic cleanup
2. **Always cleanup** in `useEffect` return function
3. **Use `will-change`** sparingly for GPU acceleration
4. **Debounce scroll events** for better performance
5. **Use `scrub`** with ScrollTrigger for smooth scrubbing
6. **Limit animations** on mobile for better performance

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (may need `-webkit-` prefixes)
- Mobile: Custom cursor disabled, animations optimized

## Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [GSAP Easing Visualizer](https://greensock.com/ease-visualizer/)
- [CodePen GSAP Examples](https://codepen.io/collection/nLVEjJ)

## License

GSAP requires a license for commercial use. See [GreenSock License](https://greensock.com/licensing/).
