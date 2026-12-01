# NOVA MOBILE

### Technology, in your orbit.

A premium, responsive landing-page concept for a contemporary mobile and consumer-technology retailer. Built as an independent Compass Digital portfolio project.

> **Concept project:** Nova Mobile is a fictional brand created to demonstrate an original retail experience. Product names, prices, descriptions, and feedback shown in the preview are sample content, not real offers or customer claims.

---

## Overview

Nova Mobile explores a more editorial way to present a technology retailer. The experience combines oversized product visuals, considered typography, subtle motion, and a guided device-discovery interaction.

The creative direction, **Technology, in your orbit**, uses orbital lines and sculptural device imagery to connect the products with everyday life.

## Build status

The page is being built in stages:

1. Foundation and brand system ✅ *(current)*
2. Navigation and device finder
3. Hero scrollytelling
4. Categories and brand story
5. Product collection
6. Signature product showcase
7. Gallery, sample reviews, final CTA and footer
8. Responsive QA and final polish

The foundation stage includes a **temporary design-system preview** (`#styleguide`) showing the palette, type scale, buttons, chips, a sample product card and the missing-image placeholders. It is removed when the real sections arrive.

## Planned experience highlights

- Immersive, six-stage hero storytelling.
- Responsive navigation with an accessible mobile menu.
- Local, demo-only device finder interaction.
- Distinct category tiles for smartphones, tablets, wearables, and audio/accessories.
- Filterable product collection with sample product data.
- Signature product-detail storytelling section.
- Responsive product and lifestyle gallery.
- Clearly labelled sample feedback content.
- Reduced-motion support and accessible interaction states.
- Designed image placeholders, so the page stays presentable before final assets are supplied.

## Design direction

| Element | Direction |
|---|---|
| Concept | Technology, in your orbit |
| Personality | Modern, confident, helpful, premium, approachable |
| Primary colors | Midnight, graphite, electric blue |
| Supporting colors | Ice blue, cloud, white, slate |
| Accent | Small lime-signal details |
| Headlines | Space Grotesk |
| Body and UI | Inter |
| Motion | Restrained scroll reveals, orbital details, subtle transitions |

The full brief, including palette tokens, type scale, layout, motion and content rules, is in [`CLAUDE.md`](./CLAUDE.md).

## Tech stack

- [Vite](https://vite.dev/): development server and production build
- Vanilla JavaScript (ES modules)
- CSS: custom properties, responsive layouts, and component styling
- [GSAP](https://gsap.com/) + ScrollTrigger: scroll-based motion
- [Lenis](https://lenis.darkroom.engineering/): smooth scrolling (turned off when reduced motion is requested)
- Google Fonts: Space Grotesk and Inter

No frontend framework or CSS utility framework is used.

## Getting started

### Requirements

- Node.js (current LTS recommended)
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

### Create a production build

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

## Project structure

```text
compass-mobile/
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── hero/          final hero images (optional)
│       ├── products/      final product and category images (optional)
│       └── gallery/       final gallery images (optional)
├── src/
│   ├── data/
│   │   ├── hero-stages.js   six hero stages (copy, image paths, alt text)
│   │   ├── products.js      six sample products and filter categories
│   │   ├── categories.js    four shop categories
│   │   └── reviews.js       three clearly labelled sample feedback entries
│   ├── js/
│   │   ├── smooth-scroll.js Lenis + GSAP ticker, scrollToTarget()
│   │   ├── reveal.js        [data-reveal] / [data-reveal-group] utilities
│   │   └── placeholders.js  designed fallbacks for missing images
│   ├── styles/
│   │   ├── tokens.css       design tokens
│   │   ├── base.css         reset, typography, focus, skip link
│   │   ├── components.css   buttons, chips, eyebrows, cards, placeholders
│   │   └── sections.css     header and section layouts
│   ├── config.js            brand, demo contact/social placeholders, currency, hero mode
│   └── main.js              entry point
├── CLAUDE.md                project brief
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Section modules (`nav.js`, `finder.js`, `hero.js` and the rest) are added in later stages.

## Responsive design

The page is designed as separate, intentional compositions for mobile, tablet and desktop, not a desktop layout squeezed onto a smaller screen.

It will be checked at these widths:

- 360px, 375px and 390px: mobile
- 768px: tablet
- 1024px: compact laptop / tablet landscape
- 1280px and 1440px: desktop

Mobile layouts prioritise readable content, touch-friendly controls, natural vertical scrolling, and simplified motion where pinned effects would hurt usability. The page should never need horizontal scrolling.

## Preview scope and content notice

This repository contains a **frontend-only preview**.

- No backend or database.
- No checkout, cart or payment processing.
- No live inventory or stock availability.
- No external product or customer APIs.
- The device finder and filters use local demo data only.
- Product names, specifications, prices and feedback are fictional sample content.
- Contact and social details are placeholders until real business information is supplied.
- Image placeholders are intentional and must be replaced with properly licensed final assets before any real-world launch.

## Assets

Place final visual assets in the matching folders under `public/assets/`, keeping filenames aligned with the paths in `src/data/`.

Any `<img data-ph>` that fails to load is automatically replaced by a designed placeholder (device silhouette, orbit lines and a visible label), so missing assets never appear as broken images.

Only use assets that are owned, licensed or otherwise approved for the intended use. Do not use manufacturer logos or imply an official partnership.

## Accessibility notes

- Semantic page landmarks and heading hierarchy.
- Skip-to-content link.
- Keyboard-accessible navigation and interactive controls.
- Visible 3px focus states.
- Descriptive image alt text.
- Touch-friendly control sizing (44 × 44px minimum).
- `prefers-reduced-motion` support: smooth scrolling and reveals are turned off.
- Sufficient contrast across light and dark surfaces. Primary buttons use a slightly deeper blue (`--blue-action`) so white text meets WCAG AA.

## Credits

**Concept and design direction:** Compass Digital  
**Project:** `compass-mobile`  
**Brand:** Nova Mobile (fictional portfolio concept)

For Compass Digital project information, visit [compassdigital.space](https://compassdigital.space).
