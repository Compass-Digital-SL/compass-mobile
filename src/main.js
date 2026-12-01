import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/sections.css'

import { config, formatSamplePrice } from './config.js'
import { products } from './data/products.js'
import { initSmoothScroll, ScrollTrigger } from './js/smooth-scroll.js'
import { initReveals } from './js/reveal.js'
import { createPlaceholder, initPlaceholders } from './js/placeholders.js'

/* ---------------------------------------------------------------------
   TEMPORARY STYLEGUIDE RENDERING (Task 1 only; removed in Task 2)
   --------------------------------------------------------------------- */
function renderStyleguide() {
  const swatches = [
    ['Midnight', '--midnight', '#101827'],
    ['Graphite', '--graphite', '#202B3B'],
    ['Electric Blue', '--electric-blue', '#397BFF'],
    ['Ice Blue', '--ice-blue', '#B9D8FF'],
    ['Cloud', '--cloud', '#F3F6FA'],
    ['White', '--white', '#FFFFFF'],
    ['Slate', '--slate', '#657286'],
    ['Line', '--line', '#DCE3EC'],
    ['Lime Signal', '--lime-signal', '#C7F36B'],
    ['Blue Action (derived)', '--blue-action', '#2F6BEB'],
  ]
  const swatchRoot = document.getElementById('sg-swatches')
  if (swatchRoot) {
    swatchRoot.innerHTML = swatches
      .map(
        ([name, token, hex]) => `
        <div class="sg-swatch">
          <div class="sg-swatch__chip" style="background: var(${token})"></div>
          <strong>${name}</strong>
          <code>${token} · ${hex}</code>
        </div>`,
      )
      .join('')
  }

  const cardRoot = document.getElementById('sg-cards')
  if (cardRoot) {
    cardRoot.innerHTML = products
      .slice(0, 2)
      .map(
        (p) => `
        <article class="product-card">
          <div class="product-card__media">
            <img src="${p.image}" alt="${p.alt}" loading="lazy" data-ph="${p.silhouette}" data-ph-tone="cloud" data-ph-label="${p.name} · image placeholder" />
          </div>
          <div class="product-card__body">
            <div class="product-meta">
              <span class="product-meta__category">${p.category}</span>
              <span class="chip chip--sample">Sample</span>
            </div>
            <h3 class="product-card__name">${p.name}</h3>
            <p class="product-card__tagline">${p.tagline}</p>
            <ul class="product-meta__features">${p.features.map((f) => `<li class="chip chip--tag">${f}</li>`).join('')}</ul>
            <div class="product-meta">
              <span class="product-meta__price">${formatSamplePrice(p.samplePrice)}</span>
              <span>sample price</span>
            </div>
          </div>
        </article>`,
      )
      .join('')
  }

  const phRoot = document.getElementById('sg-placeholders')
  if (phRoot) {
    const demo = [
      ['phone', 'midnight'],
      ['tablet', 'cloud'],
      ['watch', 'ice'],
      ['buds', 'graphite'],
      ['fold', 'midnight'],
      ['camera', 'cloud'],
    ]
    demo.forEach(([silhouette, tone]) => {
      phRoot.append(
        createPlaceholder({
          silhouette,
          tone,
          label: `${silhouette} · ${tone} placeholder`,
          alt: `Placeholder for a ${silhouette} image`,
        }),
      )
    })
  }
}

renderStyleguide()

initPlaceholders()
initSmoothScroll()
initReveals()

// Fonts and late images change layout: keep ScrollTrigger positions accurate.
document.fonts?.ready.then(() => ScrollTrigger.refresh())
window.addEventListener('load', () => ScrollTrigger.refresh())

document.documentElement.dataset.demo = String(config.demo.isDemo)
