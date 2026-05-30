# Stitch Prompt — Personal Website Prototype

## Project Overview

Design a personal portfolio website prototype. The site serves as a personal homepage to showcase works and provide contact information. No real photos or avatars — use placeholder shapes or initials only.

---

## Visual Style

- **Aesthetic:** Ultra-minimal, cool, and professional. Think restrained enterprise design — generous whitespace, sharp typographic hierarchy, and zero decorative clutter.
- **Mood:** Dark, serious, slightly editorial. Reference: designprompts.dev/enterprise
- **Layout language:** Flat planes, no card shadows, no rounded pill shapes. Sections separated by spacing and subtle dividers, not boxes.
- **Motion hint (annotate in prototype):** Page transitions use a fade-in reveal. No scroll parallax. Interactive elements use a flat + hover-float affordance (slight elevation on hover, no skeuomorphic depth).

---

## Color System

| Role          | Value                        |
|---------------|------------------------------|
| Background    | `#0A0A0A` (near-black)       |
| Surface        | `#111111`                    |
| Primary text  | `#FFFFFF`                    |
| Secondary text| `#888888`                    |
| Primary accent| `#6B21A8` (Royal Purple)     |
| Bright accent | `#A855F7` (Bright Purple)    |
| Border / divider | `#1F1F1F`                 |

---

## Typography

- **Headings:** Large, bold, tight letter-spacing. Weight 700–800.
- **Body:** Weight 400, generous line-height (~1.7), secondary text color.
- **Labels / tags:** Uppercase, small size, tracked out, accent color or muted white.
- **No serif fonts.** Stick to one geometric or humanist sans-serif throughout.

---

## Navigation

- **Position:** Fixed to the top-left of the viewport. Vertical or horizontal minimal list.
- **Items (in order):** Home · About · Works · Contact
- **Style:** Plain text links, no background pill, no underline by default. Active item highlighted in bright accent (`#A855F7`). Hover state: color shift only.
- **No hamburger menu on desktop.** Mobile: collapse to a minimal icon.

---

## Pages & Screens to Prototype

### 1. Home Page (`/`)

- Full-viewport first screen.
- **Do not place a photo or avatar.** Use an abstract geometric graphic as the dominant visual anchor — e.g., an asymmetric purple gradient plane, a large outlined circle, or a bold typographic lockup.
- Content hierarchy:
  1. Name (largest text on screen, h1)
  2. Role / one-line title (e.g., "Designer & Developer")
  3. Short tagline — one sentence, secondary text color
  4. Single primary CTA button → navigates to Works page. Button style: outlined in accent color, flat, hover fills with accent.
- Bottom area: a faint horizontal divider or scroll indicator (text "scroll" or a minimal arrow).

---

### 2. About Page (`/about`)

- Two-column layout on desktop: left column holds section label + heading; right column holds body text.
- **No portrait photo.** Replace with a stylized initials block or a minimal geometric placeholder (e.g., a square with initials, accent-colored background).
- Content zones:
  - Short bio (3–4 lines of lorem ipsum)
  - Two or three key facts listed vertically: Location, Education, Current focus
  - A subtle horizontal rule between facts
- Bottom: small row of skill tags (plain text labels, accent-colored dot prefix, no pill borders).

---

### 3. Works / Portfolio Page (`/works`)

- Full-width section heading at top.
- List layout (not a card grid). Each project item is a full-width horizontal row:
  - Left: project index number (01, 02…) in muted color
  - Center-left: project title (large, white)
  - Center-right: one-line description + tech tags (small, secondary color)
  - Right: arrow or "View →" label in accent color
  - Bottom: thin `1px` divider line spanning full width
- On hover: entire row subtly lifts (flat + float effect — annotate this).
- **No project thumbnails or images.**
- Show 3–4 placeholder project rows.

---

### 4. Contact Page (`/contact`)

- Centered, sparse layout.
- Section heading + one short sub-line ("Let's work together" or similar placeholder).
- **Placeholder avatar block:** A square or circle placeholder shape (no real photo) — use initials or a geometric icon. Place it above or beside the contact info.
- Contact items listed vertically:
  - WeChat: icon + masked placeholder handle
  - GitHub: icon + `github.com/username` placeholder
  - Email: icon + `hello@example.com` placeholder
- Each contact item: icon on the left, label in secondary color, value in white, full row is clickable.
- Optional: a simple contact form below (Name field, Message textarea, Send button) — flat style, `1px` accent-colored border on inputs, no rounded corners.

---

## Global Components

### Navbar (all pages)
- Fixed top-left.
- Stacked vertically on desktop if sidebar-style, or horizontal if top bar — choose the cleaner option for this dark theme.
- Logo / name mark at the very top of the nav.
- Active page link: bright accent color.

### Footer
- Minimal single-line footer at the bottom of each page.
- Copyright placeholder + accent-colored social icon row (GitHub, WeChat).

---

## Prototype Interaction Notes (annotate in Stitch)

| Trigger | Action |
|---|---|
| Click nav item | Navigate to page with fade-in transition |
| Hover on Works row | Row elevates slightly (flat float effect) |
| Hover on CTA button | Fill from outline to solid accent |
| Hover on contact item | Accent color highlight on label |

---

## What to Exclude

- No hero images, background photos, or avatars
- No card shadows or rounded-corner containers
- No gradient backgrounds (except the optional abstract hero graphic)
- No scroll animations or parallax
- No testimonials, stat counters, or logo clouds
- No dark/light mode toggle
