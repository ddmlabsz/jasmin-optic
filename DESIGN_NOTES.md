# 🇫🇷 Jasmine Optique - French Luxury Design

*Inspired by the elegance of Cartier and the sophistication of Gucci*

## 🎨 Color Palette

### Primary Colors
- **Sage Green** (#7D8467): The signature color - sophisticated, natural, timeless
- **Warm Taupe** (#9C9893): Elegant neutral, luxury undertone
- **White**: Clean, pure backdrop for luxury presentation

### Usage Philosophy
> "Less is more" - Each color is used intentionally, creating breathing room and sophistication.

## 🖋️ Typography

### Fonts
- **Playfair Display** (Serif): Headlines, elegant statements
  - Light weight (300) for refined luxury
  - Used for "JASMINE" brand name and hero title
  
- **Inter** (Sans-Serif): Body text, navigation
  - Light weight for readability without heaviness
  - Clean, modern, approachable

### Type Scale
- Navigation: Small, tracked-out (letter-spacing: wide)
- Headlines: Large but light, creating impact through size, not weight
- Body: Medium-sized, light weight, generous line-height

## 🎭 Design Principles

### 1. **Understated Luxury**
- No loud colors or heavy fonts
- Elegance through restraint
- Quality over quantity

### 2. **Breathing Room**
- Generous padding and margins
- Content doesn't compete for attention
- White space as a design element

### 3. **Subtle Animation**
- Smooth, refined transitions (cubic-bezier easing)
- Nothing jarring or fast
- Animations enhance, never distract

### 4. **French Touch**
- French language throughout ("Lunettes de Soleil", "Sur Mesure")
- "La Maison" instead of "About Us"
- Cultural references to craftsmanship and tradition

## 🏗️ Component Architecture

### Navbar
**Characteristics:**
- Fixed position, transparent initially
- Becomes frosted glass on scroll (backdrop-blur)
- Minimal icon set (Search, Account, Bag)
- Hover states: subtle underline animation
- Mobile: Clean slide-out menu

**Key Features:**
- Logo: Icon + Wordmark (both subtle)
- Center-aligned navigation (desktop)
- Badge counter on shopping bag
- Smooth entrance animation (slides from top)

### Hero Section
**Layout:**
- Full viewport height
- Two-column grid (content left, visual right)
- Decorative gradient blobs (blur-3xl, low opacity)
- Floating badge: "Collection Printemps 2025"

**Typography Hierarchy:**
1. Badge (small, uppercase, tracked)
2. Main headline (huge, light, with italic accent)
3. Subtitle (medium, light, generous line-height)
4. CTAs (two buttons: primary sage, secondary outline)

**Visual Elements:**
- Animated gradient background
- Floating decorative circles
- Placeholder for eyewear showcase
- Stats bar (200+ Models, 15 Years, 100% Artisanal)
- Scroll indicator with animated line

**Animations:**
- Staggered entrance (each element delays slightly)
- Floating motion for visual elements
- Hover states on buttons (scale 1.02)
- Smooth fade-ins with Y-axis movement

### Footer
**Structure:**
- Brand column (logo, description, social icons)
- Three link columns (Collection, La Maison, Assistance)
- Newsletter signup (centered, prominent)
- Bottom bar (copyright, legal links)

**Style:**
- Light sage background (sage-50/30)
- French terminology throughout
- Social icons: outline circles with hover fill
- Newsletter input: minimal border, clean

## 🎬 Animation Philosophy

### Timing
- Duration: 0.6-1.2 seconds (never rushed)
- Easing: `[0.22, 1, 0.36, 1]` (custom cubic-bezier)
- Delay: Staggered by 0.1-0.2s for sequential elements

### Types
1. **Entrance**: opacity 0 → 1, y -50 → 0
2. **Hover**: scale 1 → 1.02 or 1.1 (subtle)
3. **Scroll**: fixed navbar changes on scroll
4. **Continuous**: floating elements with infinite loop

### Implementation
- Framer Motion for all animations
- `initial`, `animate`, `transition` pattern
- `whileHover` and `whileTap` for interactions
- `AnimatePresence` for mount/unmount

## 📐 Spacing System

### Container
- Max-width: container (Tailwind default ~1280px)
- Padding: 4 (mobile), 6 (tablet), 8 (desktop)

### Sections
- Vertical padding: py-16 (mobile), py-24 (desktop)
- Internal gaps: gap-8 to gap-16

### Elements
- Small gaps: gap-2 to gap-4 (icons, inline elements)
- Medium gaps: gap-6 to gap-8 (cards, grid items)
- Large gaps: gap-12 to gap-16 (major sections)

## 🎯 User Experience

### Navigation Flow
- Transparent navbar → user sees full hero immediately
- On scroll → navbar solidifies (context)
- Hover states → clear affordance
- Mobile menu → slide out, doesn't cover logo

### Visual Hierarchy
1. Hero headline (most prominent)
2. Primary CTA button (sage green)
3. Supporting text and secondary CTA
4. Stats and scroll indicator

### Accessibility
- All interactive elements have aria-labels
- Semantic HTML (nav, main, footer, section)
- Keyboard-navigable
- Color contrast meets WCAG AA

## 🌐 Responsive Design

### Breakpoints
- Mobile: default
- Tablet: sm (640px), md (768px)
- Desktop: lg (1024px), xl (1280px)

### Hero Adaptations
- Mobile: Single column, image hidden
- Desktop: Two columns, visual showcase visible
- Font sizes scale: 5xl → 6xl → 7xl

### Navbar Adaptations
- Mobile: Hamburger menu, essential icons only
- Desktop: Full navigation, all icons visible

## 🎨 Color Psychology

### Sage Green (#7D8467)
- Represents: Nature, quality, timelessness
- Associations: Luxury, craftsmanship, authenticity
- Used for: Primary actions, accents, brand identity

### Warm Taupe (#9C9893)
- Represents: Sophistication, neutrality, elegance
- Associations: Premium quality, refined taste
- Used for: Text, subtle backgrounds, borders

### White
- Represents: Purity, space, luxury
- Associations: High-end retail, minimalism
- Used for: Backgrounds, breathing room

## 🏆 Luxury Design Checklist

✅ Light font weights throughout
✅ Generous white space
✅ Subtle color palette
✅ Smooth, refined animations
✅ French language and cultural references
✅ High-quality typography (Google Fonts)
✅ Minimal but impactful iconography
✅ Frosted glass effects (backdrop-blur)
✅ Hover states that enhance, not distract
✅ Mobile-first responsive design
✅ Attention to micro-interactions
✅ Clear visual hierarchy
✅ Accessible color contrast
✅ Semantic HTML structure
✅ Performance-optimized (Framer Motion)

## 💎 Key Differentiators

### vs. E-commerce
- More editorial, less transactional
- Focus on story and craft, not just products
- Generous space, not crowded

### vs. Luxury Fashion
- Simplified (eyewear is the hero)
- More restrained palette
- Focus on product quality, not brand imagery

### French Luxury Approach
- "L'Art de la Vision" - art language
- "Sur Mesure" - bespoke offering
- "La Maison" - house/heritage reference
- Craftsmanship emphasis (15 years, 100% artisanal)

## 🎬 Next Steps for Enhancement

### Content
- [ ] Professional eyewear photography
- [ ] Lifestyle shots (editorial style)
- [ ] Video hero background option
- [ ] Product showcase section

### Features
- [ ] Product quick-view
- [ ] Virtual try-on
- [ ] Size guide overlay
- [ ] Wishlist functionality

### Polish
- [ ] Custom cursor on desktop
- [ ] Parallax scrolling effects
- [ ] Page transition animations
- [ ] Loading state (logo animation)

---

*Designed with the elegance of Parisian ateliers and the precision of Swiss craftsmen.*

**Jasmine Optique** - Where Vision Becomes Art

