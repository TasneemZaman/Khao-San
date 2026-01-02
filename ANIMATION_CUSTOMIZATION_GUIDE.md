# Quick Animation Customization Guide

## Common Tweaks You Might Want to Make

### 🎨 Change Animation Speed

**Location:** Any component file (e.g., `HeroSection.tsx`)

**Find this:**
```typescript
gsap.from(element, {
  opacity: 0,
  y: 100,
  duration: 1.2,  // ← This controls speed
  ease: "back.out(1.7)",
});
```

**Change `duration`:**
- `0.5` = Faster
- `1.2` = Default
- `2.0` = Slower

### 🔄 Adjust Parallax Speed

**Location:** `LocationSection.tsx` or `HeroSection.tsx`

**Find this:**
```typescript
gsap.to(element, {
  y: 150,  // ← Change this number
  scrollTrigger: {
    scrub: 1,  // ← Lower = faster, Higher = slower
  },
});
```

**Parallax strength:**
- `y: 50` = Subtle movement
- `y: 150` = Default
- `y: 300` = Dramatic movement

### 🧲 Magnetic Effect Strength

**Location:** `LocationSection.tsx`

**Find this:**
```typescript
const x = (e.clientX - rect.left - rect.width / 2) * 0.1;  // ← This multiplier
const y = (e.clientY - rect.top - rect.height / 2) * 0.1;  // ← This multiplier
```

**Strength:**
- `* 0.05` = Subtle
- `* 0.1` = Default
- `* 0.3` = Strong

### 🎯 Change When Animations Trigger

**Location:** Any ScrollTrigger configuration

**Find this:**
```typescript
scrollTrigger: {
  trigger: element,
  start: "top 80%",  // ← When to start
  toggleActions: "play none none reverse",
}
```

**Start positions:**
- `"top 90%"` = Trigger earlier
- `"top 80%"` = Default
- `"top 50%"` = Trigger later (in middle of viewport)

### 💫 Disable Custom Cursor

**Location:** `app/globals.css`

**Find and comment out:**
```css
@media (min-width: 768px) {
  * {
    cursor: none !important;  /* ← Comment this out */
  }
}
```

Or delete the `<SmoothScroll>` wrapper in `app/page.tsx`.

### ⚡ Disable Page Transition

**Location:** `app/page.tsx`

**Remove this line:**
```typescript
<PageTransition />  // ← Delete or comment out
```

### 🎴 Change Card Flip Direction

**Location:** `MenuSection.tsx`

**Find this:**
```typescript
gsap.from(card, {
  rotationY: -90,  // ← Change to 90 for opposite direction
  // or rotationX: -90 for vertical flip
});
```

**Options:**
- `rotationY: -90` = Flip from left
- `rotationY: 90` = Flip from right
- `rotationX: -90` = Flip from top
- `rotationX: 90` = Flip from bottom

### 📝 Change Text Animation Style

**Location:** `AboutSection.tsx`

**Current:** Character-by-character

**Change to word-by-word:**
```typescript
// Instead of wrapChars(), use:
const words = text.split(" ").map((word, i) => (
  <span key={i} className="word inline-block mr-2">{word}</span>
));

gsap.from(".word", {
  opacity: 0,
  y: 20,
  stagger: 0.1,  // ← Adjust for speed
});
```

### 🌊 Adjust Floating Animation

**Location:** `LocationSection.tsx`

**Find this:**
```typescript
gsap.to(icon, {
  y: -10,  // ← Float distance
  duration: 2,  // ← Speed
  repeat: -1,
  yoyo: true,
});
```

**Customize:**
- `y: -5` = Subtle float
- `y: -20` = Dramatic float
- `duration: 1` = Fast
- `duration: 3` = Slow

### 🎨 Change Animation Easing

**Location:** Any GSAP animation

**Common easings:**
```typescript
ease: "power2.out"      // Smooth deceleration
ease: "power3.out"      // Stronger deceleration
ease: "back.out(1.7)"   // Bounce back effect
ease: "elastic.out"     // Elastic bounce
ease: "bounce.out"      // Bouncy
ease: "sine.inOut"      // Gentle ease
```

**Preview easings:** https://greensock.com/ease-visualizer/

### 🔄 Stagger Timing

**Location:** Any component with multiple elements

**Find this:**
```typescript
gsap.from(elements, {
  opacity: 0,
  stagger: 0.1,  // ← Time between each element
});
```

**Timing:**
- `0.05` = Quick succession
- `0.1` = Default
- `0.3` = Slow reveal

### 📱 Disable Animations on Mobile

**Add this check:**
```typescript
useEffect(() => {
  // Only animate on desktop
  if (window.innerWidth < 768) return;
  
  const ctx = gsap.context(() => {
    // Your animations here
  });
  
  return () => ctx.revert();
}, []);
```

## 🎯 Quick Disable/Enable

### Disable All Scroll Animations

**Location:** Each component

**Comment out the entire `useEffect` block:**
```typescript
// useEffect(() => {
//   const ctx = gsap.context(() => {
//     // animations
//   });
//   return () => ctx.revert();
// }, []);
```

### Disable Just Hover Effects

**Location:** Component files

**Comment out event listeners:**
```typescript
// element.addEventListener("mouseenter", onMouseEnter);
// element.addEventListener("mouseleave", onMouseLeave);
```

## 🎨 Color Customization

### Change Glow Colors

**Location:** `globals.css`

```css
.glow {
  box-shadow: 0 0 20px rgba(234, 88, 12, 0.4);
  /*                    ↑ Your color in RGB   */
}
```

## 📊 Performance Tips

### If animations are laggy:

1. **Reduce parallax scrub:**
   ```typescript
   scrub: 2  // Instead of scrub: 1
   ```

2. **Simplify mobile animations:**
   ```typescript
   if (window.innerWidth < 768) {
     // Use simpler animations
     gsap.from(element, { opacity: 0, duration: 0.5 });
   } else {
     // Complex desktop animations
   }
   ```

3. **Reduce stagger count:**
   ```typescript
   stagger: 0.2  // Instead of 0.05
   ```

## 🔧 Debugging

### Animation not working?

1. **Check console** for errors
2. **Verify ref is attached:**
   ```typescript
   console.log(elementRef.current); // Should not be null
   ```

3. **Test without ScrollTrigger:**
   ```typescript
   // Remove scrollTrigger temporarily
   gsap.from(element, {
     opacity: 0,
     y: 50,
     // scrollTrigger: { ... }  ← Comment out
   });
   ```

## 💡 Need Help?

Check the full documentation in:
- `GSAP_ANIMATIONS.md` - Complete guide
- `GSAP_IMPLEMENTATION_SUMMARY.md` - Overview

Or visit:
- [GSAP Forums](https://greensock.com/forums/)
- [GSAP Documentation](https://greensock.com/docs/)
