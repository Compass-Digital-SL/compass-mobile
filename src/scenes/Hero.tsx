import { useRef } from 'react'
import { CompassRing } from '../components/CompassRing'
import { Device } from '../components/Device'
import { brand } from '../content/brand'
import { gsap, useScene } from '../hooks/useScene'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useScene(ref, ({ immersive, motion }, root) => {
    if (!motion) return

    // Scene 0 — arrival: the ring draws itself and the content settles in.
    const arrival = gsap.timeline({ defaults: { ease: 'power3.out' } })
    arrival
      .fromTo('.hero__compass .compass-draw', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 0)
      .from('.hero__compass', { rotation: -50, opacity: 0, scale: 0.94, duration: 1.2 }, 0)
      .from('.hero__device-wrap', { y: 60, opacity: 0, duration: 1 }, 0.25)
      .from('.hero__title .line > span', { yPercent: 110, duration: 0.9, stagger: 0.08 }, 0.15)
      .from('.hero__eyebrow, .hero__lede, .hero__ctas, .scroll-cue', { y: 16, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.5)

    if (!immersive) return

    // Scene 1 — pinned hero: dial turns, device tilts toward the next scene.
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root, start: 'top top', end: '+=60%', scrub: 0.6, pin: true },
    })
    tl.to('.hero__compass .compass-dial', { rotation: -90, svgOrigin: '0 0', ease: 'none' }, 0)
      .to('.hero__device', { rotationY: -22, rotationX: 6, scale: 0.9, ease: 'none' }, 0)
      .to('.hero__copy', { y: -60, opacity: 0.15, ease: 'none' }, 0)
      .to('.scroll-cue', { opacity: 0, ease: 'none' }, 0)
  })

  return (
    <section id="top" className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="bearing-tag">N 000°</span> A Compass Digital concept
          </p>
          <h1 id="hero-title" className="hero__title display">
            <span className="line">
              <span>Find the phone</span>
            </span>
            <span className="line">
              <span>that points</span>
            </span>
            <span className="line">
              <span>
                <em>your way.</em>
              </span>
            </span>
          </h1>
          <p className="hero__lede">
            Too many phones, too many numbers. {brand.short} starts with what matters to you, then
            narrows the choice to the few devices worth your time.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--brass" href="#finder">
              Start the Phone Finder
            </a>
            <a className="btn btn--ghost" href="#range">
              Browse the range
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <CompassRing className="hero__compass" needle={false} />
          <div className="hero__device-wrap">
            <Device className="hero__device" />
          </div>
        </div>
      </div>
      <p className="scroll-cue" aria-hidden="true">
        <span className="scroll-cue__line" /> Scroll to set your bearing
      </p>
    </section>
  )
}
