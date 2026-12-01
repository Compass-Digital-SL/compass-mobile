import { formatSamplePrice } from '../config.js'
import { getProduct, productCategories, products } from '../data/products.js'
import { gsap, lockScroll, prefersReducedMotion, trapTab, unlockScroll } from './smooth-scroll.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const categoryLabel = {
  smartphones: 'Smartphone',
  tablets: 'Tablet',
  wearables: 'Wearable',
  audio: 'Audio',
}

const toneFor = (p, i) => (p.featured ? 'midnight' : i % 2 ? 'ice' : 'cloud')

function cardMarkup(p, i) {
  return `
    <li class="products__item" data-category="${p.category}">
      <article class="product-card${p.featured ? ' product-card--featured' : ''}" aria-labelledby="pc-${p.id}">
        <div class="product-card__media">
          <img src="${p.image}" alt="${escape(p.alt)}" loading="lazy" decoding="async" draggable="false"
            data-ph="${p.silhouette}" data-ph-tone="${toneFor(p, i)}" data-ph-label="${escape(p.name)} · image placeholder" />
          ${p.featured ? '<span class="featured-tag">Featured</span>' : ''}
        </div>
        <div class="product-card__body">
          <div class="product-meta">
            <span class="product-meta__category">${categoryLabel[p.category] ?? p.category}</span>
            <span class="chip chip--sample">Sample</span>
          </div>
          <h3 class="product-card__name" id="pc-${p.id}">${escape(p.name)}</h3>
          <p class="product-card__tagline">${escape(p.tagline)}</p>
          <ul class="product-meta__features" role="list">
            ${p.features.map((f) => `<li class="chip chip--tag">${escape(f)}</li>`).join('')}
          </ul>
          <div class="product-card__foot">
            <p class="product-card__price">
              <span class="product-meta__price">${formatSamplePrice(p.samplePrice)}</span>
              <span class="product-card__price-note">sample price</span>
            </p>
            <button class="btn btn--secondary btn--sm product-card__cta" type="button" data-product="${p.id}"
              aria-haspopup="dialog">Explore device<span class="visually-hidden">: ${escape(p.name)}</span></button>
          </div>
        </div>
      </article>
    </li>`
}

function dialogMarkup(p) {
  return `
    <div class="pd__inner">
      <button class="pd__close" type="button" data-pd-close aria-label="Close device details">
        <span aria-hidden="true">✕</span>
      </button>
      <div class="pd__media">
        <img src="${p.image}" alt="${escape(p.alt)}" decoding="async"
          data-ph="${p.silhouette}" data-ph-tone="midnight" data-ph-label="${escape(p.name)} · image placeholder" />
      </div>
      <div class="pd__body">
        <div class="product-meta">
          <span class="product-meta__category">${categoryLabel[p.category] ?? p.category}</span>
          <span class="chip chip--sample">Sample information</span>
        </div>
        <h2 class="pd__title" id="pd-title">${escape(p.name)}</h2>
        <p class="pd__tagline">${escape(p.tagline)}</p>
        <h3 class="pd__subhead">Highlights</h3>
        <ul class="pd__features" role="list">
          ${p.features.map((f) => `<li>${escape(f)}</li>`).join('')}
        </ul>
        <p class="pd__price">
          <span class="product-meta__price">${formatSamplePrice(p.samplePrice)}</span>
          <span class="product-card__price-note">sample price · not a real offer</span>
        </p>
        <p class="pd__note">
          Sample information for a concept product. No purchase, stock or delivery details are shown.
        </p>
        <div class="pd__actions">
          <a class="btn btn--primary" href="#finder">Find your fit</a>
          <a class="btn btn--secondary" href="#cta">Ask about this device</a>
        </div>
      </div>
    </div>`
}

/** "#products": filterable sample collection on a scroll-snap rail. */
export function initProducts() {
  const section = document.getElementById('products')
  if (!section) return

  section.innerHTML = `
    <div class="container products__head">
      <p class="eyebrow" data-reveal="fade">The collection</p>
      <h2 class="products__title" id="products-title" data-reveal>Find your next everyday <em>essential</em>.</h2>
      <p class="products__notice" data-reveal data-reveal-delay="0.05">
        <span class="chip chip--sample">Sample catalogue</span>
        Concept products and sample prices for demonstration only. Not real offers.
      </p>
      <div class="products__toolbar" data-reveal data-reveal-delay="0.1">
        <div class="products__filters" role="group" aria-label="Filter by category">
          ${productCategories
            .map(
              (c, i) =>
                `<button class="chip" type="button" data-filter-chip="${c.id}" aria-pressed="${i === 0}">${c.label}</button>`,
            )
            .join('')}
        </div>
        <p class="products__count" aria-live="polite"></p>
      </div>
    </div>
    <div class="products__rail" role="region" aria-label="Sample device collection, scrollable" tabindex="0">
      <ul class="products__list" role="list">
        ${products.map(cardMarkup).join('')}
      </ul>
    </div>
    <div class="container products__controls">
      <div class="products__progress" aria-hidden="true"><span class="products__thumb"></span></div>
      <div class="products__buttons">
        <button class="round-btn" type="button" data-rail="prev" aria-label="Previous devices">
          <span aria-hidden="true">←</span>
        </button>
        <button class="round-btn" type="button" data-rail="next" aria-label="Next devices">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'products-title')
  section.removeAttribute('aria-label')

  const rail = section.querySelector('.products__rail')
  const items = [...rail.querySelectorAll('.products__item')]
  const chips = [...section.querySelectorAll('[data-filter-chip]')]
  const count = section.querySelector('.products__count')
  const prev = section.querySelector('[data-rail="prev"]')
  const next = section.querySelector('[data-rail="next"]')
  const thumb = section.querySelector('.products__thumb')
  const smooth = () => (prefersReducedMotion() ? 'auto' : 'smooth')

  /* ---------------- Rail metrics, controls, progress ---------------- */
  function step() {
    const first = items.find((i) => !i.hidden)
    if (!first) return rail.clientWidth
    const list = rail.querySelector('.products__list')
    return first.offsetWidth + (parseFloat(getComputedStyle(list).columnGap) || 0)
  }

  let ticking = false
  function updateControls() {
    ticking = false
    const max = rail.scrollWidth - rail.clientWidth
    const atStart = rail.scrollLeft <= 2
    const atEnd = rail.scrollLeft >= max - 2
    for (const [btn, off] of [
      [prev, atStart],
      [next, atEnd || max <= 2],
    ]) {
      btn.disabled = off
      btn.setAttribute('aria-disabled', String(off))
    }
    const visible = max > 0 ? rail.clientWidth / rail.scrollWidth : 1
    const pos = max > 0 ? rail.scrollLeft / max : 0
    thumb.style.width = `${Math.max(visible * 100, 12)}%`
    thumb.style.transform = `translateX(${pos * (100 / Math.max(visible, 0.12) - 100)}%)`
  }
  const requestUpdate = () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(updateControls)
    }
  }
  rail.addEventListener('scroll', requestUpdate, { passive: true })
  window.addEventListener('resize', requestUpdate)

  prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: smooth() }))
  next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: smooth() }))

  rail.addEventListener('keydown', (e) => {
    if (e.target !== rail) return
    const moves = {
      ArrowRight: () => rail.scrollBy({ left: step(), behavior: smooth() }),
      ArrowLeft: () => rail.scrollBy({ left: -step(), behavior: smooth() }),
      Home: () => rail.scrollTo({ left: 0, behavior: smooth() }),
      End: () => rail.scrollTo({ left: rail.scrollWidth, behavior: smooth() }),
    }
    if (moves[e.key]) {
      e.preventDefault()
      moves[e.key]()
    }
  })

  /* ---------------- Filtering ---------------- */
  function setCount(filter) {
    const n = items.filter((i) => !i.hidden).length
    const label = productCategories.find((c) => c.id === filter)?.label
    count.textContent = `Showing ${n} sample ${n === 1 ? 'device' : 'devices'}${filter !== 'all' ? ` · ${label}` : ''}`
  }

  function applyFilter(filter) {
    if (!productCategories.some((c) => c.id === filter)) return
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filterChip === filter)))
    const swap = () => {
      items.forEach((i) => (i.hidden = filter !== 'all' && i.dataset.category !== filter))
      rail.scrollLeft = 0
      setCount(filter)
      updateControls()
    }
    if (prefersReducedMotion()) return swap()
    gsap.to(rail, {
      opacity: 0,
      y: 8,
      duration: 0.15,
      ease: 'power1.in',
      onComplete: () => {
        swap()
        gsap.fromTo(rail, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' })
      },
    })
  }

  section.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter-chip]')
    if (chip && chip.getAttribute('aria-pressed') !== 'true') applyFilter(chip.dataset.filterChip)
  })

  // "Browse …" links on the category tiles preselect a filter.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-filter][href="#products"]')
    if (link) applyFilter(link.dataset.filter)
  })

  /* ---------------- Mouse drag (desktop) ---------------- */
  let drag = null
  let suppressClick = false

  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a, button')) return
    drag = { x: e.clientX, left: rail.scrollLeft, active: false, id: e.pointerId }
  })

  rail.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const dx = e.clientX - drag.x
    if (!drag.active && Math.abs(dx) > 6) {
      drag.active = true
      rail.classList.add('is-dragging')
      rail.setPointerCapture(e.pointerId)
      window.getSelection()?.removeAllRanges()
    }
    if (drag.active) rail.scrollLeft = drag.left - dx
  })

  const endDrag = () => {
    if (!drag) return
    if (drag.active) {
      suppressClick = true
      setTimeout(() => (suppressClick = false), 0)
      rail.classList.remove('is-dragging')
      // Settle onto the nearest card once snapping is back on.
      const s = step()
      rail.scrollTo({ left: Math.round(rail.scrollLeft / s) * s, behavior: smooth() })
    }
    drag = null
  }
  rail.addEventListener('pointerup', endDrag)
  rail.addEventListener('pointercancel', endDrag)
  rail.addEventListener(
    'click',
    (e) => {
      if (suppressClick) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )

  /* ---------------- Detail dialog ---------------- */
  const dialog = document.createElement('dialog')
  dialog.className = 'product-dialog'
  dialog.setAttribute('aria-labelledby', 'pd-title')
  document.body.append(dialog)
  let opener = null
  let returnFocus = true


  function openDialog(id, trigger) {
    const p = getProduct(id)
    if (!p) return
    opener = trigger
    returnFocus = true
    dialog.innerHTML = dialogMarkup(p)
    lockScroll()
    dialog.showModal()
    dialog.querySelector('[data-pd-close]').focus()
  }

  function closeDialog({ restore = true } = {}) {
    returnFocus = restore
    unlockScroll()
    if (dialog.open) dialog.close()
  }

  dialog.addEventListener('keydown', (e) => trapTab(e, dialog))

  dialog.addEventListener('close', () => {
    unlockScroll()
    if (returnFocus) opener?.focus({ preventScroll: true })
  })

  dialog.addEventListener('click', (e) => {
    // A click on the dialog element itself is a click on the backdrop.
    if (e.target === dialog || e.target.closest('[data-pd-close]')) return closeDialog()
    // In-page links close the panel; nav.js then scrolls to and focuses the target.
    if (e.target.closest('a[href^="#"]')) closeDialog({ restore: false })
  })

  rail.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-product]')
    if (btn) openDialog(btn.dataset.product, btn)
  })

  setCount('all')
  updateControls()
}
