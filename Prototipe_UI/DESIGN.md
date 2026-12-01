---
name: Vendimia & Cordillera
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede9'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#544343'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#867273'
  outline-variant: '#d9c1c1'
  surface-tint: '#93474d'
  primary: '#2a0006'
  on-primary: '#ffffff'
  primary-container: '#4a0e17'
  on-primary-container: '#ca7379'
  inverse-primary: '#ffb3b6'
  secondary: '#904d00'
  on-secondary: '#ffffff'
  secondary-container: '#fe932c'
  on-secondary-container: '#663500'
  tertiary: '#071302'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b2912'
  on-tertiary-container: '#819272'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdada'
  primary-fixed-dim: '#ffb3b6'
  on-primary-fixed: '#3d040e'
  on-primary-fixed-variant: '#763037'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77d'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#d6e8c5'
  tertiary-fixed-dim: '#bbccaa'
  on-tertiary-fixed: '#121f09'
  on-tertiary-fixed-variant: '#3c4b31'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
typography:
  headline-xl:
    fontFamily: Newsreader
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 46px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Newsreader
    fontSize: 30px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Newsreader
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style

The design system embodies the sensory wealth, warmth, and slow-paced sophistication of Mendoza, Argentina. It merges the rustic authenticity of foothills and clay soils with the refined elegance of high-altitude viticulture. 

The aesthetic is grounded in **warm modernism**:
- **Personality:** Hospitable, grounded, sun-drenched, cultured, and evocative.
- **Target Audience:** Independent travelers, wine enthusiasts, outdoor seekers, and cultural tourists navigating itineraries on handheld devices under bright daylight conditions.
- **Emotional Response:** Inspires relaxed anticipation, appetite, warmth, and effortless discovery.
- **Visual Direction:** Generous touch targets, creamy matte paper-like planes, nuanced organic curves, and rich tactile depth. Surfaces prioritize photography of landscape, clay, vine leaves, and cellars over artificial embellishment.

## Colors

The color palette translates the natural landscape of Mendoza into functional chromatic roles:

- **Primary (`#4A0E17` — Malbec Profundo):** A concentrated, dark red wine tone used for prominent calls-to-action, structural typography, selected active states, and key navigational headers.
- **Secondary (`#D97706` — Sol Mendocino):** A rich, luminous amber-gold evoking late afternoon sun over the vineyards. Used for accents, badges, rating stars, price highlights, and warm interactive signifiers.
- **Tertiary (`#5F6F52` — Pámpano & Olivo):** A dusty, earthy olive green capturing vine foliage and olive groves. Used for environmental tags, agricultural/outdoor indicators, secondary chips, and informational callouts.
- **Neutral Surface (`#FAF7F2` — Blanco Marfil / Arcilla Clara):** A soft, warm parchment base that prevents high-contrast screen fatigue in direct outdoor sunlight.
- **Supporting Tones:** Warm terracotta (`#A3432B`) for alerts/notices, deep vine bark (`#1E1614`) for primary body text to preserve high legibility, and muted clay borders (`#E7DFD5`) for gentle structural dividers.

## Typography

The typographic pairing balances literary elegance with razor-sharp mobile legibility:

- **Display & Headlines (Newsreader):** Brings editorial presence, heritage, and cellar-book craftsmanship. Selected optical weights ensure optical balance on mobile screens without hairline breakage. Use italic variants sparingly for terroir terms, region names (e.g., *Valle de Uco*, *Luján de Cuyo*), or wine notes.
- **Body & Interface Elements (Plus Jakarta Sans):** A friendly, geometric grotesque with generous counter-spaces, ensuring comfortable reading when browsing tasting menus, transport times, and booking forms.
- **Hierarchy Rules:** 
  - Never set all-caps in Newsreader.
  - Reserve uppercase exclusively for micro-labels and category chips set in `label-sm` or `label-md` with tracking.
  - Keep narrative descriptions to `body-md` with strong line-height ratios (1.45–1.55) to enhance readability while walking or in high glare.

## Layout & Spacing

Designed mobile-first with an ergonomic 4-column layout on compact screens that gently expands to a structured 8-column canvas on tablet devices.

- **Mobile Canvas (360px – 599px):** 4-column fluid grid, `1rem` outer margins, `1rem` gutters. Touch targets maintain a minimum vertical clearance of `48px`.
- **Horizontal Carousels & Rails:** For cards and categories, rails bleed to the right edge with `1rem` inner padding and standard trailing snap points, revealing peek previews of subsequent cards.
- **Rhythm & Padding:**
  - `space-xs` (4px) and `space-sm` (8px): Icon-to-text gaps, badge padding, sub-metadata clustering.
  - `space-md` (16px): Internal card container padding, list item separation, input field heights.
  - `space-lg` (24px): Inter-section grouping, card stack margins.
  - `space-xl` (36px): Semantic narrative transitions, separating itinerary days or bodega districts.

## Elevation & Depth

Visual hierarchy uses **tonal paper layering** backed by subtle, sun-warmed ambient shadows instead of sharp synthetic drops:

- **Base Layer (L0):** Canvas background (`#FAF7F2`).
- **Surface Layer (L1):** Standard cards and interactive containers set in pure white (`#FFFFFF`) or light bone (`#F5EFE6`), framed with a hairline border (`1px solid #E7DFD5`).
- **Elevated Modals & Sticky Bars (L2):** Bottom navigation sheets, sticky booking bars, and floating filter triggers receive a warm ambient shadow:
  - `box-shadow: 0 8px 24px -4px rgba(74, 14, 23, 0.08), 0 2px 6px -1px rgba(74, 14, 23, 0.04);`
- **Active / Pressed State:** Subtle downward scale (`0.98`) with reduced shadow, giving the physical feedback of pressing thick, letterpress paper.
- **Glass & Frosting:** Applied strictly to sticky mobile navigation overlays and photo scrims using `backdrop-filter: blur(12px)` over `rgba(250, 247, 242, 0.85)`.

## Shapes

The geometry uses balanced radius curvature (`level 2`), reflecting the smooth arcs of wine barrels, clay amphorae, and river stones from the Mendoza riverbed:

- **Standard Containers & Cards:** `0.75rem` to `1rem` (rounded-lg) for structural softness without appearing cartoonish.
- **Buttons & Filter Chips:** Full-pill execution (`9999px`) for quick tactile thumb acquisition.
- **Image Treatments:** Cards feature rounded top corners (`1rem`) that blend cleanly into content footers, or uniform `0.75rem` corners for thumbnail previews.

## Components

### 1. Activity & Winery Cards
- **Structure:** Vertical mobile cards with a 4:3 or 16:9 photography header.
- **Image Scrim:** Gentle gradient overlay (`rgba(30, 22, 20, 0) 60%` to `rgba(30, 22, 20, 0.6) 100%`) hosting the region badge (*"Agrelo"*, *"Valle de Uco"*) in top-left and bookmark button in top-right.
- **Body Content:** Includes category label (`label-sm`, Tertiary Olive), title in Newsreader (`headline-sm`, Malbec Profundo), dynamic rating score with sun gold icon, duration, and price tag (`label-lg`).
- **Action Strip:** Direct call-to-action button or whole-card touch target with instant tap state.

### 2. Horizontal Filter Rails (Chips)
- **Default State:** Oval pill container, cream background, `1px solid #E7DFD5`, text in `body-sm` (`#1E1614`).
- **Active State:** Solid Malbec (`#4A0E17`) fill, white text, zero border, faint warm glow shadow.
- **Icon Attachment:** Wine glass, mountain peak, bicycle, fork/knife, sun glyphs aligned leading left.

### 3. Buttons & CTAs
- **Primary:** Deep Malbec fill (`#4A0E17`), ivory text (`#FAF7F2`), pill radius, height `48px`, font `label-lg`.
- **Secondary:** Warm Terracotta or Sun Gold tint (`#FEF3C7` background with `#B45309` text).
- **Outlined:** `1.5px solid #4A0E17`, transparent fill, Malbec text.

### 4. Date & Category Tags
- **Micro-Badges:** Pill-shaped tags with `0.25rem` vertical and `0.65rem` horizontal padding.
- **Palette Pairing:** Olive Pámpano for nature/harvest tags, Malbec for tastings/enology, Sun Gold for seasonal festivals/sunsets.

### 5. Input Fields & Search Bars
- **Surface:** `#FFFFFF` fill with `1px solid #E7DFD5` border, height `52px` for comfortable thumb interaction.
- **Focus State:** `1.5px solid #D97706` with subtle gold ring blur.
- **Leading Element:** Search magnifying glass or calendar icon rendered in warm slate/vineyard gray.

### 6. Sticky Booking & Detail Bar
- Affixed to the mobile viewport bottom: white base, top hairline divider (`#E7DFD5`), left-aligned price breakout (`"Desde $..."`), and right-aligned prominent Malbec booking CTA.