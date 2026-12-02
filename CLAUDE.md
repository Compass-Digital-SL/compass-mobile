# CLAUDE.md — Nova Mobile project brief

Source of truth for every task in this repository. Read it before changing any file.

## Project

- **Repository:** `Compass-Digital-SL/compass-mobile`
- **Project name:** `nova-mobile`
- **What it is:** a premium, immersive scrollytelling landing-page **preview** for **Nova Mobile**, a fictional contemporary mobile and consumer-technology retailer.
- **Who made it:** an independent Compass Digital portfolio concept. Never imply that a real business commissioned, approved or owns it.
- **Scope:** one polished landing page only.
- **Out of scope:**
  - SEO work
  - deployment or hosting config
  - backend, database or external APIs
  - cart, checkout or payment
  - live inventory or stock status

## Brand

Nova Mobile helps people choose devices that fit the way they live, work, create and connect. The concept store carries smartphones, tablets, smartwatches, earbuds, chargers and useful everyday accessories.

**Personality:**
- Modern, clear, helpful, optimistic and design-conscious.
- Premium but approachable; never intimidating or overly technical.
- Product-first visual storytelling, concise useful copy, strong hierarchy and deliberate whitespace.

## Creative direction: "Technology, in your orbit"

- **Feel:** a premium editorial retail experience inspired by devices moving through a person's everyday world. A contemporary technology journal crossed with a high-end product showroom: confident, tactile, minimal and energetic, never a generic electronics template.
- **Main motif:** oversized device silhouettes and luminous orbital paths, with controlled electric-blue light, soft reflections, precise typography and generous negative space.
- **Avoid:** neon cyberpunk, excessive gradients, noisy glassmorphism and dashboard-like layouts.

## Palette

All tokens live in `src/styles/tokens.css`. Never hard-code colours in component or section styles; use `var(--token)`.

| Token | Hex | Use |
|---|---|---|
| `--midnight` | `#101827` | Main dark surfaces, hero, footer |
| `--graphite` | `#202B3B` | Secondary dark panels |
| `--electric-blue` | `#397BFF` | Key accents, active states, focus, large text |
| `--ice-blue` | `#B9D8FF` | Soft highlights, luminous details |
| `--cloud` | `#F3F6FA` | Main light background |
| `--white` | `#FFFFFF` | Cards, high-contrast text |
| `--slate` | `#657286` | Muted body text on light surfaces |
| `--line` | `#DCE3EC` | Borders and dividers |
| `--lime-signal` | `#C7F36B` | Tiny signal accent only, never a second primary |

**Derived accessibility tokens:**
- `--blue-action` (`#2F6BEB`) fills primary buttons, because white on `#397BFF` is only about 3.9:1, below AA for button-sized text. White on `--blue-action` is about 4.7:1.
- `--blue-ink` is for electric-blue text on light surfaces.

**Proportions:**
- Midnight/graphite: about 35% of the page.
- Cloud/white: about 55%.
- Electric blue, ice blue and lime: the remaining accents.

Never use electric blue or lime for long body copy on unsuitable backgrounds.

## Typography

- **Headlines:** Space Grotesk 400–700, tight editorial leading.
- **Body and UI:** Inter 400–700.
- **Loading:** fonts load from Google Fonts with `preconnect` and `display=swap`.

| Style | Size / setting |
|---|---|
| H1 | `clamp(2.75rem, 8vw, 7rem)`, line-height about 0.98 |
| H2 | `clamp(2rem, 5vw, 4.5rem)` |
| H3 | `clamp(1.25rem, 2.5vw, 1.75rem)` |
| Body | `1rem / 1.65` |
| Eyebrow | `0.72rem`, uppercase, letter-spacing `0.14em`, weight 700 |

**Emphasis:** a headline's key word is written `*word*` in data and rendered as `<em>`. Vary the treatment between sections: italic, thin electric-blue marker line, or colour shift. Don't repeat the same one everywhere.

## Layout and components

| Element | Rule |
|---|---|
| Container | `max-width: 1320px`; side padding 32px desktop, 24px tablet, 18px mobile (`--gutter`) |
| Cards | 20–28px radius; mix open editorial layouts with contained product cards |
| Buttons | Pill or softly rounded rectangle by context, consistent sizing, min 44×44px target |
| Primary CTA | `--blue-action` fill, white text, subtle lift on hover |
| Secondary CTA | Transparent with white outline on dark surfaces, dark outline on light |
| Focus | Visible 3px outline with offset on every interactive control |
| Product imagery | Large, crisp, isolated, treated like hero objects; never tiny thumbnails |
| Breakpoints | Mobile under 768px, tablet 768–1023px, compact laptop 1024–1279px, desktop 1280px+. The mobile menu shows below 900px |
| Viewport height | Use `100svh` for full-viewport sections |

## Motion

- **Stack:** GSAP 3 + ScrollTrigger, and Lenis smooth scrolling synced to the GSAP ticker (`src/js/smooth-scroll.js`).
- **Feel:** precise and smooth. Restrained parallax, masked image reveals, gentle object drift, staggered typography.
- **Performance:** animate `transform` and `opacity` only; no layout-thrashing properties.
- **Reveals:** use the shared utilities in `src/js/reveal.js`:
  - `[data-reveal]` takes the values `up`, `fade`, `mask` or `scale`, plus an optional `data-reveal-delay`.
  - `[data-reveal-group]` staggers its children.
- **Reduced motion:** respect `prefers-reduced-motion` everywhere.
  - Disable Lenis, pinning and parallax.
  - Content must be fully visible without animation.
- **Motion is decoration:** it is never required to understand content.
- **Pinning:** pinned sections must not break touch scrolling. Simplify or disable pinning below 900px.
- **Refresh:** ScrollTrigger refreshes after fonts and images load.

## Content and truthfulness rules

- **Where content lives:**
  - Business details: `src/config.js`
  - Products: `src/data/products.js`
  - Categories: `src/data/categories.js`
  - Reviews: `src/data/reviews.js`
  - Hero copy: `src/data/hero-stages.js`
- **Sample values:** fictional product names and **clearly labelled** sample prices and specs, only where needed to demonstrate the interface. Code comments state that sample values must be replaced before a real launch.
- **Never invent:**
  - real addresses, store locations, awards or customer counts
  - ratings, warranties or prices presented as real
  - delivery promises, stock availability or testimonials
  - real contact details or social accounts
- **Manufacturers:** no implied affiliation with Apple, Samsung, Google or any other. Brand names may appear only as neutral labels (e.g. "iOS"); never imitate official sites or logos.
- **Reviews:** only clearly labelled sample placeholders. No star ratings, "verified buyer" badges or full surnames.
- **Images:**
  - Every image has meaningful `alt` text.
  - `loading="lazy"` on all images except the first hero visual.
  - A missing image must show a designed placeholder (`src/js/placeholders.js`), never a broken-image icon or empty black box.
- **Forms and interactions:** local and demo-only; they never send network requests.

## Responsive requirements

- **Viewports to check:** 360, 375, 390, 768, 1024, 1280 and 1440px wide.
- **Mobile:**
  - A deliberate composition, not a compressed desktop page.
  - Readable content and touch-friendly controls.
  - Natural vertical scrolling; simplified motion where pinning hurts usability.
- **Never:**
  - horizontal page overflow
  - clipped headings or overlapping content
  - unreachable controls
- **Product rails:** support touch swipe without trapping vertical scroll.

## Page structure

```
header (fixed, ~76px)
main
  #hero        six-stage pinned scrollytelling (desktop), lighter sequence on mobile
  #finder      "Find your next device" demo recommendation module
  #categories  four editorial category tiles
  #story       "Why Nova" midnight brand story
  #products    filterable collection rail (sample data)
  #showcase    signature product details story (cloud background)
  #gallery     editorial gallery
  #reviews     sample feedback (clearly labelled)
  #cta         closing midnight panel
footer
```

## Navigation decisions (Task 2)

- **Link targets:** Discover → `#finder`, Categories → `#categories`, Devices → `#products`, Why Nova → `#story`, Reviews → `#reviews`.
- **Header theme:**
  - Dark sections opt in with `data-header-theme="dark"`.
  - The header samples the section just below its bottom edge.
  - It is transparent only at the very top over a dark section.
- **Scroll offset:** `scrollToTarget()` computes an absolute position from `window.scrollY` minus CSS `scroll-padding-top` (header + 12px), then calls `scrollToY()`.
  - `scrollToY()` first re-syncs Lenis if a native jump (for example keyboard focus moving off-screen) left Lenis's internal position stale. Without this, keyboard-activated links overshot by the size of the jump.
  - Always use these helpers; never call `lenis.scrollTo(element)` directly.
- **Mobile menu:** it is a sibling of the header, because the header's `backdrop-filter` would trap a fixed child. The toggle doubles as the close button.

## Hero decisions (Task 3)

- **Two layouts from one markup:** `src/js/hero.js` renders six `.hero-chapter` articles.
  - **Immersive** (`IMMERSIVE` = `(min-width: 900px) and (prefers-reduced-motion: no-preference)`, mirrored in `sections.css`): the chapters stack absolutely inside one inset midnight stage, pinned with `scrub: 0.6` and `anticipatePin: 1` over 4.5 viewport heights.
  - **Stacked** (mobile, or reduced motion at any width): stage 1 shows a full-bleed visual with a gradient copy panel, then stages 2–6 follow as chapter cards. No pinning.
- **Headings:** stage 1 is the page's only `h1`; stages 2–6 are `h2`.
- **Buttons:** the call-to-action buttons live in chapter 1 but stay visible through all stages, outside the fading text.
- **Visuals:** every stage visual renders the designed SVG scene underneath the `<img>`.
  - If the image loads, it covers the scene and gets a midnight/blue grade.
  - If it fails, the `<img>` is removed and the scene becomes the labelled `role="img"`.
- **Emphasis:** a blue marker line on stages 1, 3, 4 and 6; an ice-blue tint on stages 2 and 5. I used a colour shift rather than italic because Space Grotesk has no true italic.
- **Progress controls:** segments are buttons with `aria-current="step"`, and clicking one scrolls to that stage's settled point through `scrollToY()`.
- **Preloader:** hides when stage 1 is ready, or after 2 seconds at most. A CSS failsafe also fades it out at 2.6 seconds.
- **Sequence mode:** `HERO_MODE: "sequence"` is desktop only (`src/js/hero-sequence.js`). It falls back to stills if frame 1 fails or under 10% of frames load.
- **Mobile resize setting:** `ScrollTrigger.config({ ignoreMobileResize: true })` is intentionally not set, because nothing pins on mobile.
- **Header theme:** found through `main section`, because a pinned section sits inside a `.pin-spacer`.

## Categories and story decisions (Task 4)

- **Category tiles** (`src/js/categories.js`): each tile has its own surface and composition.
  - Smartphones: midnight feature tile.
  - Tablets: white, visual on top.
  - Wearables: ice-blue tint, visual right.
  - Audio: graphite strip.
  - Desktop uses a 12-column asymmetric grid (7 columns × 2 rows, then 5 + 5, then a full-width strip). Tablet uses 2 columns. Mobile shows one tall feature tile, then compact horizontal tiles.
  - On the ice tile, text uses `--midnight` and `--ink-soft`, because blue-ink and slate fail AA on that tint.
  - Links carry `data-filter="<category>"` for the Task 5 collection filters.
- **Story** (`src/js/story.js`): the visual is on the left and the copy on the right, mirroring the hero.
  - The emphasised word gets an ice-blue marker line.
  - Three principles, each with its own inline-SVG marker.
  - The visual is one image (`public/assets/brand/story.jpg`) with a ±24px parallax, desktop and motion only, created through `gsap.matchMedia()`.

## Collection decisions (Task 5)

- **Rail:** `src/js/products.js` renders a native scroll-snap rail. It is aligned with the container on the left and bleeds to the viewport edge on the right.
  - Filter chips (`aria-pressed`) hide cards with `hidden`.
  - Previous/next buttons and a progress thumb.
  - The rail is a focusable region: the arrow keys, Home and End scroll it.
  - Mouse drag works for mouse pointers only and suppresses the click that follows a drag.
  - Category tile links (`data-filter`) preselect a filter.
- **Detail panel:** a native `<dialog>` opened with `showModal()`. It pauses Lenis and locks the page while open, closes on Escape, backdrop click, ✕ or an in-page link, and returns focus to the button that opened it. On mobile it's a bottom sheet. There's no cart.
- **Overflow rule:** any element inside a horizontal scroller that contains `position: absolute` descendants (including `.visually-hidden` text) must be `position: relative`. Otherwise those descendants escape the scroller, widen the page, and real phones zoom out. `.product-card` and `.products__rail` are positioned for this reason.
  - Verify widths with real device emulation (`devices['iPhone 13']`), not only a narrow desktop viewport, because `body { overflow-x: clip }` hides the problem on desktop.

## Showcase decisions (Task 6)

- **Structure:** `src/js/showcase.js` features `getProduct('nova-one-pro')` as one image (`public/assets/brand/showcase-<product id>.jpg`): front view, back view and charging pad. The image itself doesn't change with the active moment; only the moment text highlights.
- **Desktop (1024px and wider):** the visual is `position: sticky` (top = header + 24px) in a column stretched to the row height. The three moments are about 70svh each.
  - An `IntersectionObserver` (root margin `-45% 0px -45% 0px`) sets `data-active="screen|camera|power"`.
  - CSS transitions use only `transform` and `opacity`.
  - Inactive moments use `--slate` text, not opacity, so contrast stays AA.
- **Below 1024px:** a static visual, normal flow, and no observer.
- **Copy rules:** the copy is a design-story placeholder with **no numeric specifications**. Keep it that way.
- **Emphasis:** the dotted electric-blue underline is this section's emphasis treatment.
- **Accessory strip:** a wrapping grid, not a scroller (5, 3 or 2 columns), with labels only.

## Closing sections decisions (Task 7)

- **Gallery** (`src/data/gallery.js`, `src/js/gallery.js`): 8 items with size hints (feature, tall, wide, square).
  - Desktop uses a 12-column dense grid (6×4, 3×4, 6×2, 3×2). Tablet and mobile use a 2-column dense grid. The sizes are chosen so there are no gaps at any width; recheck if you add or remove items.
  - Captions appear on hover or focus. Each button's accessible name includes the caption.
- **Lightbox:** a native `<dialog>`, full-screen.
  - Arrow keys and previous/next buttons wrap around. Touch swipe works on the image.
  - It closes on Escape, ✕ or a click on empty space.
  - `trapTab()` keeps focus inside, and `lockScroll()`/`unlockScroll()` handle the page.
  - Focus returns to the thumbnail of the last image viewed.
- **Shared modal helpers:** `lockScroll`, `unlockScroll` and `trapTab` in `smooth-scroll.js`. The product dialog uses them too.
- **Reviews** (`src/js/reviews.js`): a static three-quote layout, not a slider. Each quote is labelled "Sample content" with a visible notice. No stars, badges or surnames.
- **Call to action and footer** (`src/js/closing.js`):
  - The call to action is a midnight panel inside a light section; its two buttons go to `#products` and `#top`.
  - The footer reads `config.js`. Contact details are plain text and social profiles are non-link chips, all marked as placeholders.
  - Footer category links carry `data-filter`.
  - The footer's back-to-top button reuses the `#top` anchor handling.
- **Emphasis treatments:** outlined text in the gallery, colour shift in reviews, and an ice-blue word with an electric-blue underline in the call to action.

## QA decisions (Task 8)

- **Collection rail:** the region `div.products__rail` scrolls and carries the padding. `ul.products__list` keeps list semantics; `role="region"` on a `<ul>` broke them in axe.
  - Never put percentage padding on the `max-content` list: it resolves to 0.
- **Showcase:** inactive annotation *labels* fade to `opacity: 0` (decorative), not to 0.12, which failed contrast.
- **Hero on short landscape phones** (600–899px wide, at most 500px tall): stage 1 is side by side, so the buttons fit on the first screen.
- **Collection filters:** the chip row on phones fades at its right edge to show it scrolls.
- **Category links** use `white-space: nowrap`.
- **Modals:** the shared helpers `lockScroll`, `unlockScroll` and `trapTab` (`smooth-scroll.js`) are used by both modal dialogs.
- **Regression checks:** device-emulated widths (`isMobile`) plus axe-core. See the README section "Quality checks".

## Files

```
index.html
src/main.js               entry: styles, smooth scroll, reveals, placeholders, sections
src/config.js             brand, tagline, demo contact/social placeholders, currency, HERO_MODE
src/data/*.js             hero stages, products, categories, gallery, reviews (sample content)
src/js/smooth-scroll.js   Lenis + GSAP ticker; scrollToTarget()
src/js/reveal.js          data-reveal utilities
src/js/placeholders.js    designed fallbacks for missing images
src/js/nav.js             header, anchors, mobile menu
src/js/finder.js          device finder (demo)
src/js/hero.js            six-stage hero (immersive + stacked)
src/js/hero-sequence.js   optional canvas frame sequence
src/js/categories.js      category tiles
src/js/story.js           Why Nova brand story
src/js/products.js        collection rail, filters, detail dialog
src/js/showcase.js        signature product details story
src/js/gallery.js         editorial gallery + lightbox
src/js/reviews.js         sample feedback (placeholders)
src/js/closing.js         final CTA panel + footer
src/styles/tokens.css     design tokens
src/styles/base.css       reset, typography, links, selection, skip link, focus
src/styles/components.css buttons, containers, eyebrows, chips, product meta, placeholders
src/styles/sections.css   section layouts
public/assets/{hero,products,gallery}/  final licensed assets (optional)
```

## Build plan (task by task, commit after each)

1. Foundation and brand system (`foundation and brand system`)
2. Navigation and device finder (`navigation and device finder`)
3. Hero scrollytelling, planned and approved first (`hero scrollytelling`)
4. Categories and "Why Nova" story (`categories and brand story`)
5. Product collection and carousel (`product collection`)
6. Signature showcase (`signature product showcase`)
7. Gallery, sample reviews, final CTA and footer (`gallery reviews cta footer`)
8. Responsive QA and final polish (`final responsive QA`)

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the build
```

## Git

- Work on a feature branch and open a Pull Request into `main`.
- Never push directly to `main`.
- Never claim deployment.
