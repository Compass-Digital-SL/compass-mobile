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

1. Foundation and brand system ✅
2. Navigation and device finder ✅
3. Hero scrollytelling ✅
4. Categories and brand story ✅
5. Product collection ✅
6. Signature product showcase ✅
7. Gallery, sample reviews, final CTA and footer ✅
8. Responsive QA and final polish ✅

All sections are built and have been through a full responsive and accessibility QA pass (see *Quality checks* below).

## Implemented so far

**Navigation** (`src/js/nav.js`)
- Fixed 76px header with the NOVA orbital logo lockup.
- Transparent over the top of dark sections, dark and blurred over midnight sections, and a light translucent cloud surface over light sections. The theme follows the section the header sits on.
- Desktop links: Discover, Categories, Devices, Why Nova and Reviews. They scroll smoothly to each section with the header offset, and keyboard focus moves to the section.
- A thin electric-blue line marks the active section.
- Desktop only: the header hides on scroll down and returns on scroll up. It never hides while it has keyboard focus.
- Below 900px: a menu button opens a full-height midnight panel with large links and a "Find your fit" call to action.
  - It closes on Escape, on choosing a link, or on the button, which turns into a close (✕) button.
  - It sets `aria-expanded` and `aria-controls`, keeps keyboard focus inside the panel, returns focus to the button on close, and locks background scrolling while open.

**Hero scrollytelling** (`src/js/hero.js`, `#hero`)
- A six-stage story, "Technology, in your orbit", with its copy in `src/data/hero-stages.js`.
- **Desktop (900px and wider):**
  - One pinned, inset midnight stage: copy on the left (about 40%), a large device visual on the right (about 60%).
  - Scrolling crossfades the visuals and swaps the text with a word stagger and an animated blue marker.
  - A stage counter, six clickable progress segments (keyboard accessible) and a scroll cue that fades after stage 1.
- **Mobile:** stage 1 shows a dominant full-bleed visual with a dark gradient copy panel, then stages 2–6 follow as stacked chapter cards. Nothing pins, so touch scrolling stays natural.
- **Reduced motion:** the stacked layout at every width, with all content visible and no animation.
- **Visual modes** (`HERO_MODE` in `src/config.js`):
  - `"stills"` (default) uses `public/assets/hero/stage-1.jpg` … `stage-6.jpg`.
  - `"sequence"` (desktop) draws `public/assets/hero/frames/frame_0001.webp` onwards on a canvas.
- **Missing images:** any missing hero image shows a designed scene instead: orbit rings, an oversized device drawing for that stage, the stage number and a label. If the frame sequence is missing, it falls back to stills.
- A small NOVA preloader appears with a thin blue progress line. It hides as soon as the first visual is ready, or after 2 seconds at most. The stage 1 intro then plays without needing a scroll.

**Categories** (`src/js/categories.js`, `#categories`)
- Four deliberately different editorial tiles: Smartphones, Tablets, Wearables, and Audio & accessories. Each has its own surface (midnight, white, ice-blue tint, graphite) and composition.
- Desktop uses an asymmetric grid, tablet a balanced 2-column grid, and mobile one tall feature tile followed by compact horizontal tiles.
- Each tile has a large visual (a designed placeholder until real images exist), a short description and a text link into the collection. Hover and keyboard focus both lift the tile.

**Why Nova brand story** (`src/js/story.js`, `#story`)
- A midnight section with the headline "Good technology starts with a good *fit*."
- Three principles: Clarity, Choice and Everyday use, each with its own small marker.
- One call to action, "Find your fit", leading to the device finder.
- A large editorial image of a phone, a tablet and a watch on orbit lines. It drifts with a subtle parallax on desktop only, turned off for reduced motion.

**Product collection** (`src/js/products.js`, `#products`)
- Six fictional sample devices with clearly labelled sample prices, plus a "Sample catalogue" notice.
- **Filter chips** (All, Smartphones, Tablets, Wearables, Audio) filter the cards locally with a short transition. A live count announces the result.
- **Swipeable rail:** a native scroll-snap rail with previous/next buttons and a progress bar.
  - Keyboard: arrow keys, Home and End.
  - Touch: swipe sideways without trapping vertical scrolling.
  - Mouse: drag to scroll on desktop.
- **Explore device** opens an accessible detail panel (a native modal dialog) with sample highlights and a price note. On mobile it's a bottom sheet. There's no cart, checkout or stock information.
- The category tiles' "Browse …" links open the collection already filtered to that category.

**Signature showcase** (`src/js/showcase.js`, `#showcase`)
- "The details that matter": an editorial close-up of the sample Nova One Pro on a light background.
- Three feature moments: "A screen made for focus", "A camera ready for the everyday" and "Power that fits your pace". These are design-story placeholders with no numeric specifications.
- **Desktop:** a sticky device image (front, back and charging pad) sits beside the moments. As each moment reaches the centre of the screen, that moment's text is highlighted.
- **Mobile:** normal scrolling, with the image followed by the three moments. Nothing sticks or pins.
- A "Pairs well with" strip of accessory illustrations (labels only), and a link into the collection.

**Gallery** (`src/js/gallery.js`, `#gallery`)
- "A closer look at the *details*.": eight images (devices, materials, close-ups, desk and everyday scenes) in a varied editorial grid, 12 columns on desktop and 2 on tablet and mobile.
- Each image opens an accessible full-screen **lightbox**. It has previous/next buttons, a counter, arrow keys, touch swipe, and Escape or ✕ to close. Focus stays inside it, the page doesn't scroll behind it, and focus returns to the image you were viewing.

**Sample feedback** (`src/js/reviews.js`, `#reviews`)
- Three **clearly labelled placeholder quotes** on an ice-blue tint, with a visible notice that they're not real reviews. No star ratings, verified badges or surnames, and no auto-advancing slider.

**Closing call to action and footer** (`src/js/closing.js`)
- A midnight panel, "Your next chapter starts with the right *device*.", with "Explore the collection" and "Back to the top" buttons over a faint orbit illustration.
- The footer has the NOVA wordmark and tagline, Explore links, category links (which open the collection pre-filtered), contact details clearly marked as demo placeholders, non-linked social placeholders, "© 2026 Nova Mobile — Fictional portfolio concept" and a back-to-top button.

**Device finder** (`src/js/finder.js`, `#finder`)
- Asks one question, "What matters most to you?", with four preference cards: Camera, Battery, Performance and Everyday value. They are toggle buttons that use `aria-pressed`.
- Picking one shows a clearly labelled **demo suggestion** from the local sample data: one featured sample device and two alternates. The result area announces changes through an `aria-live` region.
- A "Change preference" button resets the selection.
- No network requests. A visible note explains that this is sample logic, not a personalised matching engine.
- Desktop shows an editorial split layout. Mobile stacks it, with a 2×2 grid of large tap targets.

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
│       ├── hero/          final hero images: stage-1.jpg … stage-6.jpg, optional frames/ (all optional)
│       ├── products/      final product and category images (optional)
│       ├── gallery/       final gallery images (optional)
│       └── brand/         Why Nova and showcase images (optional)
├── src/
│   ├── data/
│   │   ├── hero-stages.js   six hero stages (copy, image paths, alt text, device type)
│   │   ├── products.js      six sample products, finder preferences, filter categories
│   │   ├── categories.js    four shop categories
│   │   ├── gallery.js       eight gallery items (paths, alt text, captions)
│   │   └── reviews.js       three clearly labelled sample feedback entries
│   ├── js/
│   │   ├── smooth-scroll.js Lenis + GSAP ticker, scrollToTarget()
│   │   ├── reveal.js        [data-reveal] / [data-reveal-group] utilities
│   │   ├── placeholders.js  designed fallbacks for missing images
│   │   ├── nav.js           header, anchor scrolling, mobile menu
│   │   ├── hero.js          six-stage hero (pinned on desktop, stacked on mobile)
│   │   ├── hero-sequence.js optional canvas frame sequence for the hero
│   │   ├── categories.js    category tiles
│   │   ├── story.js         Why Nova brand story
│   │   ├── products.js      collection rail, filters, detail panel
│   │   ├── showcase.js      signature product details story
│   │   ├── gallery.js       editorial gallery and lightbox
│   │   ├── reviews.js       sample feedback placeholders
│   │   ├── closing.js       final call to action and footer
│   │   └── finder.js        device finder (demo suggestions)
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


## Responsive design

The page is designed as separate, intentional compositions for mobile, tablet and desktop, not a desktop layout squeezed onto a smaller screen.

It will be checked at these widths:

- 360px, 375px and 390px: mobile
- 768px: tablet
- 1024px: compact laptop / tablet landscape
- 1280px and 1440px: desktop

Mobile layouts prioritise readable content, touch-friendly controls, natural vertical scrolling, and simplified motion where pinned effects would hurt usability. The page should never need horizontal scrolling.

## Quality checks

The final QA pass was run with Playwright (Chromium) against the local preview, plus axe-core accessibility checks.

**Viewports inspected**
- 360 × 740, 375 × 667 and 390 × 844 (iPhone 13), all with mobile device emulation.
- 844 × 390: phone landscape.
- 768 × 1024: tablet portrait.
- 1024 × 768: tablet landscape / compact laptop.
- 1280 × 800 and 1440 × 900: desktop.

**At every viewport**
- No horizontal overflow, checked in real mobile emulation.
- No clipped headings, buttons or chips, and no overlapping sections.
- No interactive targets smaller than 44 × 44px.
- No broken images. Every image has alt text, and only the first hero visual loads eagerly.
- Zero axe-core violations, including colour contrast and ARIA.
- No console errors or warnings.
- The only outside requests go to Google Fonts.

**Interactions tested**
- **Header and menu:** the header theme switches over dark and light sections; desktop hide/show on scroll; the active-section line. The mobile menu opens and closes with the button, Escape and a link tap, keeps focus inside, locks scrolling and returns focus.
- **Links:** every nav, call-to-action and footer anchor lands below the header, by mouse and keyboard.
- **Device finder:** selection, change and reset, by mouse and keyboard.
- **Hero:** all six desktop stages; progress segments by click and keyboard; resizing across the breakpoint and back; the stacked mobile layout; reduced motion; and the missing-sequence fallback.
- **Categories and story:** the parallax, and category links that preselect a collection filter.
- **Collection:** all filters, previous/next and progress, arrow keys with Home and End, mouse drag, and touch swipe that doesn't trap vertical scrolling. The detail panel opens and closes with Escape, ✕, the backdrop or a link, keeps focus inside, and is a bottom sheet on mobile.
- **Showcase:** the sticky visual's screen → camera → power states, release before the next section, and touch scrolling through on mobile.
- **Gallery lightbox:** click and keyboard open, arrows, buttons, wrap-around, touch swipe, focus kept inside and returned, scroll lock, and closing.
- **Reduced motion:** content stays fully visible, with no pinning or parallax.
- **Build:** `npm run build` and `npm run preview` both work.

## Remaining placeholder content

Before any real-world launch, replace:
- **All images in `public/assets/`:** current files are AI-generated concept renders (Figma AI image generation) of fictional, unbranded devices. Review them and confirm usage rights before launch, or swap in commissioned renders and licensed photography under the same filenames.
- **Hero images:** `public/assets/hero/stage-1.jpg` … `stage-6.jpg` (and optional `frames/frame_0001.webp` onwards for sequence mode).
- **Product and category images:** in `public/assets/products/`. Six products: `nova-one-pro`, `nova-one`, `nova-fold`, `nova-tab-air`, `nova-watch` and `nova-buds` (`.jpg`). Four categories: `category-smartphones`, `-tablets`, `-wearables` and `-audio` (`.jpg`).
- **Gallery images:** eight files in `public/assets/gallery/` (see `src/data/gallery.js`).
- **Products:** sample product names, taglines, features and **sample prices** (`src/data/products.js`).
- **Reviews:** sample feedback quotes (`src/data/reviews.js`).
- **Contact and social:** placeholders in `src/config.js`.
- **Showcase copy:** design-story descriptions (`src/js/showcase.js`).

## Known limitations

- Testing used emulated devices in Chromium only. Real iOS Safari, Android Chrome, Firefox and Safari desktop have not been checked, and the feel of touch scrolling and Lenis smooth scrolling should be confirmed on real hardware.
- The hero's canvas `"sequence"` mode is implemented, and its fallback is tested, but it hasn't been seen with real frame assets because none are supplied.
- Fonts load from Google Fonts, so a network connection is needed for the final typefaces. System fallbacks are used otherwise.
- No deployment or hosting is configured. This is a local frontend preview.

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
- Accessible mobile menu: `aria-expanded`, focus kept inside the panel, Escape to close, focus returned to the menu button.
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
