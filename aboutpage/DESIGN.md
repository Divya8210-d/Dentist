---
name: Clinical Serenity
colors:
  surface: '#f3fbfc'
  surface-dim: '#d4dbdc'
  surface-bright: '#f3fbfc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#edf5f6'
  surface-container: '#e7eff0'
  surface-container-high: '#e2eaea'
  surface-container-highest: '#dce4e5'
  on-surface: '#151d1e'
  on-surface-variant: '#3f4849'
  inverse-surface: '#2a3233'
  inverse-on-surface: '#eaf2f3'
  outline: '#6f797a'
  outline-variant: '#bfc8c9'
  surface-tint: '#23676e'
  primary: '#1f656c'
  on-primary: '#ffffff'
  primary-container: '#3d7e85'
  on-primary-container: '#f5feff'
  inverse-primary: '#91d1d9'
  secondary: '#476367'
  on-secondary: '#ffffff'
  secondary-container: '#cae8ed'
  on-secondary-container: '#4d696e'
  tertiary: '#585c64'
  on-tertiary: '#ffffff'
  tertiary-container: '#71757c'
  on-tertiary-container: '#fdfcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#adeef5'
  primary-fixed-dim: '#91d1d9'
  on-primary-fixed: '#002023'
  on-primary-fixed-variant: '#004f55'
  secondary-fixed: '#cae8ed'
  secondary-fixed-dim: '#aeccd1'
  on-secondary-fixed: '#011f23'
  on-secondary-fixed-variant: '#304b4f'
  tertiary-fixed: '#dfe2eb'
  tertiary-fixed-dim: '#c3c6cf'
  on-tertiary-fixed: '#181c22'
  on-tertiary-fixed-variant: '#43474e'
  background: '#f3fbfc'
  on-background: '#151d1e'
  surface-variant: '#dce4e5'
  surface-white: '#FFFFFF'
  clinical-blue-subtle: '#F3F6FF'
  deep-forest-text: '#011F23'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  container-max-width: 1200px
  gutter: 24px
---

## Brand & Style
The design system is anchored in a philosophy of "Clinical Serenity"—balancing medical precision with a welcoming, patient-first atmosphere. It targets health-conscious individuals seeking professional dental care that feels modern and stress-free.

The visual style is **Minimalist with a touch of Corporate Modernism**. It prioritizes clarity and hygiene through expansive whitespace, structured information density, and high-quality photography. Every element is designed to evoke trust, using a "less is more" approach to reduce cognitive load and administrative anxiety for patients.

## Colors
The palette is built on a foundation of clinical purity and calming depths.
- **Primary (#529299):** A muted teal used for active states, primary calls to action, and iconography to symbolize health and cleanliness.
- **Secondary (#011F23):** A deep, near-black teal used for high-impact typography and heavy structural elements to provide a sense of authority and grounding.
- **Tertiary (#F3F6FF):** A very soft, cool blue used for section backgrounds and card surfaces to prevent the "stark white" feeling of traditional hospitals.
- **Neutral (#6E7677):** A balanced gray-blue for secondary text and borders, maintaining legibility without the harshness of pure black.

## Typography
This design system utilizes a dual-font approach. **Sora** provides a modern, geometric character for headings, conveying technical precision. **Plus Jakarta Sans** is used for body text to introduce softness and high readability.

- **Headlines:** Use Sora with tighter letter-spacing and heavier weights for a professional, confident tone.
- **Body:** Use Plus Jakarta Sans with generous line height (1.6) to ensure medical information is easy to digest.
- **Labels:** Use uppercase with slight letter-spacing for category tags and small UI metadata to maintain a clean, organized hierarchy.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for desktop (1200px max-width) to maintain a controlled, professional editorial feel. 

- **Grid:** A 12-column grid with 24px gutters.
- **Rhythm:** An 8px base unit drives all padding and margins. 
- **Whitespace:** Use vertical spacing aggressively (120px between sections) to create an "airy" clinical feel that reduces user stress.
- **Responsive:** On mobile, margins reduce to 20px, and section gaps compress to 64px. Content should reflow to a single column for readability.

## Elevation & Depth
To maintain a clean and sterile aesthetic, the design system avoids heavy shadows. Instead, it utilizes **Tonal Layering** and **Low-Contrast Outlines**.

- **Surface Levels:** The primary background is white (#FFFFFF). Secondary content blocks use the clinical-blue-subtle (#F3F6FF) to create depth without physical shadows.
- **Outlines:** Use 1px borders in a lightened version of the neutral color for input fields and card boundaries.
- **Active States:** Subtle, highly-diffused shadows (0px 4px 20px, 5% opacity of the secondary color) may be used on primary action cards upon hover to indicate interactivity.

## Shapes
Shapes are **Rounded** to soften the clinical precision and make the dental practice feel approachable. 

- **Base Components:** Buttons and inputs use a 0.5rem (8px) corner radius.
- **Large Components:** Cards and images use a 1rem (16px) radius to emphasize a friendly, welcoming atmosphere.
- **Iconography:** Use line-based icons with rounded terminals to match the font geometry of Sora.

## Components
- **Buttons:** Primary buttons should be solid teal (#529299) with white text. Secondary buttons use a teal outline with a transparent background. Use 16px vertical padding for a substantial, "trustworthy" click area.
- **Cards:** White backgrounds with a subtle border or a soft #F3F6FF background. Avoid heavy shadows; use spacing to define the card's relationship to the grid.
- **Input Fields:** Large, clear labels placed above the field. Use the neutral-gray for borders and transition to teal on focus.
- **Chips/Badges:** Use for dental services (e.g., "General," "Cosmetic"). Use a light tint of the primary color with dark teal text.
- **CTAs:** Feature a "Book Appointment" button prominently in the top right of the navigation and as the primary action in the hero section.
- **Imagery:** Use high-resolution, bright photography with a cool-temperature filter to align with the soft blue and teal palette.