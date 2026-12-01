import { getProduct } from '../data/products.js'

const DESKTOP = '(min-width: 1024px)'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/**
 * Design-story placeholders for the featured sample device. Deliberately
 * free of numeric specifications (no megapixels, refresh rates, battery hours).
 */
const moments = [
  {
    id: 'screen',
    title: 'A screen made for focus',
    text: 'A large, bright display that keeps text crisp and colours natural, so reading, browsing and watching all feel comfortable.',
  },
  {
    id: 'camera',
    title: 'A camera ready for the everyday',
    text: 'A multi-lens camera system shaped around what you actually capture: people, places, plates of food and soft evening light.',
  },
  {
    id: 'power',
    title: 'Power that fits your pace',
    text: 'Designed with long days in mind, with charging options that suit how and where you like to top up.',
  },
]

const accessories = [
  {
    id: 'charger',
    name: 'Charging pad',
    art: `<ellipse cx="32" cy="38" rx="22" ry="9"/><ellipse cx="32" cy="35" rx="22" ry="9" class="acc-fill"/><circle cx="32" cy="35" r="3" class="acc-dot"/>`,
  },
  {
    id: 'case',
    name: 'Protective case',
    art: `<rect x="20" y="8" width="24" height="48" rx="7"/><rect x="24" y="12" width="10" height="12" rx="3" class="acc-fill"/>`,
  },
  {
    id: 'buds',
    name: 'Earbuds',
    art: `<rect x="14" y="30" width="36" height="24" rx="12"/><path d="M24 12a6 6 0 1 1 4 10l-1 8h-3l-1-9a6 6 0 0 1 1-9z" class="acc-fill"/><path d="M40 12a6 6 0 1 0-4 10l1 8h3l1-9a6 6 0 0 0-1-9z" class="acc-fill"/>`,
  },
  {
    id: 'cable',
    name: 'Braided cable',
    art: `<path d="M14 50c10 0 10-14 20-14s10 14 20 14"/><rect x="8" y="46" width="10" height="8" rx="2" class="acc-fill"/><rect x="46" y="10" width="8" height="12" rx="2" class="acc-fill"/><path d="M50 22v8c0 4-4 6-8 6"/>`,
  },
  {
    id: 'band',
    name: 'Watch band',
    art: `<rect x="24" y="6" width="16" height="52" rx="8"/><rect x="20" y="22" width="24" height="20" rx="7" class="acc-fill"/><circle cx="32" cy="50" r="1.6" class="acc-dot"/><circle cx="32" cy="14" r="1.6" class="acc-dot"/>`,
  },
]

/** Layered SVG composition: front and back views, charging ring, annotations. */
function visualMarkup(p) {
  return `
    <svg class="sc-art" viewBox="0 0 600 640" role="img" focusable="false"
      aria-label="Illustration of the ${escape(p.name)} concept phone from the front and back, resting above a charging pad">
      <defs>
        <linearGradient id="sc-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style="stop-color: var(--graphite)"/>
          <stop offset="1" style="stop-color: var(--midnight)"/>
        </linearGradient>
        <linearGradient id="sc-back" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style="stop-color: var(--white)"/>
          <stop offset="1" style="stop-color: var(--ice-blue)"/>
        </linearGradient>
        <linearGradient id="sc-screen" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" style="stop-color: var(--electric-blue)"/>
          <stop offset="1" style="stop-color: var(--midnight)"/>
        </linearGradient>
        <radialGradient id="sc-shadow">
          <stop offset="0" style="stop-color: var(--midnight); stop-opacity: 0.22"/>
          <stop offset="1" style="stop-color: var(--midnight); stop-opacity: 0"/>
        </radialGradient>
      </defs>

      <g class="sc-orbits" aria-hidden="true">
        <ellipse cx="300" cy="330" rx="280" ry="96" transform="rotate(-14 300 330)"/>
        <circle cx="300" cy="330" r="236" class="is-dashed"/>
      </g>

      <ellipse cx="300" cy="604" rx="190" ry="20" fill="url(#sc-shadow)"/>

      <g class="sc-power">
        <ellipse cx="300" cy="590" rx="130" ry="17" class="sc-pad"/>
        <ellipse cx="300" cy="586" rx="96" ry="11" class="sc-ring"/>
        <circle cx="396" cy="586" r="4" class="sc-signal"/>
      </g>

      <g class="sc-back">
        <rect x="292" y="80" width="206" height="440" rx="44" fill="url(#sc-back)" class="sc-edge"/>
        <rect x="312" y="102" width="112" height="124" rx="32" class="sc-module"/>
        <g class="sc-lenses">
          <circle cx="344" cy="134" r="20" class="sc-lens"/>
          <circle cx="392" cy="134" r="20" class="sc-lens"/>
          <circle cx="344" cy="190" r="20" class="sc-lens"/>
          <circle cx="344" cy="134" r="27" class="sc-lens-ring"/>
          <circle cx="392" cy="134" r="27" class="sc-lens-ring"/>
          <circle cx="344" cy="190" r="27" class="sc-lens-ring"/>
          <circle cx="392" cy="190" r="7" class="sc-flash"/>
        </g>
      </g>

      <g class="sc-front">
        <rect x="120" y="120" width="214" height="450" rx="44" fill="url(#sc-front)" class="sc-edge-dark"/>
        <rect x="130" y="130" width="194" height="430" rx="36" fill="url(#sc-screen)"/>
        <rect x="130" y="130" width="194" height="430" rx="36" class="sc-screen-glow"/>
        <rect x="200" y="144" width="54" height="14" rx="7" class="sc-island"/>
        <rect x="160" y="420" width="134" height="8" rx="4" class="sc-ui"/>
        <rect x="180" y="440" width="94" height="6" rx="3" class="sc-ui is-faint"/>
        <path d="M146 150 L250 150 L160 470 L146 470 Z" class="sc-sheen"/>
      </g>

      <g class="sc-anno sc-anno--screen" aria-hidden="true">
        <path d="M220 300 L120 300 L70 250"/>
        <circle cx="220" cy="300" r="5"/>
        <text x="40" y="236">Display</text>
      </g>
      <g class="sc-anno sc-anno--camera" aria-hidden="true">
        <path d="M392 134 L470 60 L560 60"/>
        <circle cx="392" cy="134" r="5"/>
        <text x="482" y="48">Camera</text>
      </g>
      <g class="sc-anno sc-anno--power" aria-hidden="true">
        <path d="M396 586 L470 630 L572 630"/>
        <circle cx="396" cy="586" r="5"/>
        <text x="486" y="618">Power</text>
      </g>
    </svg>`
}

/** "#showcase": the signature product details story. */
export function initShowcase() {
  const section = document.getElementById('showcase')
  if (!section) return
  const p = getProduct('nova-one-pro')
  if (!p) return

  section.innerHTML = `
    <div class="container">
      <header class="sc__head">
        <p class="eyebrow" data-reveal="fade">The details that matter</p>
        <h2 class="sc__title" id="showcase-title" data-reveal>Designed around how you <em>use</em> it.</h2>
        <p class="lead sc__lead" data-reveal data-reveal-delay="0.05">
          A closer look at ${escape(p.name)}, one of our sample concept devices.
        </p>
        <p class="sc__notice" data-reveal data-reveal-delay="0.08">
          <span class="chip chip--sample">Design story · sample content</span>
          Illustrative descriptions, not verified specifications.
        </p>
      </header>

      <div class="sc__body">
        <div class="sc__visual-col">
          <div class="sc__visual" data-reveal="scale">${visualMarkup(p)}</div>
        </div>
        <div class="sc__moments">
          ${moments
            .map(
              (m, i) => `
            <article class="sc-moment" data-moment="${m.id}" aria-labelledby="sc-${m.id}">
              <p class="sc-moment__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
              <h3 class="sc-moment__title" id="sc-${m.id}">${m.title}</h3>
              <p class="sc-moment__text">${m.text}</p>
            </article>`,
            )
            .join('')}
          <a class="text-link sc__link" href="#products">Explore the collection <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <div class="sc__accessories">
        <div class="sc__acc-head">
          <h3 class="sc__acc-title">Pairs well with</h3>
          <p class="sc__acc-note">Concept illustrations of everyday accessories.</p>
        </div>
        <ul class="sc__acc-grid" role="list" data-reveal-group data-reveal-stagger="0.06">
          ${accessories
            .map(
              (a) => `
            <li class="acc-tile">
              <svg class="acc-tile__art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${a.art}</svg>
              <span class="acc-tile__name">${a.name}</span>
            </li>`,
            )
            .join('')}
        </ul>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'showcase-title')
  section.removeAttribute('aria-label')

  /* Desktop: the moment crossing mid-viewport drives the sticky visual. */
  const visual = section.querySelector('.sc__visual')
  const articles = [...section.querySelectorAll('.sc-moment')]
  const desktop = window.matchMedia(DESKTOP)
  let observer = null

  function setActive(id) {
    visual.dataset.active = id
    articles.forEach((a) => a.classList.toggle('is-active', a.dataset.moment === id))
  }

  function enable() {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.moment))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    articles.forEach((a) => observer.observe(a))
    setActive(articles[0].dataset.moment)
  }

  function disable() {
    observer?.disconnect()
    observer = null
    delete visual.dataset.active
    articles.forEach((a) => a.classList.remove('is-active'))
  }

  const apply = () => (desktop.matches ? enable() : disable())
  desktop.addEventListener('change', () => {
    disable()
    apply()
  })
  apply()
}
