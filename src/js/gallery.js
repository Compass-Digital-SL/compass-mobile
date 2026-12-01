import { gallery } from '../data/gallery.js'
import { lockScroll, trapTab, unlockScroll } from './smooth-scroll.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const imgMarkup = (g, { lazy = true } = {}) =>
  `<img src="${g.image}" alt="${escape(g.alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async" draggable="false"
    data-ph="${g.silhouette}" data-ph-tone="${g.tone}" data-ph-label="${escape(g.caption)} · image placeholder" />`

/** "#gallery": editorial grid with an accessible lightbox. */
export function initGallery() {
  const section = document.getElementById('gallery')
  if (!section) return

  section.innerHTML = `
    <div class="container">
      <header class="gal__head">
        <p class="eyebrow" data-reveal="fade">Inside the Nova world</p>
        <h2 class="gal__title" id="gallery-title" data-reveal>A closer look at the <em>details</em>.</h2>
      </header>
      <ul class="gal__grid" role="list">
        ${gallery
          .map(
            (g, i) => `
          <li class="gal-item gal-item--${g.size}" data-reveal="mask" data-reveal-delay="${(i % 4) * 0.06}">
            <button class="gal-item__btn" type="button" data-index="${i}" aria-haspopup="dialog">
              ${imgMarkup(g)}
              <span class="gal-item__caption">${escape(g.caption)}</span>
              <span class="visually-hidden">: open image ${i + 1} of ${gallery.length}</span>
            </button>
          </li>`,
          )
          .join('')}
      </ul>
    </div>`
  section.setAttribute('aria-labelledby', 'gallery-title')
  section.removeAttribute('aria-label')

  /* ---------------- Lightbox ---------------- */
  const dialog = document.createElement('dialog')
  dialog.className = 'lightbox'
  dialog.setAttribute('aria-labelledby', 'lb-caption')
  dialog.innerHTML = `
    <div class="lb__inner">
      <div class="lb__bar">
        <p class="lb__counter" aria-live="polite"></p>
        <button class="lb__btn lb__close" type="button" aria-label="Close image viewer"><span aria-hidden="true">✕</span></button>
      </div>
      <figure class="lb__figure">
        <div class="lb__media"></div>
        <figcaption class="lb__caption" id="lb-caption"></figcaption>
      </figure>
      <div class="lb__nav">
        <button class="lb__btn lb__prev" type="button" aria-label="Previous image"><span aria-hidden="true">←</span></button>
        <button class="lb__btn lb__next" type="button" aria-label="Next image"><span aria-hidden="true">→</span></button>
      </div>
    </div>`
  document.body.append(dialog)

  const media = dialog.querySelector('.lb__media')
  const caption = dialog.querySelector('.lb__caption')
  const counter = dialog.querySelector('.lb__counter')
  let index = 0
  let opener = null

  function show(i) {
    index = (i + gallery.length) % gallery.length
    const g = gallery[index]
    media.innerHTML = imgMarkup(g, { lazy: false })
    caption.textContent = g.caption
    counter.textContent = `${index + 1} / ${gallery.length}`
  }

  function open(i, trigger) {
    opener = trigger
    show(i)
    lockScroll()
    dialog.showModal()
    dialog.querySelector('.lb__close').focus()
  }

  function close() {
    unlockScroll()
    if (dialog.open) dialog.close()
  }

  dialog.addEventListener('close', () => {
    unlockScroll()
    // Return focus to the thumbnail of the image last viewed.
    const target = section.querySelector(`.gal-item__btn[data-index="${index}"]`) ?? opener
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest' })
  })

  dialog.addEventListener('click', (e) => {
    // The viewer is full-screen, so a click on empty space around the image
    // (not on the image, caption or controls) acts as the backdrop.
    const empty = e.target === dialog || e.target.matches('.lb__inner, .lb__bar, .lb__nav, .lb__figure')
    if (empty || e.target.closest('.lb__close')) return close()
    if (e.target.closest('.lb__prev')) show(index - 1)
    if (e.target.closest('.lb__next')) show(index + 1)
  })

  dialog.addEventListener('keydown', (e) => {
    trapTab(e, dialog)
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      show(index - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      show(index + 1)
    }
  })

  // Touch swipe (and pen/mouse drag) on the image.
  let start = null
  media.addEventListener('pointerdown', (e) => {
    start = { x: e.clientX, y: e.clientY }
  })
  media.addEventListener('pointerup', (e) => {
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    start = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1))
  })
  media.addEventListener('pointercancel', () => (start = null))

  section.addEventListener('click', (e) => {
    const btn = e.target.closest('.gal-item__btn')
    if (btn) open(Number(btn.dataset.index), btn)
  })
}
