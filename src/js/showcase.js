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

/** Front and back views above a charging pad; placeholder if the file is missing. */
function visualMarkup(p) {
  return `
    <img class="sc-art" src="./assets/brand/showcase-${escape(p.id)}.jpg"
      alt="The ${escape(p.name)} concept phone from the front and back, resting above a charging pad"
      loading="lazy" decoding="async"
      data-ph="${escape(p.silhouette)}" data-ph-tone="cloud" data-ph-label="${escape(p.name)} · image placeholder" />`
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
