import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Must match the CSS media query used for the immersive layouts in global.css.
 * Below this width, or with reduced motion, scenes fall back to static layouts.
 */
export const IMMERSIVE_QUERY = '(min-width: 769px) and (prefers-reduced-motion: no-preference)'
export const MOTION_QUERY = '(prefers-reduced-motion: no-preference)'

export interface SceneConditions {
  immersive: boolean
  motion: boolean
}

/**
 * Builds GSAP animations scoped to a section. Everything created inside
 * `build` is reverted automatically on unmount or when the media
 * conditions change.
 */
export function useScene(
  scope: RefObject<HTMLElement | null>,
  build: (conditions: SceneConditions, root: HTMLElement) => void,
) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    // gsap.matchMedia only runs the callback when at least one condition
    // matches, so `reduced` guarantees it always runs (motion XOR reduced).
    const conditions = {
      immersive: IMMERSIVE_QUERY,
      motion: MOTION_QUERY,
      reduced: '(prefers-reduced-motion: reduce)',
    }
    mm.add(conditions, (ctx) => {
      build(ctx.conditions as unknown as SceneConditions, root)
    })
    return () => mm.revert()
    // build is intentionally only run on mount; scenes are static content.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export { gsap, ScrollTrigger }
