import { categories } from '../data/categories.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Per-tile surface and composition: deliberately different for each category. */
const layouts = {
  smartphones: { variant: 'feature', tone: 'midnight' },
  tablets: { variant: 'stack', tone: 'cloud' },
  wearables: { variant: 'side', tone: 'ice' },
  audio: { variant: 'strip', tone: 'graphite' },
}

const linkLabel = {
  smartphones: 'Browse smartphones',
  tablets: 'Browse tablets',
  wearables: 'Browse wearables',
  audio: 'Browse audio & accessories',
}

function tileMarkup(cat, i) {
  const { variant, tone } = layouts[cat.id] ?? { variant: 'stack', tone: 'cloud' }
  const dark = tone === 'midnight' || tone === 'graphite'
  return `
    <article class="cat-tile cat-tile--${variant} cat-tile--${tone}${dark ? ' on-dark' : ''}" aria-labelledby="cat-${cat.id}">
      <div class="cat-tile__media">
        <img src="${cat.image}" alt="${escape(cat.alt)}" loading="lazy" decoding="async"
          data-ph="${cat.silhouette}" data-ph-tone="${tone}" data-ph-label="${escape(cat.name)} · image placeholder" />
      </div>
      <div class="cat-tile__body">
        <p class="cat-tile__index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
        <h3 class="cat-tile__name" id="cat-${cat.id}">${escape(cat.name)}</h3>
        <p class="cat-tile__line">${escape(cat.line)}</p>
        <p class="cat-tile__desc">${escape(cat.description)}</p>
        <a class="text-link cat-tile__link" href="#products" data-filter="${cat.id}">
          ${linkLabel[cat.id] ?? `Browse ${escape(cat.name)}`} <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>`
}

/** "#categories": four distinct editorial tiles that lead into the collection. */
export function initCategories() {
  const section = document.getElementById('categories')
  if (!section) return

  section.innerHTML = `
    <div class="container">
      <header class="cats__head">
        <p class="eyebrow" data-reveal="fade">Shop by category</p>
        <h2 class="cats__title em-color" id="categories-title" data-reveal>Four ways into the <em>collection</em>.</h2>
        <p class="lead cats__lead" data-reveal data-reveal-delay="0.05">
          Start with the kind of device you’re looking for, then narrow it down.
        </p>
      </header>
      <div class="cats__grid" data-reveal-group data-reveal-stagger="0.1">
        ${categories.map(tileMarkup).join('')}
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'categories-title')
  section.removeAttribute('aria-label')
}
