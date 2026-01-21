# Font Usage Guidelines

## Primary Typefaces

### Good Brush
**Font Family:** `font-headline`  
**Usage:**
- Main headlines (h1, h2)
- Hero section titles
- Section headings
- Major page titles

**Examples:** "KHAO SAN", "Our Story", "Menu", "Gift The Thai Experience"

---

### Camera Obscura
**Font Family:** `font-alt-headline`  
**Usage:**
- Alternative headlines
- Food item titles
- Menu item names
- Subsection headings
- Price displays

**Examples:** Menu dish names, contact info headings, milestone years

---

### Bellavoir Delight
**Font Family:** `font-cursive`  
**Usage:**
- Cursive subtitles
- Emphasized words in body text
- Taglines and special callouts
- Category descriptions

**Examples:** "authentic Thai", "humble start", descriptive subtitles

---

### Aeroport
**Font Family:** `font-body`  
**Usage:**
- Body text and paragraphs
- Descriptive text
- Small prints
- Navigation links
- Buttons text
- Footer text
- All other general text

**Examples:** Main content, descriptions, contact details, labels

---

## Implementation Notes

### Font Files
The following font files are included in `/public/fonts/`:
- Good Brush: `Good Brush.woff`, `Good Brush.ttf`
- Camera Obscura: `CameraObscuraDEMO.otf`
- Bellavoir Delight: `BellavoirDelight_PERSONAL_USE_ONLY.otf`
- Aeroport: Multiple weights (`Aeroport-regular-trial.otf`, `Aeroport-medium-trial.otf`, `Aeroport-bold-trial.otf`, `Aeroport-light-trial.otf`)

### Tailwind Classes
Use these utility classes throughout your components:
- `font-headline` - Good Brush (main headlines)
- `font-alt-headline` - Camera Obscura (alternative headlines, food titles)
- `font-cursive` - Bellavoir Delight (cursive subtitles)
- `font-body` - Aeroport (body text, default)

### CSS Configuration
Font faces are declared in `app/globals.css` with proper font-display: swap for performance.

### Default Body Font
The body element automatically uses Aeroport as the default font family.
