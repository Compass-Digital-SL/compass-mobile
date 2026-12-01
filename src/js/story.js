import { gsap } from './smooth-scroll.js'

const PARALLAX = '(min-width: 900px) and (prefers-reduced-motion: no-preference)'

const principles = [
  {
    id: 'clarity',
    name: 'Clarity',
    text: 'Plain-language explanations of what actually differs between devices, so the choice makes sense.',
    marker: `<circle cx="12" cy="12" r="7" fill="none" stroke="var(--ice-blue)" stroke-width="1.6"/><circle cx="12" cy="12" r="2.2" fill="var(--ice-blue)"/>`,
  },
  {
    id: 'choice',
    name: 'Choice',
    text: 'Phones, tablets, wearables and audio presented side by side, so you can compare before you commit.',
    marker: `<ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="var(--electric-blue)" stroke-width="1.4" transform="rotate(-20 12 12)"/><circle cx="4" cy="15" r="2" fill="var(--electric-blue)"/><circle cx="12" cy="12" r="2" fill="var(--electric-blue)"/><circle cx="20" cy="9" r="2" fill="var(--electric-blue)"/>`,
  },
  {
    id: 'everyday',
    name: 'Everyday use',
    text: 'A focus on how a device fits into a normal day, not on the longest spec sheet.',
    marker: `<rect x="7" y="3" width="10" height="18" rx="3" fill="none" stroke="var(--ice-blue)" stroke-width="1.5"/><circle cx="19.5" cy="5" r="2.6" fill="var(--lime-signal)"/>`,
  },
]

/** Large editorial composition: orbit lines and layered device outlines (no photography). */
const composition = `
  <svg class="story-art" viewBox="0 0 600 600" role="img" aria-label="Illustration: a phone, a tablet and a watch suspended on fine orbital lines" focusable="false">
    <defs>
      <radialGradient id="story-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#397BFF" stop-opacity="0.38"/>
        <stop offset="1" stop-color="#397BFF" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="story-screen" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0" stop-color="#397BFF" stop-opacity="0.85"/>
        <stop offset="0.6" stop-color="#1b3f8f"/>
        <stop offset="1" stop-color="#0b1426"/>
      </linearGradient>
      <linearGradient id="story-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2b3a52"/>
        <stop offset="1" stop-color="#0d1420"/>
      </linearGradient>
    </defs>
    <circle cx="300" cy="300" r="260" fill="url(#story-glow)"/>

    <g class="story-layer" data-depth="-0.6">
      <ellipse cx="300" cy="300" rx="290" ry="110" fill="none" stroke="rgba(185,216,255,0.32)" transform="rotate(-24 300 300)"/>
      <ellipse cx="300" cy="300" rx="250" ry="250" fill="none" stroke="rgba(185,216,255,0.12)" stroke-dasharray="2 8"/>
      <ellipse cx="300" cy="300" rx="296" ry="160" fill="none" stroke="rgba(57,123,255,0.26)" transform="rotate(34 300 300)"/>
      <ellipse cx="300" cy="300" rx="190" ry="60" fill="none" stroke="rgba(185,216,255,0.2)" transform="rotate(10 300 300)"/>
    </g>

    <g class="story-layer" data-depth="-0.3">
      <g transform="rotate(-10 380 250)">
        <rect x="300" y="110" width="210" height="280" rx="24" fill="url(#story-body)" stroke="rgba(185,216,255,0.35)"/>
        <rect x="310" y="120" width="190" height="260" rx="17" fill="url(#story-screen)" opacity="0.55"/>
        <rect x="330" y="150" width="70" height="90" rx="10" fill="rgba(185,216,255,0.16)"/>
        <rect x="410" y="150" width="70" height="40" rx="10" fill="rgba(185,216,255,0.22)"/>
      </g>
    </g>

    <g class="story-layer" data-depth="0.4">
      <g transform="rotate(8 250 330)">
        <rect x="170" y="170" width="160" height="330" rx="34" fill="url(#story-body)" stroke="rgba(185,216,255,0.55)" stroke-width="1.5"/>
        <rect x="178" y="178" width="144" height="314" rx="27" fill="url(#story-screen)"/>
        <rect x="226" y="190" width="48" height="12" rx="6" fill="#05080f"/>
        <circle cx="250" cy="335" r="46" fill="none" stroke="rgba(185,216,255,0.4)"/>
        <path d="M250 296 L259 335 L250 374 L241 335 Z" fill="rgba(233,241,255,0.85)"/>
        <rect x="205" y="440" width="90" height="6" rx="3" fill="rgba(185,216,255,0.45)"/>
      </g>
    </g>

    <g class="story-layer" data-depth="0.9">
      <g transform="translate(440 400) rotate(-12)">
        <rect x="-26" y="-74" width="52" height="40" rx="14" fill="rgba(185,216,255,0.16)"/>
        <rect x="-26" y="34" width="52" height="40" rx="14" fill="rgba(185,216,255,0.16)"/>
        <rect x="-46" y="-46" width="92" height="92" rx="28" fill="url(#story-body)" stroke="rgba(185,216,255,0.55)" stroke-width="1.5"/>
        <rect x="-38" y="-38" width="76" height="76" rx="22" fill="url(#story-screen)"/>
        <circle r="22" fill="none" stroke="#C7F36B" stroke-width="4" stroke-dasharray="96 200" stroke-linecap="round" transform="rotate(-90)"/>
      </g>
      <circle cx="551" cy="226" r="6" fill="#C7F36B"/>
    </g>
  </svg>`

/** "#story": the Why Nova brand section, with desktop-only parallax. */
export function initStory() {
  const section = document.getElementById('story')
  if (!section) return

  section.innerHTML = `
    <div class="container story">
      <div class="story__visual" data-reveal="scale">${composition}</div>
      <div class="story__copy">
        <p class="eyebrow eyebrow--signal" data-reveal="fade">A more considered way to choose</p>
        <h2 class="story__title" id="story-title" data-reveal>Good technology starts with a good <em>fit</em>.</h2>
        <p class="lead story__lead" data-reveal data-reveal-delay="0.05">
          Nova Mobile is a concept store built around comparison, not pressure. Explore device
          types side by side, focus on what matters to you, and choose at your own pace.
        </p>
        <ul class="story__principles" role="list" data-reveal-group data-reveal-stagger="0.1">
          ${principles
            .map(
              (p) => `
            <li class="principle principle--${p.id}">
              <svg class="principle__marker" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p.marker}</svg>
              <div>
                <h3 class="principle__name">${p.name}</h3>
                <p class="principle__text">${p.text}</p>
              </div>
            </li>`,
            )
            .join('')}
        </ul>
        <a class="btn btn--primary story__cta" href="#finder" data-reveal data-reveal-delay="0.1">
          Find your fit <span class="btn__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'story-title')
  section.removeAttribute('aria-label')

  const mm = gsap.matchMedia()
  mm.add(PARALLAX, () => {
    section.querySelectorAll('.story-layer').forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth)
      gsap.fromTo(
        layer,
        { y: 40 * depth },
        {
          y: -40 * depth,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  })
}
