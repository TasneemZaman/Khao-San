# Story Section - ScrollTrigger Implementation

This implementation adapts the GSAP ScrollTrigger demo to create engaging story sections for the Khao San Road restaurant website.

## Components Created

### 1. StorySection.tsx (Currently Active)
A timeline-style horizontal scroll section showcasing the restaurant's history with cards.

**Features:**
- Pinned horizontal scroll animation
- Timeline cards with year, title, description, and images
- Smooth GSAP ScrollTrigger animations
- Responsive design for mobile and desktop
- Scroll hint indicator

**Usage:**
```tsx
import { StorySection } from "@/src/components/StorySection";

// In your page
<StorySection />
```

### 2. StoryGallerySection.tsx (Alternative Option)
A gallery-style multi-section horizontal scroll with alternating directions.

**Features:**
- Multiple gallery sections with different themes
- Alternating scroll directions (left-to-right and right-to-left)
- Large text overlay section
- Hover effects on images
- More similar to the original demo

**Usage:**
```tsx
import { StoryGallerySection } from "@/src/components/StoryGallerySection";

// Replace StorySection with this in Index.tsx
<StoryGallerySection />
```

## Customization Guide

### StorySection Customization

**Change Story Content:**
Edit the `storyItems` array in `StorySection.tsx`:

```tsx
const storyItems = [
  {
    year: '1995',
    title: 'Your Title',
    description: 'Your description text',
    image: 'path/to/your/image.jpg',
  },
  // Add more items...
];
```

**Adjust Colors:**
- Section background: `bg-gradient-to-br from-amber-50 to-orange-50`
- Year badge: `bg-orange-600`
- Card shadow and styling in the card div

**Adjust Animation Speed:**
Change the `scrub` value in the ScrollTrigger config:
```tsx
scrub: 1, // Higher = slower, Lower = faster
```

**Card Width:**
Modify the wrapper div width:
```tsx
className="w-[90vw] md:w-[60vw] max-w-4xl"
```

### StoryGallerySection Customization

**Add/Edit Gallery Sections:**
Edit the `gallerySections` array:

```tsx
const gallerySections = [
  {
    title: 'Your Section Title',
    images: [
      'image1.jpg',
      'image2.jpg',
      // Add more images...
    ],
  },
];
```

**Change Large Text:**
Edit the text section at the bottom:
```tsx
<div className="text-[12rem] md:text-[20rem] font-black text-orange-200">
  YOUR TEXT HERE
</div>
```

**Adjust Image Heights:**
```tsx
className="h-[400px] md:h-[600px]"
```

## Switching Between Components

### To use StorySection (Timeline Style):
In `src/pages/Index.tsx`:
```tsx
import { StorySection } from "@/src/components/StorySection";

// In JSX:
<StorySection />
```

### To use StoryGallerySection (Gallery Style):
In `src/pages/Index.tsx`:
```tsx
import { StoryGallerySection } from "@/src/components/StoryGallerySection";

// In JSX:
<StoryGallerySection />
```

## Image Sources

Both components use Unsplash placeholder images. Replace with your actual restaurant images:

1. Restaurant interior photos
2. Signature dishes
3. Chef/staff photos
4. Historical photos of your establishment
5. Ingredient/farm photos

**Recommended Image Sizes:**
- Width: 1200-1600px
- Height: 800-1000px
- Format: WebP or JPG (optimized)
- Aspect ratio: 3:2 or 4:3

## Animation Details

### StorySection
- **Pin Duration:** Calculated based on content width
- **Scroll Type:** Horizontal pan with pinned section
- **Trigger:** Section pins when it reaches the top of viewport
- **End Point:** Unpins after scrolling through all content

### StoryGallerySection
- **Scroll Type:** Horizontal parallax (no pinning)
- **Direction:** Alternates per section (even = left-to-right, odd = right-to-left)
- **Trigger:** Animates while section is in viewport
- **Smooth Factor:** 0.5 scrub for smooth scrolling feel

## Performance Tips

1. **Lazy Loading:** Images use `loading="lazy"` attribute
2. **Optimize Images:** Compress images before uploading
3. **Reduce Items:** Too many items can cause performance issues on mobile
4. **Test on Mobile:** ScrollTrigger can be resource-intensive on older devices

## Troubleshooting

**Animation not working:**
- Check that GSAP and ScrollTrigger are installed
- Verify ScrollTrigger is registered with `gsap.registerPlugin(ScrollTrigger)`
- Check browser console for errors

**Scroll feels jerky:**
- Adjust the `scrub` value (try values between 0.5 and 2)
- Reduce the number of animated elements
- Check if other animations are conflicting

**Images not loading:**
- Verify image URLs are correct
- Check network tab in browser DevTools
- Ensure images are in the correct public folder

**Mobile issues:**
- Test responsive classes are working
- Consider reducing animation complexity on mobile
- Use media queries to disable on very small screens if needed

## Dependencies

Required packages (should already be in package.json):
- `gsap` - Animation library
- `react` - Component framework
- Tailwind CSS - For styling

## Browser Support

- Chrome/Edge: Full support ✓
- Firefox: Full support ✓
- Safari: Full support ✓
- Mobile browsers: Full support ✓ (may be slower on older devices)

## Next Steps

1. Replace placeholder images with actual restaurant photos
2. Update story content with real restaurant history
3. Adjust colors to match brand guidelines
4. Test on various devices and screen sizes
5. Consider adding loading states for images
6. Add accessibility features (ARIA labels, keyboard navigation)
