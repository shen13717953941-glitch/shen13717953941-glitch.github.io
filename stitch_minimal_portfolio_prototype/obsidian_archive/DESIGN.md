---
name: Obsidian Archive
colors:
  surface: '#161219'
  surface-dim: '#161219'
  surface-bright: '#3d3740'
  surface-container-lowest: '#110c14'
  surface-container-low: '#1f1a22'
  surface-container: '#231e26'
  surface-container-high: '#2d2831'
  surface-container-highest: '#38333c'
  on-surface: '#e9dfeb'
  on-surface-variant: '#cfc2d4'
  inverse-surface: '#e9dfeb'
  inverse-on-surface: '#342e37'
  outline: '#988d9e'
  outline-variant: '#4c4452'
  surface-tint: '#dfb7ff'
  primary: '#dfb7ff'
  on-primary: '#4a007f'
  primary-container: '#6b21a8'
  on-primary-container: '#d7a8ff'
  inverse-primary: '#803abd'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#faba72'
  on-tertiary: '#482900'
  tertiary-container: '#6d4100'
  on-tertiary-container: '#eeaf68'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f1dbff'
  primary-fixed-dim: '#dfb7ff'
  on-primary-fixed: '#2d0050'
  on-primary-fixed-variant: '#661aa3'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffddbb'
  tertiary-fixed-dim: '#faba72'
  on-tertiary-fixed: '#2b1700'
  on-tertiary-fixed-variant: '#673d00'
  background: '#161219'
  on-background: '#e9dfeb'
  surface-variant: '#38333c'
typography:
  display:
    fontFamily: Metropolis
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Metropolis
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Metropolis
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Metropolis
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.7'
    letterSpacing: 0em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.7'
    letterSpacing: 0em
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
  mono-ui:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.0'
    letterSpacing: 0em
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 24px
  margin: 40px
  max-width: 1200px
---

## Brand & Style

The design system is built on a foundation of **Strict Minimalism** and **Editorial Authority**. It is designed for a professional portfolio that emphasizes work over personality, using a "gallery" approach where the interface recedes to let the content lead. The aesthetic is "Enterprise Noir"—serious, precise, and uncompromising.

The emotional response should be one of quiet confidence and technical mastery. By removing all decorative flourishes like shadows and rounded corners, the system relies entirely on rhythm, typography, and mathematical spacing to create a sense of premium quality.

**Key Principles:**
- **Zero Gravity:** No shadows or faux-depth. Everything exists on flat, interlocking planes.
- **Atmospheric Contrast:** High-contrast text against deep, near-black surfaces to ensure maximum legibility and focus.
- **Architectural Layout:** Use of borders and whitespace as structural elements rather than mere containers.

## Colors

This design system utilizes a restricted, monochromatic-first palette with a deep violet accent to signal interactivity and focus. 

- **Background & Surface:** The core of the UI is `#0A0A0A`. Surfaces (`#111111`) are used sparingly to define content blocks or "drawers" against the deep background.
- **Typography:** Primary information is pure white for maximum "pop," while secondary information uses a muted grey to manage visual hierarchy.
- **Accents:** Royal Purple (`#6B21A8`) is the "State" color for active or selected elements. Bright Purple (`#A855F7`) is reserved for critical highlights and hover transitions to provide a subtle glow effect without using glows.
- **Dividers:** All borders and dividers use `#1F1F1F`, creating a "wireframe" feel that is visible but non-distracting.

## Typography

The typographic strategy balances the heavy, geometric weight of **Metropolis** for impact and the refined, contemporary clarity of **Hanken Grotesk** for long-form reading.

- **Headlines:** Use tight tracking and heavy weights. Large display text should feel like a block of granite—solid and immovable.
- **Body Text:** Prioritize breathability. A line height of 1.7 ensures that dense technical descriptions remain readable against the dark background.
- **Labels:** Always uppercase with wide tracking (15%). These are used for categories, timestamps, and metadata.
- **Utility:** For technical data or code snippets, Geist is introduced to maintain the professional, developer-adjacent aesthetic.

## Layout & Spacing

This design system follows a **Fixed-Fluid Hybrid Grid**. On desktop, content is contained within a 1200px max-width, 12-column grid. On mobile, it collapses to a single-column stack with 20px side margins.

- **The Divider Rule:** Every major section must be separated by a 1px border (`#1F1F1F`). Do not use whitespace alone to separate distinct content blocks; use the grid lines to define the space.
- **The XL Rhythm:** Use `xl` (64px) or `xxl` (128px) spacing between major sections to create an editorial, high-end feel.
- **Alignment:** All text should be left-aligned. Avoid center alignment to maintain the "ledger" or "dossier" aesthetic.

## Elevation & Depth

In this design system, "Elevation" is a misnomer. There is no Z-axis depth. Hierarchy is established through **Tonal Shifting** and **Stroke Emphasis**.

- **Level 0 (Base):** `#0A0A0A` – The background.
- **Level 1 (Surface):** `#111111` – Used for cards, code blocks, or secondary sections.
- **Hover State:** When an element is interactive, it does not "lift" with a shadow. Instead, its background shifts from `#111111` to `#1F1F1F`, or its border color changes to the Primary Accent (`#6B21A8`).
- **Active State:** The element remains flat, but the text or icon color shifts to the Bright Accent (`#A855F7`).

## Shapes

The shape language is strictly **Rectilinear**. 

- All buttons, inputs, cards, and containers have a **0px border radius**.
- Icons should be selected for their sharp corners; avoid overly rounded icon sets. 
- Geometric placeholders (squares, rectangles) should be used in place of user avatars or decorative photography to maintain the system's focus on structured data.

## Components

### Buttons
- **Primary:** Solid `#FFFFFF` background with `#0A0A0A` text. No border. Sharp corners.
- **Secondary:** Transparent background with a 1px `#1F1F1F` border. Text is `#FFFFFF`.
- **Hover:** Primary buttons shift to `#A855F7` background. Secondary buttons shift border to `#6B21A8`.

### Input Fields
- **Default:** 1px border `#1F1F1F` on all sides. Background `#111111`.
- **Focus:** Border changes to `#6B21A8`. No glow or shadow. Text cursor is always the Bright Accent color.

### Cards & Lists
- Cards are simple containers with a 1px `#1F1F1F` border. 
- List items are separated by a 1px top-border only, creating a clean "horizontal rule" look typical of technical documentation.

### Chips / Tags
- Small, rectangular blocks with a `#1F1F1F` background and `#888888` uppercase text. No borders unless the tag is "Active," in which case it uses a 1px `#6B21A8` border.

### Interactive Elements
- Use a "Square Dot" instead of a circular radio button. 
- Checkboxes are 100% sharp squares. When checked, they fill with the Primary Accent.