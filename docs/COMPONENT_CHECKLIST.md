# Component Migration Checklist

## Components to Update

Use this checklist to track which components have been migrated to Next.js.

### Required Updates:

1. ✅ Add `"use client";` directive (if component uses hooks/events)
2. ✅ Replace `react-router-dom` imports with Next.js imports
3. ✅ Update `<Link to="">` to `<Link href="">`
4. ⭐ Optional: Replace `<img>` with Next.js `<Image>`
5. ⭐ Optional: Add GSAP animations

---

## Main Components

### Navigation & Layout

- [ ] **Navbar.tsx**
  - [ ] Add `"use client"`
  - [ ] Replace React Router Link
  - [ ] Update to/href attributes
  - [ ] Test navigation

- [ ] **Footer.tsx**
  - [ ] Add `"use client"` (if needed)
  - [ ] Replace React Router Link
  - [ ] Update to/href attributes

- [ ] **NavLink.tsx**
  - [ ] Add `"use client"`
  - [ ] Replace React Router imports
  - [ ] Update Link usage

### Home Page Sections

- [ ] **HeroSection.tsx**
  - [ ] Add `"use client"`
  - [ ] Consider adding GSAP animations
  - [ ] Update any Links

- [ ] **AboutSection.tsx**
  - [ ] Add `"use client"`
  - [ ] Add scroll animations with GSAP
  - [ ] Update any Links

- [ ] **MenuSection.tsx**
  - [ ] Add `"use client"`
  - [ ] Add GSAP animations for menu items
  - [ ] Update Links to /menu

- [ ] **GiftCardSection.tsx**
  - [ ] Add `"use client"`
  - [ ] Add GSAP scroll animations
  - [ ] Update any Links/buttons

- [ ] **LocationSection.tsx**
  - [ ] Add `"use client"`
  - [ ] Add map animations with GSAP
  - [ ] Update any Links

### Other Components

- [ ] **Preloader.tsx**
  - [ ] Add `"use client"`
  - [ ] Already uses animations
  - [ ] Consider GSAP enhancement

---

## UI Components (components/ui/)

Most UI components from shadcn should work as-is, but check:

- [ ] Review all UI components for client-side needs
- [ ] Add `"use client"` where needed

---

## Quick Commands

### Check which components need updates:
```bash
./check-components.sh
```

### Find all React Router imports:
```bash
grep -r "react-router-dom" components/ src/
```

### Find all useState/useEffect usage:
```bash
grep -r "useState\|useEffect" components/ src/ | grep -v node_modules
```

---

## Example Updates

### Before:
```tsx
import { useState } from "react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav>
      <Link to="/about">About</Link>
    </nav>
  );
}
```

### After:
```tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav>
      <Link href="/about">About</Link>
    </nav>
  );
}
```

---

## GSAP Enhancement Ideas

### For HeroSection:
- Fade in hero text
- Animate hero image with parallax
- Stagger button animations

### For AboutSection:
- Scroll-triggered fade in
- Parallax background effects
- Animated counters/stats

### For MenuSection:
- Stagger menu item animations
- Hover scale effects with GSAP
- Category switching animations

### For LocationSection:
- Map pin drop animation
- Info card slide-ins
- Parallax map background

---

## Testing Checklist

After updating each component:

- [ ] Component renders without errors
- [ ] Navigation works correctly
- [ ] Animations play smoothly
- [ ] Mobile responsive
- [ ] No console errors
- [ ] TypeScript compiles

---

## Notes

- Components using only props (no hooks/events) can remain as server components
- Always test after adding `"use client"`
- GSAP animations must be in client components
- Use the examples in `components/GSAPExamples.tsx` as reference

---

Last Updated: [Add date when you update this file]
