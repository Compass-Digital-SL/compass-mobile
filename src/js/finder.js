import { formatSamplePrice } from '../config.js'
import { finderPreferences, getProduct } from '../data/products.js'
import { gsap, prefersReducedMotion } from './smooth-scroll.js'

const icons = {
  camera: `<rect x="3" y="6" width="18" height="14" rx="4"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6 10 3.5h4L15.5 6"/>`,
  battery: `<rect x="3" y="7" width="16" height="10" rx="3"/><path d="M21 10.5v3"/><path d="M11.5 9 9 12.5h4L10.5 16"/>`,
  performance: `<rect x="6" y="6" width="12" height="12" rx="3"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>`,
  value: `<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.2 6.2a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.5"/>`,
}

const icon = (id) =>
  `<svg class="finder-option__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[id]}</svg>`

const label = (category) =>
  ({ smartphones: 'Smartphone', tablets: 'Tablet', wearables: 'Wearable', audio: 'Audio' })[category] ??
  category

function emptyState() {
  return `
    <div class="finder-result__empty">
      <svg class="finder-result__orbit" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="100" rx="92" ry="34" transform="rotate(-18 100 100)"/>
        <circle cx="100" cy="100" r="66" class="is-faint"/>
        <rect x="80" y="62" width="40" height="76" rx="10" class="is-device"/>
        <circle cx="184" cy="72" r="3.5" class="is-signal"/>
      </svg>
      <p class="finder-result__empty-title">Your starting point will appear here.</p>
      <p class="finder-result__empty-text">Choose one priority. We’ll suggest a sample device to explore first.</p>
    </div>`
}

function resultState(pref) {
  const p = getProduct(pref.pick)
  const alternates = pref.alternates.map(getProduct).filter(Boolean)
  return `
    <div class="finder-result__head">
      <span class="chip chip--sample">Demo suggestion</span>
      <span class="finder-result__basis">Based on: <strong>${pref.label}</strong></span>
    </div>
    <div class="finder-result__pick">
      <div class="finder-result__media">
        <img src="${p.image}" alt="${p.alt}" loading="lazy" data-ph="${p.silhouette}" data-ph-tone="graphite" data-ph-label="${p.name} · image placeholder" />
      </div>
      <div class="finder-result__info">
        <p class="finder-result__category">${label(p.category)}</p>
        <h3 class="finder-result__name" tabindex="-1">${p.name}</h3>
        <p class="finder-result__reason">${pref.reason}</p>
        <ul class="finder-result__features" role="list">
          ${p.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
        <p class="finder-result__price">
          <span class="finder-result__amount">${formatSamplePrice(p.samplePrice)}</span>
          <span class="finder-result__price-note">sample price</span>
        </p>
      </div>
    </div>
    <div class="finder-result__alts">
      <p class="finder-result__alts-title">Also worth a look</p>
      <ul class="finder-result__alt-list" role="list">
        ${alternates
          .map(
            (a) => `
          <li class="finder-alt">
            <span class="finder-alt__name">${a.name}</span>
            <span class="finder-alt__cat">${label(a.category)}</span>
          </li>`,
          )
          .join('')}
      </ul>
    </div>
    <div class="finder-result__actions">
      <a class="btn btn--primary" href="#products">Explore devices <span class="btn__arrow" aria-hidden="true">→</span></a>
      <button class="btn btn--ghost-light" type="button" data-finder-reset>Change preference</button>
    </div>`
}

/** "Find your next device": one question, local sample data, no network. */
export function initFinder() {
  const section = document.getElementById('finder')
  if (!section) return

  section.innerHTML = `
    <div class="container finder">
      <div class="finder__intro">
        <p class="eyebrow" data-reveal="fade">Find your next device</p>
        <h2 class="finder__title em-marker" data-reveal>Start with what <em>matters</em>.</h2>
        <p class="lead finder__lead" data-reveal data-reveal-delay="0.05">
          One quick question and we’ll point you to a sensible place to begin. Then explore the
          full collection at your own pace.
        </p>
        <div class="finder__question" data-reveal data-reveal-delay="0.1">
          <h3 class="finder__question-title" id="finder-question">What matters most to you?</h3>
          <div class="finder__options" role="group" aria-labelledby="finder-question">
            ${finderPreferences
              .map(
                (pref) => `
              <button class="finder-option" type="button" aria-pressed="false" data-pref="${pref.id}">
                ${icon(pref.id)}
                <span class="finder-option__text">
                  <span class="finder-option__label">${pref.label}</span>
                  <span class="finder-option__hint">${pref.hint}</span>
                </span>
              </button>`,
              )
              .join('')}
          </div>
        </div>
        <p class="finder__note">
          Demo suggestions use local sample data to show how the interface works. They are not a
          personalised matching engine, and nothing you choose is sent or stored.
        </p>
      </div>

      <div class="finder-result on-dark" data-reveal="scale">
        <div class="finder-result__live" aria-live="polite" aria-atomic="true"></div>
      </div>
    </div>`

  const options = [...section.querySelectorAll('.finder-option')]
  const live = section.querySelector('.finder-result__live')
  live.innerHTML = emptyState()

  function render(html, focusSelector) {
    const swap = () => {
      live.innerHTML = html
      if (focusSelector) live.querySelector(focusSelector)?.focus({ preventScroll: true })
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          live.children,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' },
        )
      }
    }
    if (prefersReducedMotion() || !live.children.length) return swap()
    gsap.to(live.children, { opacity: 0, y: -8, duration: 0.18, ease: 'power1.in', onComplete: swap })
  }

  function select(id) {
    const pref = finderPreferences.find((p) => p.id === id)
    if (!pref) return
    options.forEach((o) => o.setAttribute('aria-pressed', String(o.dataset.pref === id)))
    render(resultState(pref))
  }

  function reset() {
    options.forEach((o) => o.setAttribute('aria-pressed', 'false'))
    render(emptyState())
    options[0].focus()
  }

  section.addEventListener('click', (e) => {
    const option = e.target.closest('.finder-option')
    if (option) {
      if (option.getAttribute('aria-pressed') === 'true') return
      select(option.dataset.pref)
      return
    }
    if (e.target.closest('[data-finder-reset]')) reset()
  })
}
