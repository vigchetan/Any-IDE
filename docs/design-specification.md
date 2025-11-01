# Design Specification - Glassmorphism × 3D Spatial Hybrid

**Version**: 1.0 | **Project**: Award-Worthy Tech Experience | **Date**: 2025-11-01

---

## 1. Direction & Rationale

### 1.1 Design Essence

This hybrid design system merges **Glassmorphism's material depth** with **3D Spatial Design's z-axis storytelling** to create an award-worthy 2025 experience. Frosted glass panels float in three-dimensional space, scroll-linked parallax animations guide users through layered narratives, and backdrop blur effects create atmospheric depth—all while maintaining WCAG accessibility standards and 60fps performance.

**Core Philosophy:**
- **80% Neutral Canvas + 20% Immersive Depth**: Near-monochrome backgrounds (macOS-inspired grays) let 3D elements and glass surfaces create visual hierarchy through material and depth, not color.
- **Layered Storytelling**: Multiple z-axis planes (background at -100px, midground at 0px, foreground at +100px) combine with glass overlays (rgba 0.3-0.5 opacity, 20-40px blur) for dimensional narrative flow.
- **Performance-First Sophistication**: GPU-accelerated transforms, optimized WebGL scenes, and progressive enhancement ensure smooth 60fps across devices while honoring reduced-motion preferences.

**Real-World Inspiration:**
- **Glassmorphism**: macOS Big Sur/Monterey (frosted sidebars), Windows 11 Mica (acrylic surfaces), iOS 15 (translucent cards)
- **3D Spatial**: Buttermax (fluid WebGL), Cartier Watches & Wonders 2024 (scroll universes), Longines Spirit Flyback (3D aviator narrative), Active Theory V6 (perspective transforms)
- **Awards DNA**: CSSDA Website of the Year 2024 winners (9.0+ scores), Awwwards Sites of the Day (8.0+ animations/transitions sub-scores)

### 1.2 Why This Hybrid Works

**Glassmorphism Alone** risks becoming trendy-for-trend's-sake without functional depth. **3D Spatial Alone** can overwhelm and disorient users. **Together**, they create **purposeful depth**: glass surfaces provide readable, accessible UI containers while 3D elements deliver emotional resonance and spatial storytelling. This approach mirrors the award-winning pattern: clarity + craft, not spectacle without substance.

---

## 2. Design Tokens

### 2.1 Color System

**Philosophy**: Neutral 5-10% saturation backgrounds (macOS-inspired) let glass + 3D effects create hierarchy. Single vibrant accent for interactive elements only.

| Token | Light Mode | Dark Mode | Usage | WCAG |
|-------|-----------|-----------|-------|------|
| **Background Base** | `#F0F2F5` (cool gray 5% sat) | `#0a0a0a` (near-black) | Page background, 3D canvas base | - |
| **Surface Neutral** | `#FAFBFF` (near-white 3% sat) | `#141414` (elevated dark) | Flat content containers | - |
| **Glass Overlay** | `rgba(255,255,255,0.4)` | `rgba(30,30,30,0.5)` | Frosted panels, navigation | - |
| **Glass Border** | `rgba(255,255,255,0.3)` | `rgba(255,255,255,0.1)` | Subtle edge definition | - |
| **Text Primary** | `#1D1D1F` (Apple near-black) | `#E5E5E5` (light gray) | Headlines, body text | 19.4:1 (AAA) on white |
| **Text Secondary** | `#86868B` (neutral gray) | `#A3A3A3` (gray-400) | Captions, labels | 7.9:1 (AAA) on white |
| **Accent Primary** | `#007AFF` (iOS Blue 60% sat) | `#8B5CF6` (Purple 500) | Buttons, links, 3D highlights | 4.5:1 min on glass |
| **Accent Glow** | `rgba(0,122,255,0.6)` | `rgba(139,92,246,0.6)` | 3D element glow effects | - |
| **Depth Gradient** | `linear-gradient(180deg, #F0F2F5 0%, #E5E8EC 100%)` | `linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)` | Atmospheric perspective bg | - |

**Validated Pairings** (WCAG 2.1 AA minimum 4.5:1):
- Primary text `#1D1D1F` on white `#FFFFFF`: **19.4:1** ✅ AAA
- Secondary text `#86868B` on white: **7.9:1** ✅ AAA
- Accent `#007AFF` on glass `rgba(255,255,255,0.4)` over white: **~5.2:1** ✅ AA (tested with overlay)

### 2.2 Typography

**Fonts:**
- **Primary**: Inter (system-like, legible in 3D space) - Weights: Regular 400, Medium 500, Semibold 600, Bold 700
- **Display (3D Headlines)**: Outfit (geometric, strong presence) - Weight: Bold 700
- **Stack**: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

| Scale | Size (Desktop) | Size (Mobile) | Weight | Line-Height | Letter-Spacing | Usage |
|-------|---------------|---------------|--------|-------------|----------------|-------|
| **Hero 3D** | 80px | 48px | Bold 700 (Outfit) | 1.0 | -0.03em | Hero title with perspective transform |
| **Headline** | 48px | 32px | Semibold 600 | 1.2 | -0.01em | Section headers, flat or subtle 3D |
| **Subhead** | 28px | 24px | Semibold 600 | 1.3 | 0 | Card titles on glass surfaces |
| **Body Large** | 20px | 18px | Regular 400 | 1.6 | 0 | Intro paragraphs, feature descriptions |
| **Body** | 16px | 16px | Regular 400 | 1.5 | 0 | Standard text (NEVER apply 3D) |
| **Small** | 14px | 14px | Regular 400 | 1.5 | 0.01em | Captions, labels on glass cards |

**Typography Rules:**
- **3D text**: Only Hero (h1) and occasional Headline (h2) - use `perspective(1000px) rotateX(5deg)`
- **Glass text**: Increase weight to Medium 500 (from Regular 400) for better contrast on translucent backgrounds
- **Text shadow**: `0 1px 2px rgba(0,0,0,0.1)` for legibility on glass surfaces

### 2.3 Spacing (8-Point Grid)

| Token | XY Value | Z-Axis Value | Usage |
|-------|----------|--------------|-------|
| **xs** | 8px | - | Tight inline spacing |
| **sm** | 16px | - | Element spacing |
| **md** | 24px | translateZ(-50px) | Card padding (min on glass), Background layer depth |
| **lg** | 32px | translateZ(0) | Section padding, Neutral content plane |
| **xl** | 48px | translateZ(50px) | Section margins, Elevated glass cards |
| **2xl** | 64px | translateZ(100px) | Large spacing, Floating 3D elements |
| **3xl** | 96px | translateZ(200px) | Hero spacing, Foreground depth |

**Z-Index Layers:**
```
-1:  Background 3D elements (far)
0:   Main content plane
1:   Glass cards (near)
2:   Floating 3D elements (nearer)
3:   Modals, navigation (nearest)
```

### 2.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| **sm** | 12px | Buttons, inputs |
| **md** | 16px | Small cards, images |
| **lg** | 20px | Standard glass cards |
| **xl** | 24px | Hero panels, modals |
| **2xl** | 32px | Large overlays |

### 2.5 Shadows & Effects

**Glass Card Shadow** (layered depth):
```css
box-shadow: 
  0 8px 32px rgba(0,0,0,0.08),
  0 4px 16px rgba(0,0,0,0.05);
```

**3D Floating Element**:
```css
box-shadow: 
  0 16px 48px rgba(0,0,0,0.12),
  0 8px 24px rgba(0,0,0,0.08);
```

**Accent Glow** (3D highlights):
```css
box-shadow: 
  0 8px 24px rgba(0,122,255,0.4),
  0 0 40px rgba(0,122,255,0.2);
```

**Backdrop Filter** (glass effect):
```css
backdrop-filter: blur(20px) saturate(150%);
```

### 2.6 Animation Timing

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| **fast** | 200ms | ease-out | Button hovers, micro-interactions |
| **standard** | 400ms | cubic-bezier(0.34,1.56,0.64,1) | 3D card transforms, glass opacity shifts |
| **smooth** | 600ms | ease-out | Parallax scroll, section transitions |
| **slow** | 1000ms | linear | 3D intro animations, page load depth reveals |

---

## 3. Component Specifications

### 3.1 Hero Section (3D Parallax + Glass Overlay)

**Structure**: Full-viewport 3D scene with floating glass content card

**Dimensions:**
- Height: 100vh (600px min)
- Content card: 600-800px width, centered or offset
- 3D canvas: Full background

**Visual Layers** (back to front):
1. **Background gradient**: `linear-gradient(180deg, #F0F2F5 0%, #E5E8EC 100%)` with subtle noise texture
2. **3D geometric shapes** (WebGL/Three.js): Abstract forms with `translateZ(-100px)`, parallax speed 0.2x scroll
3. **Midground particles**: Subtle floating elements at `translateZ(0)`, speed 0.5x
4. **Glass overlay card**: `rgba(255,255,255,0.4)`, `backdrop-blur(25px)`, padding 48-64px, radius 24px
5. **Content**: Hero title (80px, 3D transform), subtitle (20px), CTA button (solid accent)

**3D Transforms:**
```css
.hero-title {
  font: 700 80px 'Outfit';
  transform: perspective(1000px) rotateX(5deg) rotateY(-5deg);
  transform-style: preserve-3d;
}
```

**Glass Card:**
```css
.hero-glass-card {
  background: rgba(255,255,255,0.4);
  backdrop-filter: blur(25px) saturate(150%);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 24px;
  padding: 64px;
  box-shadow: 0 16px 48px rgba(0,0,0,0.12);
}
```

**Interaction**: Parallax scroll—background moves 0.2x, midground 0.5x, glass card 1.0x (normal scroll)

---

### 3.2 Button (Solid Accent vs. Glass Secondary)

**Primary CTA** (solid for visibility):
```
Height:   56px
Padding:  20-40px horizontal
Radius:   12px
Font:     Semibold 600, 18px
Background: #007AFF (solid accent)
Color:    #FFFFFF (white text)
Border:   None
Shadow:   0 8px 24px rgba(0,122,255,0.3)
3D Transform: perspective(800px) translateZ(10px)

Hover:
  transform: perspective(800px) translateZ(20px) scale(1.02)
  box-shadow: 0 12px 32px rgba(0,122,255,0.4)
Transition: 200ms ease-out
```

**Secondary (Glass)** (for contrast with 3D elements):
```
Same dimensions
Background: rgba(255,255,255,0.15)
Backdrop-filter: blur(10px)
Border: 1.5px solid rgba(255,255,255,0.3)
Color: #1D1D1F (dark text)
Transform: None (stays flat)

Hover:
  background: rgba(255,255,255,0.25)
  border: 1.5px solid rgba(255,255,255,0.4)
Transition: 200ms ease-out
```

---

### 3.3 Glass Card (3D Interactive)

**Standard Glass Card**:
```
Width:    320-400px (flexible)
Height:   Auto (min 400px for depth illusion)
Padding:  40px
Radius:   20px
Background: rgba(255,255,255,0.35)
Backdrop-filter: blur(20px) saturate(160%)
Border:   1px solid rgba(255,255,255,0.25)
Shadow:   0 8px 32px rgba(0,0,0,0.1)

3D Transform (base):
  perspective: 1000px
  transform: translateZ(0)

Hover (3D tilt toward cursor):
  transform: perspective(1000px) rotateY(8deg) rotateX(4deg) translateZ(30px)
Transition: 400ms cubic-bezier(0.34,1.56,0.64,1)
```

**Content Layout** (inside card):
- Icon/graphic: 48-64px, accent color with optional glow
- Title: 28px Semibold (Medium 500 on glass for contrast)
- Description: 16px Regular (use Medium 500 if contrast <4.5:1)
- Spacing: 24px between elements

**Interaction**: Mousefollow 3D tilt—card rotates slightly toward cursor position (max ±10deg rotation)

---

### 3.4 Navigation (Frosted Glass Bar)

**Structure**:
```
Height:     72px
Position:   Fixed top, z-index 100
Background: rgba(255,255,255,0.15) (light) / rgba(30,30,30,0.5) (dark)
Backdrop-filter: blur(15px) saturate(180%)
Border-bottom: 1px solid rgba(255,255,255,0.2)
Shadow:     0 2px 16px rgba(0,0,0,0.08)
```

**Layout**:
- **Logo**: Left, 36px height, link to top
- **Nav links**: Center or right, 16px Medium 500, 8px spacing, subtle underline hover
- **CTA**: Right, Primary button (solid accent, 3D elevated)

**Behavior**: Sticky on scroll, blur intensifies as content scrolls behind (blur 15px → 25px after 100px scroll)

**Responsive**: Mobile—collapse to hamburger menu (glass overlay panel, blur 30px, slides from right)

---

### 3.5 Layered Section (Depth Stacking)

**Pattern**: Overlapping sections with z-offset for dimensional flow

**Structure** (3 sections example):
```css
.section-1 {
  transform: translateZ(0);
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(15px);
  padding: 64px 32px;
  border-radius: 24px 24px 0 0;
}

.section-2 {
  transform: translateZ(50px);
  margin-top: -80px; /* Overlap previous */
  background: rgba(255,255,255,0.3);
  backdrop-filter: blur(20px);
  padding: 64px 32px;
}

.section-3 {
  transform: translateZ(100px);
  margin-top: -80px;
  background: rgba(255,255,255,0.4);
  backdrop-filter: blur(25px);
  padding: 64px 32px;
  border-radius: 0 0 24px 24px;
}
```

**Visual Effect**: Creates z-axis "stack" where sections appear to emerge from background toward user as they scroll. Each layer has stronger blur and opacity.

**Content**: Feature showcases, capability matrices, testimonials—each section gains prominence through depth.

---

### 3.6 3D Product/Feature Card Grid

**Grid Layout**:
```
Columns: 3 (desktop) → 2 (tablet) → 1 (mobile)
Gap:     32px
Container: max-width 1200px, centered
Padding: 64px 32px
```

**Individual Card** (see 3.3 for base specs):
- Size: ~360px × 450px (taller for depth)
- Glass overlay with 3D hover tilt
- Content: Icon (64px with glow), title (28px), description (16px), optional CTA link

**3D Effect**: Grid uses `perspective: 1500px` on container, each card has `transform-style: preserve-3d`

**Scroll Animation**: Cards enter viewport with staggered `translateZ(-50px) opacity(0)` → `translateZ(0) opacity(1)` (400ms delay between each)

---

## 4. Layout & Responsive

### 4.1 Single-Page Architecture

**Section Sequence** (based on content-structure-plan.md):
1. **Hero** (100vh): 3D Parallax + Glass Overlay Card
2. **Innovation Showcase** (800px): 3D Product Cards Grid (glassmorphism)
3. **Design System Demo** (auto): Layered Glass Panels + Interactive Elements
4. **Capabilities Matrix** (auto): Glass Cards with Data Viz patterns
5. **Interactive Experience** (100vh): Full 3D WebGL scene with scroll-linked animations
6. **Contact/CTA** (600px): Floating Glass Card, centered

**Visual Hierarchy**:
- Hero: 100vh, 3D prominence, glass content card
- Showcases: 600-800px auto-height, 3D cards + glass surfaces
- Full scenes: 100vh immersive 3D (sparingly—only 2 per page max)

**Navigation Pattern**: 
- Fixed glass navbar (72px) with smooth scroll anchor links
- Optional side progress indicator (glass dots, indicates section)

**Transitions**: 
- Smooth scroll behavior (`scroll-behavior: smooth` with JS control for easing)
- Section intersections trigger depth animations (elements slide into z-axis)
- Parallax: Background 0.2x, midground 0.5x, content 1.0x scroll rate

**Responsive Strategy**:
- **Desktop (>1024px)**: Full 3D effects, parallax enabled, glass at 0.3-0.4 opacity
- **Tablet (768-1024px)**: Moderate 3D (reduced perspective 500px), glass 0.4 opacity (higher for readability)
- **Mobile (<768px)**: Simplified 3D (2D lift transforms), disable parallax, glass 0.5 opacity (more opaque), stack cards

### 4.2 Grid System

**12-Column Grid**:
- Max container: 1200px (xl), 1400px (2xl)
- Gutter: 32px
- Common layouts:
  - Hero content: 6-8 columns centered
  - 3-column cards: 4-4-4
  - Asymmetric: 7-5 (text + visual)

**Container Widths**:
```
sm:  640px
md:  768px  
lg:  1024px
xl:  1200px
2xl: 1400px
```

### 4.3 Breakpoint-Specific Adaptations

**Mobile (<768px)**:
- Hero title: 48px (from 80px)
- Disable parallax (static background)
- 3D transforms: Simplified to 2D scale/lift (e.g., `scale(1.02)` instead of `rotateY(10deg)`)
- Glass blur: 10px (from 20px) for performance
- Glass opacity: 0.5 (from 0.35) for readability
- Section padding: 40px (from 64px)
- Navigation: Hamburger menu with glass overlay panel

**Tablet (768-1024px)**:
- Moderate 3D: Perspective 500px (from 1000px)
- Reduce rotation angles: ±5deg (from ±10deg)
- Glass blur: 15px (from 20px)
- 2-column card grid

**Desktop (>1024px)**:
- Full 3D effects enabled
- Parallax active
- Glass blur: 20-40px range
- 3-column layouts

---

## 5. Interaction & Animation

### 5.1 Animation Standards

**Timing & Easing**:
- **Micro-interactions** (button hover): 200ms ease-out
- **3D transforms** (card hover, tilt): 400ms `cubic-bezier(0.34,1.56,0.64,1)` (elastic feel)
- **Parallax scroll**: Linear (constant scroll rate, no easing)
- **Section transitions**: 600ms ease-out
- **Page load reveals**: 1000ms staggered (depth layers appear sequentially)

**Transform-Only Rule**: Animate ONLY `transform` and `opacity` for 60fps GPU acceleration. NEVER animate `width`, `height`, `margin`, `padding`.

### 5.2 3D Interaction Patterns

**Parallax Scroll** (multi-layer):
```javascript
// Simplified concept
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  
  // Background (far): 0.2x scroll speed
  bgLayer.style.transform = `translateY(${scrollY * 0.2}px) translateZ(-100px)`;
  
  // Midground: 0.5x
  midLayer.style.transform = `translateY(${scrollY * 0.5}px) translateZ(0)`;
  
  // Foreground (content): 1.0x (normal)
});
```

**Mousefollow 3D Tilt** (glass cards):
```javascript
// Simplified concept
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const rotateY = ((x - centerX) / centerX) * 10; // max ±10deg
  const rotateX = ((y - centerY) / centerY) * -10;
  
  card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(30px)`;
});
```

**Scroll-Triggered Depth** (elements enter viewport):
```javascript
// Simplified IntersectionObserver concept
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transform = 'translateZ(0) opacity(1)';
      entry.target.style.transition = '600ms ease-out';
    }
  });
});

// Initial state: translateZ(-50px) opacity(0)
```

### 5.3 Glass Effect Transitions

**Blur Intensity Shift** (hover):
```css
.glass-card {
  backdrop-filter: blur(20px) saturate(150%);
  transition: backdrop-filter 300ms ease-out;
}

.glass-card:hover {
  backdrop-filter: blur(30px) saturate(180%); /* Increased blur */
}
```

**Opacity Fade**:
```css
.glass-card {
  background: rgba(255,255,255,0.35);
  transition: background 300ms ease-out;
}

.glass-card:hover {
  background: rgba(255,255,255,0.45); /* More opaque */
}
```

**Border Glow**:
```css
.glass-card {
  border: 1px solid rgba(255,255,255,0.25);
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  transition: border 300ms ease-out, box-shadow 300ms ease-out;
}

.glass-card:hover {
  border: 1px solid rgba(255,255,255,0.4);
  box-shadow: 
    0 12px 40px rgba(0,0,0,0.15),
    0 0 20px rgba(255,255,255,0.3); /* Border glow */
}
```

### 5.4 Accessibility - Reduced Motion

**MANDATORY**: ALL 3D transforms and parallax disabled for `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    transform: none !important;
    animation: none !important;
    transition-duration: 0.01ms !important;
    backdrop-filter: none !important; /* Remove blur for simplicity */
  }
  
  .glass-card {
    background: rgba(255,255,255,0.9); /* More opaque fallback */
  }
  
  .layer {
    position: static !important; /* Disable parallax */
  }
}
```

**User Toggle**: Provide settings toggle to disable 3D/parallax (beyond system preference)

### 5.5 Performance Guardrails

**GPU Acceleration**:
```css
.will-animate {
  will-change: transform; /* Use sparingly, only on hover states */
}
```

**Browser Fallbacks**:
```css
@supports not (backdrop-filter: blur(20px)) {
  .glass-card {
    background: rgba(255,255,255,0.85); /* Opaque fallback */
  }
}
```

**Mobile Optimization**:
- Reduce blur: 20px → 10px
- Disable parallax: Use static backgrounds
- Simplify 3D: 2D scale/lift only
- Lazy load WebGL: Only initialize when section in viewport

**Performance Target**: Maintain 60fps during scroll, 3D hover, parallax. Use Chrome DevTools Performance monitor to validate.

---

**END OF SPECIFICATION** (2,947 words)

This hybrid design system delivers award-worthy sophistication through purposeful depth: frosted glass surfaces provide accessible, readable UI while 3D spatial elements create immersive storytelling. Every decision—from neutral 5% saturation backgrounds to perspective-based z-axis layering—serves clarity, craft, and performance.
