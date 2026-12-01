# compass-mobile

Compass Digital concept landing page for **Meridian Mobile**, a fictional premium mobile phone retailer.

> This is an independent concept design by Compass Digital. Meridian Mobile is a fictional brand and is not affiliated with any real business or device manufacturer. Devices shown are original illustrations. No prices, reviews, statistics or real product claims are used.

## Concept: "True North"

Choosing a phone is navigation. The page is a compass: as you scroll, a pointer swings through four priorities (Capture, Endurance, Work, Value), the device screen changes to match, and a short Phone Finder points you to a tier.

| # | Scene | Behaviour (desktop, motion allowed) |
|---|---|---|
| 0–1 | Arrival + Hero | Compass ring draws itself on load; pinned, dial turns and device tilts on scroll |
| 2 | Your bearing | Pinned; pointer swings N/E/S/W, screen and caption crossfade |
| 3 | Inside the device | Pinned exploded view; five layers separate in 3D |
| 4 | The range | Vertical scroll drives a horizontal track of four tiers |
| 5 | Services | Light "daylight" section, staggered reveal (concept offerings) |
| 6 | Phone Finder | 3-step client-side quiz with an illustrative recommendation |
| 7 | Final CTA | Needle settles toward a demo email form (nothing is sent) |

Below 769px wide, or with `prefers-reduced-motion: reduce`, pins and scrubbing are disabled and scenes use static stacked layouts.

## Stack

- Vite 6 + React 19 + TypeScript
- GSAP 3 + ScrollTrigger (`src/hooks/useScene.ts` wraps `gsap.matchMedia` per section)
- Self-hosted variable fonts via Fontsource (Fraunces, Inter Tight)
- Plain CSS with design tokens (`src/styles/tokens.css`)

## Structure

```
src/
  content/     brand strings, page copy, finder logic (edit copy here)
  components/  Header, CompassRing, Device (SVG), ProgressBearing
  scenes/      Hero, Bearing, Inside, Range, Services, Finder, FinalCta, Footer
  hooks/       useScene (GSAP scoping, responsive and reduced-motion handling)
  styles/      tokens.css, global.css
```

## Scripts

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run lint
npm run preview    # serve the production build
```

The build is a static site (`dist/`) with relative asset paths, so it can be hosted on any static host. No deployment is configured in this repository.
