---
name: Atelier Minimalist
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#5f5e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e5e2dd'
  on-secondary-container: '#656461'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00201a'
  on-tertiary-container: '#518f7f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#e5e2dd'
  secondary-fixed-dim: '#c9c6c2'
  on-secondary-fixed: '#1c1c19'
  on-secondary-fixed-variant: '#474743'
  tertiary-fixed: '#afefdd'
  tertiary-fixed-dim: '#94d3c1'
  on-tertiary-fixed: '#00201a'
  on-tertiary-fixed-variant: '#065043'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  h1:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  h3:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 128px
---

## Brand & Style

This design system is anchored in the principles of editorial minimalism and high-end retail sophistication. It targets a discerning audience that values slow fashion, architectural silhouettes, and intentional consumption. The visual language evokes a sense of "quiet luxury"—calm, spacious, and meticulously curated.

The aesthetic leans heavily into **Minimalism** with a focus on:
- **Spatial Rhythm:** Utilizing generous whitespace to allow product photography to breathe.
- **Editorial Balance:** Mixing classical typographic elegance with functional modern structures.
- **Subtle Tactility:** Using soft color transitions and high-quality textures rather than heavy shadows or decorative elements.

## Colors

The color palette is designed to be a silent backdrop for photography.
- **Charcoal (#1A1A1A):** Used for primary text, iconography, and structural lines. It provides more depth and softness than pure black.
- **Soft Beige (#F5F2ED):** The foundational surface color. It adds warmth and a "paper-like" quality to the interface, preventing the starkness of clinical white.
- **Emerald Accent (#004D40):** A deep, jewel-toned green used sparingly for high-value actions, notifications, or subtle branding moments.
- **Neutral Grey (#707070):** Reserved for secondary information, meta-data, and borders.

## Typography

The typographic hierarchy relies on the contrast between the intellectual character of **Noto Serif** and the functional clarity of **Manrope**.

- **Headlines:** Use Noto Serif for all major headings. Tighten letter spacing slightly on larger sizes to maintain a premium, editorial look.
- **Body:** Use Manrope for product descriptions and interface elements. Its geometric but refined nature ensures readability at smaller scales.
- **Labels:** Small caps with increased letter spacing should be used for category tags, overlines, and secondary navigation to create a clear visual distinction from body text.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model for desktop to maintain editorial control over image compositions, transitioning to a fluid model for mobile devices.

- **Grid:** A 12-column grid with wide margins (64px) to emphasize the boutique feel.
- **Vertical Rhythm:** Large vertical gaps (Section Gaps) are encouraged between different content blocks to prevent visual clutter.
- **Hierarchy through Space:** Instead of dividers, use varied padding (multiples of 8px) to group or separate content.

## Elevation & Depth

To maintain a minimalist aesthetic, depth is achieved through **Tonal Layers** rather than heavy shadows.

- **Level 0 (Base):** Soft Beige (#F5F2ED) for the main background.
- **Level 1 (Cards/Floating):** White (#FFFFFF) with a very soft, high-diffusion ambient shadow (40px blur, 4% opacity Charcoal) to suggest a subtle lift.
- **Level 2 (Modals):** White with a low-contrast outline (1px solid #E5E2DD) to define boundaries without visual noise.
- **Imagery:** Product images should appear "sunken" into the beige background or flush with the grid, emphasizing the flat, architectural nature of the layout.

## Shapes

The shape language is strictly **Sharp (0)**. 
Corners are kept at 0px to mirror the clean lines of modern architecture and high-end editorial magazines. This applies to buttons, input fields, and image containers. Softness is introduced through color and typography rather than geometry, ensuring the interface feels precise and sophisticated.

## Components

- **Buttons:** Primary buttons are solid Charcoal with White text, rectangular with no border radius. Secondary buttons use a 1px Charcoal border with transparent backgrounds. 
- **Inputs:** Simple bottom-border only (underline style) for a minimalist "form" look, or a full thin border (#D1CDC7) when focus is required. Use Manrope for input text.
- **Product Cards:** No borders or shadows by default. The focus is entirely on the image. Price and title appear below in Noto Serif and Manrope respectively, left-aligned.
- **Chips/Filters:** Rectangular boxes with light beige backgrounds. Active states use the Emerald accent as a small underline or text color change.
- **Navigation:** Top-tier navigation uses wide letter-spaced Manrope. The cart and search icons should be ultra-thin stroke weights (1px).
- **Featured Component:** "Lookbook Carousel"—Full-bleed imagery with overlaid Noto Serif typography and a minimalist ghost button.