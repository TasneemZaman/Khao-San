# Migration Guide: Vite to Next.js

## Setup Instructions

### Step 1: Install Dependencies

```bash
npm install
```

This will install Next.js, GSAP, and all required dependencies.

### Step 2: Move Components to Use "use client"

Components that use React hooks (useState, useEffect, etc.) need the `"use client"` directive at the top.

Example:
```tsx
"use client";

import { useState } from "react";

export function MyComponent() {
  const [state, setState] = useState();
  // ...
}
```

### Step 3: Update Import Paths

#### Navigation:
- Before: `import { Link } from "react-router-dom"`
- After: `import Link from "next/link"`

#### Images:
- Before: `<img src={image} alt="" />`
- After: `import Image from "next/image"` then `<Image src={image} alt="" />`

### Step 4: Update Links

- Before: `<Link to="/about">About</Link>`
- After: `<Link href="/about">About</Link>`

### Step 5: Component Changes Needed

The following components need to be updated:

1. **Navbar.tsx** - Add `"use client"` if it uses hooks
2. **Footer.tsx** - Add `"use client"` if needed
3. **HeroSection.tsx** - Add `"use client"`
4. **All Section Components** - Add `"use client"` directive
5. **Preloader.tsx** - Add `"use client"`

### Step 6: Asset Handling

Images should remain in `src/assets/` and can be imported the same way.

For Next.js Image optimization, update the config in `next.config.js` if needed.

### Step 7: Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Using GSAP

### Install GSAP Plugins

GSAP is already included. To use additional plugins:

```tsx
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
```

### Example Component with GSAP

```tsx
"use client";

import { useRef } from "react";
import { useGSAP, useFadeIn } from "@/lib/gsap";
import { gsap } from "gsap";

export function AnimatedSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fadeRef = useFadeIn<HTMLDivElement>(1, 0.2);

  // Custom GSAP animation
  useGSAP(() => {
    if (!containerRef.current) return;
    
    gsap.from(containerRef.current.children, {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <div ref={containerRef}>
      <div ref={fadeRef}>Fades in</div>
      {/* More content */}
    </div>
  );
}
```

### Available GSAP Hooks

- `useGSAP(callback, dependencies)` - Main hook for GSAP animations
- `useFadeIn(duration, delay)` - Fade in on mount
- `useScrollAnimation(animProps, scrollProps)` - Scroll-triggered animation
- `useStaggerAnimation(selector, animProps, stagger)` - Stagger animation for children

### Animation Presets

Import from `@/lib/gsap-animations`:

```tsx
import { fadeInUp, scaleIn, slideInLeft } from "@/lib/gsap-animations";
```

## Common Issues

### Issue: "Cannot find module 'next'"
**Solution**: Run `npm install`

### Issue: Components not animating
**Solution**: Make sure the component has `"use client"` directive

### Issue: Images not loading
**Solution**: Check that images are in the correct path and imported properly

### Issue: Routing not working
**Solution**: Ensure pages are in the `app/` directory with `page.tsx` files

## Next Steps

1. Update all component files to add `"use client"` where needed
2. Replace `react-router-dom` Links with Next.js Links
3. Update image components to use Next.js Image
4. Test all routes and animations
5. Add GSAP animations to enhance user experience

## File Structure After Migration

```
khao-san-nextjs/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # Client providers
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx
│   ├── menu/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── not-found.tsx
├── components/             # Keep all existing components
├── lib/
│   ├── gsap.ts            # GSAP utilities
│   ├── gsap-animations.ts # Animation presets
│   └── utils.ts
├── src/
│   └── assets/            # Keep existing assets
├── public/
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```
