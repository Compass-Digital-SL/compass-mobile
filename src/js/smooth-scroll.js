import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
export const prefersReducedMotion = () => reducedQuery.matches

let lenis = null
let tick = null

function start() {
  if (lenis) return
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
}

function stop() {
  if (!lenis) return
  gsap.ticker.remove(tick)
  lenis.destroy()
  lenis = null
}

/** Lenis smooth scrolling synced to GSAP; disabled for reduced motion. */
export function initSmoothScroll() {
  if (!prefersReducedMotion()) start()
  reducedQuery.addEventListener('change', (e) => (e.matches ? stop() : start()))
  return lenis
}

export const getLenis = () => lenis

/** Header height from the CSS token, used to offset anchor scrolling. */
export function getHeaderOffset() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
  return parseFloat(value) || 76
}

/** The page's CSS `scroll-padding-top` (header height plus breathing room). */
export function getScrollPadding() {
  return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || getHeaderOffset()
}

/**
 * Native scroll jumps (keyboard focus moving to an off-screen element, find
 * in page) can leave Lenis's internal position stale. Re-sync it to the real
 * position before animating, so targets are measured from where we really are.
 */
function syncLenis() {
  if (lenis && Math.abs(lenis.animatedScroll - window.scrollY) > 1) {
    lenis.scrollTo(window.scrollY, { immediate: true, force: true })
  }
}

/** Scrolls to an element or selector, respecting the fixed header and reduced motion. */
export function scrollToTarget(target, { offset = getScrollPadding() } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el && target !== 0) return
  // Always compute an absolute position from the real scroll position.
  const top = target === 0 ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset)
  scrollToY(top)
}

/** Scrolls to an absolute page position (anchors and pinned-section controls). */
export function scrollToY(y) {
  if (lenis) {
    syncLenis()
    lenis.scrollTo(y, { force: true })
    return
  }
  window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/** Pauses smooth scrolling and locks the page (modals, menus). */
export function lockScroll() {
  lenis?.stop()
  document.documentElement.classList.add('is-scroll-locked')
}

export function unlockScroll() {
  document.documentElement.classList.remove('is-scroll-locked')
  lenis?.start()
}

/** Keeps Tab / Shift+Tab cycling inside a container (modal dialogs). */
export function trapTab(e, container) {
  if (e.key !== 'Tab') return
  const items = [...container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(
    (el) => el.offsetParent !== null,
  )
  if (!items.length) return
  const first = items[0]
  const last = items[items.length - 1]
  if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

export { gsap, ScrollTrigger }
