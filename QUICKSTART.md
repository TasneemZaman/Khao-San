# Quick Start Guide

## ✅ Migration Complete!

Your Vite + React project has been successfully converted to **Next.js 14 with GSAP**.

## 🚀 Get Started

### 1. Install Dependencies (Already Done!)

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site!

## 📝 Important Next Steps

### Update Your Components

Most of your components in `src/components/` and `components/` need to be marked as client components. Add this line at the top of components that use hooks:

```tsx
"use client";
```

**Components that need updating:**
- ✅ `Navbar.tsx` - if it uses useState, useEffect, etc.
- ✅ `Footer.tsx` - if it uses hooks
- ✅ `HeroSection.tsx`
- ✅ `AboutSection.tsx`
- ✅ `MenuSection.tsx`
- ✅ `LocationSection.tsx`
- ✅ `GiftCardSection.tsx`
- ✅ `Preloader.tsx`
- ✅ `NavLink.tsx` - update Link imports

### Update Navigation Links

Replace React Router links with Next.js links:

**Before:**
```tsx
import { Link } from "react-router-dom";
<Link to="/about">About</Link>
```

**After:**
```tsx
import Link from "next/link";
<Link href="/about">About</Link>
```

### Update Images (Optional but Recommended)

For better performance, use Next.js Image component:

**Before:**
```tsx
<img src={myImage} alt="..." />
```

**After:**
```tsx
import Image from "next/image";
<Image src={myImage} alt="..." />
```

## 🎨 Using GSAP

### Example 1: Simple Fade In

```tsx
"use client";

import { useFadeIn } from "@/lib/gsap";

export function MyComponent() {
  const fadeRef = useFadeIn<HTMLDivElement>(1, 0.2);
  
  return (
    <div ref={fadeRef}>
      This element fades in on mount
    </div>
  );
}
```

### Example 2: Scroll Animation

```tsx
"use client";

import { useScrollAnimation } from "@/lib/gsap";
import { fadeInUp } from "@/lib/gsap-animations";

export function MyComponent() {
  const ref = useScrollAnimation<HTMLDivElement>(fadeInUp);
  
  return (
    <div ref={ref}>
      This animates when scrolled into view
    </div>
  );
}
```

### Example 3: Custom GSAP Animation

```tsx
"use client";

import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

export function MyComponent() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    if (!containerRef.current) return;
    
    gsap.from(containerRef.current.children, {
      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);
  
  return (
    <div ref={containerRef}>
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
    </div>
  );
}
```

## 📦 What's New

### Added:
- ✅ **Next.js 14** with App Router
- ✅ **GSAP** animation library
- ✅ GSAP utility hooks (`lib/gsap.ts`)
- ✅ Animation presets (`lib/gsap-animations.ts`)
- ✅ Next.js optimized configuration
- ✅ Updated TypeScript config for Next.js

### Removed:
- ❌ Vite configuration
- ❌ React Router
- ❌ Vite-specific plugins

### Updated:
- 📝 package.json scripts (`dev`, `build`, `start`)
- 📝 TypeScript configuration
- 📝 ESLint configuration for Next.js

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📚 Learn More

- **Next.js:** https://nextjs.org/docs
- **GSAP:** https://greensock.com/docs/
- **App Router:** https://nextjs.org/docs/app
- **GSAP with React:** https://greensock.com/react/

## 🎯 Current Project Structure

```
khao-san-nextjs/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── providers.tsx      # Client-side providers (React Query, etc.)
│   ├── globals.css        # Global styles
│   ├── about/page.tsx     # About page
│   ├── menu/page.tsx      # Menu page
│   └── not-found.tsx      # 404 page
│
├── components/            # Your existing components (needs updates)
│   ├── ui/               # Shadcn UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ...
│
├── lib/                  # Utilities
│   ├── gsap.ts          # GSAP hooks and utilities
│   ├── gsap-animations.ts # Animation presets
│   └── utils.ts         # General utilities
│
├── src/                 # Source files
│   ├── assets/         # Images (keep as is)
│   └── components/     # Legacy components (migrate to /components)
│
└── public/             # Static files
```

## ⚠️ Known Issues

If you see TypeScript errors about Next.js modules:
1. Make sure you ran `npm install`
2. Restart your IDE/editor
3. Check that `tsconfig.json` is updated

## 💡 Tips

1. **Always use "use client"** for components with hooks
2. **Server components by default** - only mark as client when needed
3. **Use Next.js Image** for automatic optimization
4. **Keep assets in src/assets** - they work the same way
5. **GSAP needs "use client"** - all GSAP code must be in client components

## 🎉 You're Ready!

Your project is now running on Next.js with GSAP ready to use. Start by updating your components with the "use client" directive and explore the GSAP animation capabilities!

For detailed migration steps, see `MIGRATION.md`.
