import { gsap, prefersReducedMotion } from './smooth-scroll.js'

const presets = {
  up: { y: 32, opacity: 0 },
  fade: { opacity: 0 },
  scale: { scale: 0.94, opacity: 0 },
  mask: { clipPath: 'inset(0% 0% 100% 0%)' },
}

const baseTween = { duration: 0.9, ease: 'power3.out' }

/**
 * Scroll reveals.
 *   <el data-reveal="up|fade|scale|mask" data-reveal-delay="0.1">
 *   <el data-reveal-group data-reveal-stagger="0.08"> children reveal in turn
 * With reduced motion nothing is hidden or animated.
 */
export function initReveals(root = document) {
  if (prefersReducedMotion()) return

  root.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => {
    el.dataset.revealed = ''
    const from = presets[el.dataset.reveal] ?? presets.up
    const to = el.dataset.reveal === 'mask' ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}
    gsap.fromTo(el, from, {
      ...baseTween,
      ...to,
      ...(from.y !== undefined && { y: 0 }),
      ...(from.opacity !== undefined && { opacity: 1 }),
      ...(from.scale !== undefined && { scale: 1 }),
      delay: parseFloat(el.dataset.revealDelay || 0),
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })

  root.querySelectorAll('[data-reveal-group]:not([data-revealed])').forEach((group) => {
    group.dataset.revealed = ''
    gsap.from(group.children, {
      ...baseTween,
      y: 28,
      opacity: 0,
      stagger: parseFloat(group.dataset.revealStagger || 0.08),
      delay: parseFloat(group.dataset.revealDelay || 0),
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    })
  })
}
