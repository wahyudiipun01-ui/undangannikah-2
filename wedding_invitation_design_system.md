---
name: "Maroon & Blush Romantic Wedding Invitation"
description: "An elegant, romantic modern-classic Indonesian digital wedding invitation design system alternating deep burgundy maroon with crisp white, soft blush cream, and watercolor floral accents."
---

## Overview

This design system crafts an intimate, refined, and romantic modern-classic Indonesian digital wedding invitation experience. Built mobile-first for a 9:16 portrait viewport, it pairs rich deep burgundy/maroon surfaces with crisp white and soft blush cream sections, framed by delicate watercolor florals and tall arch-shaped portrait windows. The emotional tone is warm, sacred, welcoming, and celebratory.

## Colors

The palette alternates deep regal burgundy (`#6E1019` and `#5C0D15`) with crisp white (`#FFFFFF`) and soft blush cream (`#FAF7F7`). Dusty blush pink (`#E6B8B8`) and soft peach rose (`#F5D0CE`) serve as gentle romantic accents, dividers, and subtle surface highlights. Crisp white text sits on all deep maroon surfaces for high legibility, while deep espresso-burgundy ink (`#2E1415`) anchors text on light surfaces.

```yaml
colors:
  primary: "#6E1019"
  on-primary: "#FFFFFF"
  deep-maroon: "#5C0D15"
  on-deep-maroon: "#FFFFFF"
  dusty-blush: "#E6B8B8"
  on-dusty-blush: "#4C0009"
  peach-rose: "#F5D0CE"
  surface: "#FAF7F7"
  on-surface: "#2E1415"
  surface-white: "#FFFFFF"
  on-surface-white: "#2E1415"
  surface-tint: "#FFEDEB"
  on-surface-variant: "#574241"
  outline: "#8A7170"
  outline-blush: "#DDC0BE"
  hadir-bg: "#E8F5E9"
  on-hadir-bg: "#1B5E20"
  tidak-hadir-bg: "#FFEBEE"
  on-tidak-hadir-bg: "#8E1B24"
```

## Typography

A three-tier typographic hierarchy balances romantic elegance with crisp mobile legibility:
- **Script (`Great Vibes`)**: Flowing romantic calligraphy for couple names, section titles ("Save The Date", "Akad Nikah", "Resepsi"), and decorative ampersands.
- **Headline (`Cormorant Infant`)**: Refined classic serif for formal headers ("THE WEDDING OF", "Assalamualaikum Wr. Wb.") and ceremonial dates.
- **Body (`Lato`)**: Clean humanist sans-serif for invitation prose, countdown labels, venue addresses, and pill button labels.

```yaml
typography:
  script-lg:
    fontFamily: "Great Vibes"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 0px
  script-lg-mobile:
    fontFamily: "Great Vibes"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0px
  script-md:
    fontFamily: "Great Vibes"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Cormorant Infant"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0.5px
  headline-sm:
    fontFamily: "Cormorant Infant"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 1.5px
  label-eyebrow:
    fontFamily: "Cormorant Infant"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 2.5px
  stat-lg:
    fontFamily: "Lato"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  stat-lg-mobile:
    fontFamily: "Lato"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  stat-md:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

Designed mobile-first for a 390px vertical scrolling canvas (`9:16` portrait framing). Content is centered in a single-column vertical flow with generous vertical section padding (`48px`) and balanced horizontal safe margins (`24px`) so corner watercolor florals frame the composition without crowding text.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  section: 48px
  page-x: 24px
```

## Elevation & Depth

Depth is conveyed through alternating high-contrast maroon and crisp white color-blocked sections, soft ambient tinted shadows beneath arch portrait frames and floating pill navigation, and delicate hairline inner borders inside arch frames. No harsh black drop shadows or heavy glassmorphism are used.

## Shapes

Arch-shaped (dome-top) portrait frames (`rounded-t-full rounded-b-lg` or custom arch silhouette) echo traditional Indonesian and classical architectural elegance. Buttons, navigation bars, and icon badges use full pill and circular shapes (`9999px`), while countdown cards use soft rounded squares (`10px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 14px
  lg: 20px
  arch: 180px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are gentle, unhurried, and ceremonial. Interactive controls (opening the invitation, toggling audio, scrolling to sections via the floating bottom dock) respond smoothly with subtle scale and opacity shifts.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

Warm, respectful, and formal Indonesian wedding etiquette (`Kepada Yth.`, `Assalamualaikum Wr. Wb.`) paired with concise ceremonial English headers (`THE WEDDING OF`, `Save The Date`, `GOOGLE MAPS`). Dates use spaced ceremonial formatting (`12 . 12 . 2025` and `JUMAT | 12 | 2025`), and action labels are clear and inviting (`Buka Undangan`, `Save The Date`, `GOOGLE MAPS`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
