---
name: Modern Professional Discovery
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434656'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737688'
  outline-variant: '#c3c5d9'
  surface-tint: '#004ced'
  primary: '#003ec7'
  on-primary: '#ffffff'
  primary-container: '#0052ff'
  on-primary-container: '#dfe3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#005a3c'
  on-tertiary: '#ffffff'
  tertiary-container: '#007550'
  on-tertiary-container: '#72fec0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001452'
  on-primary-fixed-variant: '#0038b6'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
The design system is anchored in high-trust professionalism and sophisticated minimalism. It is designed for users who value efficiency and clarity when navigating dense event data. The aesthetic balances a corporate reliability with a modern, editorial edge, ensuring that the platform feels like a curated authority rather than a cluttered marketplace.

The visual direction follows a **Corporate / Modern** approach with heavy leanings toward **Minimalism**. By prioritizing structured information architecture and a restrained color palette, the UI recedes to allow event content—images, dates, and locations—to remain the focal point. The emotional response is one of calm, precision, and ease of use.

## Colors
The color strategy uses "Action Blue" (#0052FF) as the primary engine for interaction, signaling importance and movement. Backgrounds utilize a sophisticated range of deep slates; while the primary mode is light, the use of Slate 900 for text and key structural elements provides the high-contrast professional look requested.

Category accents are intentionally soft and desaturated to prevent visual fatigue in dense feeds. 
- **Success/Tech:** Soft Green (#10B981) for growth and innovation categories.
- **Warning/Networking:** Amber (#F59E0B) for social and high-energy gatherings.
- **Neutral/Metadata:** Slate 500 (#64748B) for secondary information like timestamps and venue names.

## Typography
This design system utilizes **Inter** exclusively to leverage its exceptional legibility and systematic weight distribution. The hierarchy is optimized for "scanning" behavior:
- **Tightened Tracking:** Headlines use slight negative letter-spacing for a premium, tucked-in feel.
- **Vertical Rhythm:** A strict 4px baseline grid ensures that even in data-heavy feeds, the text remains aligned and readable.
- **Semantic Labels:** Captions and metadata use a slightly heavier weight (Medium 500 or SemiBold 600) at smaller sizes to maintain "high-trust" legibility on varying backgrounds.

## Layout & Spacing
The layout follows a **12-column fixed grid** for desktop, transitioning to a fluid single-column for mobile. The spacing philosophy is "Generous Internal, Tight External"—meaning larger gaps between major sections to provide breathing room, but tighter, disciplined spacing within component groups to signify relationship.

A 24px gutter is the standard for event feeds, providing enough "white space" to separate event cards without losing the density required for a professional discovery tool.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** supplemented by **Ambient Shadows**. Surfaces do not "float" aggressively; instead, they sit just above the background to indicate interactivity.

- **Level 0 (Background):** Slate 50 or Slate 900.
- **Level 1 (Cards/Cards):** White or Slate 800 with a 1px border (Slate 200) and a soft, multi-layered shadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)`.
- **Level 2 (Dropdowns/Modals):** High-diffusion shadows to create a clear separation from the primary feed.

## Shapes
The design system utilizes a **Rounded (Level 2)** shape language. The 8px (0.5rem) corner radius is the standard for all cards and primary input fields. This radius strikes a balance between the rigidity of "Professional" design and the approachability of a "Modern" consumer platform.

Secondary elements like category tags (chips) should use a fully pill-shaped radius to distinguish them from actionable buttons and structural cards.

## Components
- **Buttons:** Primary buttons use the Action Blue background with white text. Hover states should involve a subtle shift to a deeper blue (#0041CC) rather than a transparency change.
- **Event Cards:** High-density layout. Images should have a fixed aspect ratio (16:9). Metadata (date, location) should be grouped in the bottom third of the card using thin-stroke icons.
- **Category Chips:** Subtle background tints (e.g., 10% opacity of the accent color) with high-contrast text. No borders.
- **Icons:** Use 1.5pt or 2pt stroke-weight line icons. Avoid filled icons unless indicating an active "selected" state (e.g., a filled heart for a saved event).
- **Search/Filters:** Persistent top-bar placement with "low-contrast outlines" to keep the focus on the search results.