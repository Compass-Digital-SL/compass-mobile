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

/** Scrolls to an element or selector, respecting the fixed header and reduced motion. */
export function scrollToTarget(target, { offset = getHeaderOffset() } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el && target !== 0) return
  if (lenis) {
    lenis.scrollTo(target === 0 ? 0 : el, { offset: -offset })
    return
  }
  const top = target === 0 ? 0 : el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export { gsap, ScrollTrigger }
