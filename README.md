# Khao San Restaurant - Next.js with GSAP

This is a modern restaurant website built with Next.js 14, React, TypeScript, Tailwind CSS, and GSAP animations.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Professional-grade animation library
- **Framer Motion** - React animation library
- **Shadcn/ui** - Beautiful, accessible UI components
- **React Query** - Data fetching and caching

## Getting Started

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
bun install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build the application for production:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm start
```

## Project Structure

- `app/` - Next.js App Router pages and layouts
- `components/` - Reusable React components
- `lib/` - Utility functions and GSAP helpers
- `src/` - Source files including assets
- `public/` - Static files

## Using GSAP

Import GSAP hooks from `lib/gsap.ts`:

```tsx
"use client";

import { useFadeIn, useScrollAnimation } from "@/lib/gsap";

export function MyComponent() {
  const fadeRef = useFadeIn<HTMLDivElement>(1, 0.2);
  
  return <div ref={fadeRef}>Animates on mount</div>;
}
```

## Migration Notes

This project was migrated from Vite to Next.js. Key changes:

1. React Router → Next.js App Router
2. `<Link to="">` → `<Link href="">`
3. `<img>` → `<Image>` for optimization
4. Client components need `"use client"` directive

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://greensock.com/docs/)
