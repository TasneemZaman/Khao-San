# Branches Timeline Implementation

## Overview
Implemented an interactive timeline showcasing three restaurant branches in the About Us page, based on the Timeline Branches.zip reference with alternating grid layout.

## What Was Implemented

### 1. New Component: `BranchesTimeline.tsx`
**Location:** `/src/components/BranchesTimeline.tsx`

**Features:**
- ✅ GSAP-powered scroll animations with ScrollTrigger
- ✅ Draggable horizontal navigation timeline
- ✅ **Alternating grid layout** (left-right-left pattern)
- ✅ Three branches with year, title, location, and description
- ✅ Smooth scroll synchronization
- ✅ Active state indicators on navigation
- ✅ Responsive design (mobile-first)
- ✅ Accessibility features (keyboard navigation)
- ✅ Prefers-reduced-motion support

### 2. Updated About Page
**Location:** `/app/about/page.tsx`

**Changes:**
- Imported `BranchesTimeline` component
- Added `branchesData` array with three branches:
  - **2015** - First Branch - Downtown
  - **2018** - Second Branch - Uptown  
  - **2022** - Third Branch - Riverside
- Added new "Our Branches" section with timeline

## Key Features

### Alternating Grid Layout
The timeline sections alternate between:
- **Even indices (0, 2)**: Image on left, content on right
- **Odd indices (1)**: Image on right, content on left

This is achieved using:
```tsx
const isEven = index % 2 === 0;
<div className={`branch-grid ${isEven ? 'branch-grid-normal' : 'branch-grid-reverse'}`}>
```

CSS handles the reversal using `direction: rtl` on the grid container for odd items.

### Interactive Navigation
- Fixed horizontal timeline at the top
- Draggable navigation track
- Active year indicator that moves as you scroll
- Click/tap on years to jump to sections

### Animations
- Image scale and opacity on scroll into view
- Heading slide-up animation
- Description fade-in with delay
- Smooth elastic easing for engaging motion

### Styling
- Gradient backgrounds that vary per section
- Shadow effects on images
- Responsive typography
- Clean, modern design matching site aesthetic

## Data Structure

```typescript
interface BranchEvent {
  year: string;
  title: string;
  description: string;
  image: string;
  location: string;
}
```

## Responsive Behavior

### Mobile (< 768px)
- Single column layout
- Full-width images and content
- Touch-enabled dragging

### Desktop (≥ 768px)
- Two-column grid layout
- Alternating image/content positions
- Enhanced spacing and typography

## Browser Compatibility
- Modern browsers with GSAP support
- Graceful degradation for older browsers
- Respects user motion preferences

## Usage

Visit the About page at `/about` to see the timeline in action:
- Scroll naturally to see animations
- Drag the timeline navigation
- Click years to jump to specific branches

## Customization

To update branch information, modify the `branchesData` array in `/app/about/page.tsx`:

```typescript
const branchesData = [
  {
    year: "YYYY",
    title: "Branch Name",
    location: "Address",
    description: "Description text...",
    image: yourImage.src,
  },
  // Add more branches...
];
```

## Technical Details

### Dependencies Used
- GSAP (ScrollTrigger, Draggable)
- Next.js Image component
- React hooks (useEffect, useRef)
- Framer Motion (for section header)

### Performance
- Optimized image loading with Next.js Image
- Efficient GSAP animations
- Proper cleanup of event listeners
- ScrollTrigger optimization

## Files Modified/Created

1. **Created:** `/src/components/BranchesTimeline.tsx`
2. **Modified:** `/app/about/page.tsx`

## Notes

- The timeline navigation is fixed at `top: 80px` to account for the navbar
- Sections have minimum height of `100vh` for full-screen experience
- The component uses CSS-in-JS with styled-jsx for scoped styles
- All animations respect `prefers-reduced-motion` accessibility setting
