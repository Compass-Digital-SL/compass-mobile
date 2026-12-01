import { getHeaderOffset, getLenis, scrollToTarget } from './smooth-scroll.js'

const DESKTOP_QUERY = '(min-width: 900px)'
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Fixed header, anchor scrolling, header theme (dark over midnight
 * sections, light elsewhere), active-section indicator, desktop
 * hide-on-scroll, and the accessible mobile menu.
 */
export function initNav() {
  const header = document.getElementById('site-header')
  const toggle = document.getElementById('menu-toggle')
  const panel = document.getElementById('mobile-menu')
  if (!header || !toggle || !panel) return

  const toggleLabel = toggle.querySelector('.menu-toggle__label')
  const desktop = window.matchMedia(DESKTOP_QUERY)
  const navLinks = [...document.querySelectorAll('[data-nav-link]')]
  const sectionIds = [...new Set(navLinks.map((a) => a.getAttribute('href')))]
  let menuOpen = false
  let closeTimer = null

  /* ---------------- Anchor links ---------------- */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]')
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
    const hash = link.getAttribute('href')
    if (hash === '#') return
    const toTop = hash === '#top'
    const target = toTop ? document.body : document.querySelector(hash)
    if (!target) return
    e.preventDefault()
    if (menuOpen) closeMenu({ restoreFocus: false })
    scrollToTarget(toTop ? 0 : target)
    history.replaceState(null, '', toTop ? location.pathname : hash)
    // Move keyboard focus to the destination without a second jump.
    const focusEl = toTop ? document.getElementById('main') : target
    if (focusEl) {
      if (!focusEl.matches(FOCUSABLE)) focusEl.setAttribute('tabindex', '-1')
      focusEl.focus({ preventScroll: true })
    }
  })

  /* ---------------- Theme, active link, hide-on-scroll ---------------- */
  let lastY = window.scrollY
  let ticking = false

  // The header takes the theme of the section it sits on: probe just below
  // its bottom edge (anchors land there), not the strip behind it.
  function sectionUnderHeader() {
    const probe = getHeaderOffset() + 16
    // `main section` (not `main > section`): pinned sections sit inside a pin-spacer.
    return [...document.querySelectorAll('main section, footer')].find((s) => {
      const r = s.getBoundingClientRect()
      return r.height > 0 && r.top <= probe && r.bottom > probe
    })
  }

  function update() {
    ticking = false
    const y = window.scrollY

    if (!menuOpen) {
      const under = sectionUnderHeader()
      header.dataset.theme = under?.dataset.headerTheme === 'dark' ? 'dark' : 'light'
      header.classList.toggle('is-top', y < 8)
    }

    // Active section: of the linked sections whose top has passed ~35% of the
    // viewport and which are still on screen, the one nearest that line.
    const line = window.innerHeight * 0.35
    let active = null
    let best = -Infinity
    for (const id of sectionIds) {
      const el = document.querySelector(id)
      if (!el) continue
      const r = el.getBoundingClientRect()
      if (r.height > 0 && r.top <= line && r.bottom > getHeaderOffset() && r.top > best) {
        best = r.top
        active = id
      }
    }
    navLinks.forEach((a) => {
      if (a.getAttribute('href') === active) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })

    // Desktop-only hide on scroll down, show on scroll up. Never hide while
    // the header holds keyboard focus.
    const delta = y - lastY
    if (desktop.matches && !menuOpen && !header.contains(document.activeElement)) {
      if (delta > 6 && y > window.innerHeight * 0.6) header.classList.add('is-hidden')
      else if (delta < -6 || y < 80) header.classList.remove('is-hidden')
    } else {
      header.classList.remove('is-hidden')
    }
    lastY = y
  }

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(update)
    }
  }
  window.addEventListener('scroll', requestUpdate, { passive: true })
  window.addEventListener('resize', requestUpdate)
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'))
  update()

  /* ---------------- Mobile menu ---------------- */
  function lockScroll() {
    getLenis()?.stop()
    document.documentElement.classList.add('is-scroll-locked')
  }

  function unlockScroll() {
    document.documentElement.classList.remove('is-scroll-locked')
    getLenis()?.start()
  }

  function focusables() {
    return [toggle, ...panel.querySelectorAll(FOCUSABLE)]
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      closeMenu()
      return
    }
    if (e.key !== 'Tab') return
    const items = focusables()
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  function openMenu() {
    if (menuOpen) return
    menuOpen = true
    clearTimeout(closeTimer)
    panel.hidden = false
    // Allow the browser to apply the initial state before transitioning.
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('is-open')))
    toggle.setAttribute('aria-expanded', 'true')
    toggleLabel.textContent = 'Close menu'
    header.classList.add('is-menu-open')
    header.classList.remove('is-hidden')
    header.dataset.theme = 'dark'
    lockScroll()
    document.addEventListener('keydown', onKeydown)
    panel.querySelector('a')?.focus()
  }

  function closeMenu({ restoreFocus = true } = {}) {
    if (!menuOpen) return
    menuOpen = false
    panel.classList.remove('is-open')
    toggle.setAttribute('aria-expanded', 'false')
    toggleLabel.textContent = 'Open menu'
    header.classList.remove('is-menu-open')
    unlockScroll()
    document.removeEventListener('keydown', onKeydown)
    closeTimer = setTimeout(() => {
      if (!menuOpen) panel.hidden = true
    }, 400)
    if (restoreFocus) toggle.focus()
    update()
  }

  toggle.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()))
  panel.querySelector('[data-menu-close]')?.addEventListener('click', () => closeMenu())
  desktop.addEventListener('change', (e) => e.matches && closeMenu({ restoreFocus: false }))
}
