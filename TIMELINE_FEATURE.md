# Restaurant Timeline Feature

## Overview
An interactive, scroll-based timeline component for the About Us page, showcasing the restaurant's history and milestones. This feature is inspired by the GSAP draggable timeline example and adapted for the Khao San restaurant website.

## Features

### 1. **Interactive Navigation Bar**
- Fixed horizontal timeline navigation at the top
- Draggable interface for easy navigation through years
- Active state indicator showing current timeline position
- Visual marker that follows scroll progress

### 2. **Smooth Scroll Animations**
- GSAP-powered scroll animations
- Sections animate into view as you scroll
- Image rotations and fade-in effects
- Elastic easing for natural motion

### 3. **Full-Screen Timeline Sections**
- Each milestone takes up full viewport height
- Beautiful gradient backgrounds that vary by section
- Large typography showcasing year and title
- Descriptive text for each milestone
- High-quality images with overlay effects

### 4. **Responsive Design**
- Mobile-optimized layout
- Touch-friendly navigation
- Adaptive grid that works on all screen sizes
- Proper spacing and typography scaling

## Implementation

### Component Location
- **Component**: `/src/components/RestaurantTimeline.tsx`
- **Used in**: `/app/about/page.tsx`

### Timeline Data Structure
```typescript
interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}
```

### Example Usage
```tsx
import RestaurantTimeline from "@/src/components/RestaurantTimeline";

const timelineEvents = [
  {
    year: "2015",
    title: "The Beginning",
    description: "Our first location opened...",
    image: "/path/to/image.jpg",
  },
  // ... more events
];

<RestaurantTimeline events={timelineEvents} />
```

## Customization

### Adding New Timeline Events
1. Edit the `timelineEvents` array in `/app/about/page.tsx`
2. Add a new object with year, title, description, and image
3. Events are automatically rendered in order

### Styling Modifications
The component uses scoped JSX styles. Key CSS custom properties:
- `--i`: Index-based variable for color gradients
- Uses theme colors: `--primary`, `--secondary`, `--foreground`, etc.

### Color Gradients
Each section has a unique gradient based on its index:
```css
background: linear-gradient(
  135deg,
  hsl(calc(var(--i) * 30) 20% 96%) 0%,
  hsl(calc(var(--i) * 30 + 15) 25% 98%) 100%
);
```

## Technical Details

### GSAP Plugins Used
- **ScrollTrigger**: For scroll-based animations
- **Draggable**: For interactive drag functionality (now free!)
- Timeline animations synced with page scroll
- Section-based triggers for content animations

### Animation Features
1. **Heading Animation**: Fades in from below (opacity + translateY)
2. **Image Animation**: 3D rotation effect (rotateY) with elastic easing
3. **Navigation Active State**: Automatically updates based on scroll position

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Respects `prefers-reduced-motion` for accessibility
- Fallback for older browsers without GSAP features

## Accessibility

- Keyboard navigation support (Tab key)
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Reduced motion support for users who prefer less animation

## Performance Considerations

- GSAP animations are hardware-accelerated
- Images should be optimized (Next.js Image component used)
- Lazy loading of sections
- Cleanup of GSAP instances on component unmount

## Future Enhancements

Potential improvements:
1. Add video support for timeline events
2. Include interactive elements within sections
3. Add filtering/search functionality
4. Export timeline as PDF or shareable format
5. Add testimonials or quotes to timeline events
6. Include social media integration

## Credits

- Inspired by: GSAP Draggable Timeline example
- Built with: React, Next.js, GSAP, TypeScript
- Adapted for: Khao San Restaurant Website
