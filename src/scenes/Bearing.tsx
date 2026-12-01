import { useRef } from 'react'
import { CompassRing } from '../components/CompassRing'
import { Device } from '../components/Device'
import { bearings } from '../content/content'
import { gsap, useScene } from '../hooks/useScene'

export function Bearing() {
  const ref = useRef<HTMLElement>(null)

  useScene(ref, ({ immersive, motion }, root) => {
    if (!immersive) {
      if (motion) {
        gsap.utils.toArray<HTMLElement>('.bearing-card', root).forEach((card) => {
          gsap.from(card, {
            y: 32,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%' },
          })
        })
      }
      return
    }

    // Scene 2 — pinned: the needle swings to each priority, the screen and caption follow.
    const cards = gsap.utils.toArray<HTMLElement>('.bearing-card', root)
    gsap.set(cards, { autoAlpha: 0, y: 40 })
    gsap.set('.bearing__compass .compass-needle', { rotation: -40, svgOrigin: '0 0' })
    const readout = root.querySelector<HTMLElement>('.bearing__readout')!
    const dial = { deg: 0 }
    const writeReadout = () => {
      readout.textContent = String(Math.round(dial.deg)).padStart(3, '0')
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3}`,
        scrub: 0.8,
        pin: true,
      },
    })

    bearings.forEach((b, i) => {
      const at = i * 1.2
      tl.addLabel(b.id, at + 0.6)
      tl.to('.bearing__compass .compass-needle', { rotation: b.degrees, svgOrigin: '0 0', duration: 0.6 }, at)
      tl.to('.bearing__compass .compass-dial', { rotation: -b.degrees * 0.25, svgOrigin: '0 0', duration: 0.6 }, at)
      tl.to(`.bearing__device [data-screen="${b.id}"]`, { opacity: 1, duration: 0.4 }, at + 0.1)
      if (i > 0) {
        tl.to(`.bearing__device [data-screen="${bearings[i - 1].id}"]`, { opacity: 0, duration: 0.4 }, at + 0.1)
        tl.to(cards[i - 1], { autoAlpha: 0, y: -40, duration: 0.4 }, at)
      } else {
        tl.to('.bearing__device [data-screen="north"]', { opacity: 0, duration: 0.4 }, at + 0.1)
      }
      tl.to(cards[i], { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.15)
      tl.to(dial, { deg: b.degrees, duration: 0.6, onUpdate: writeReadout }, at)
    })
    tl.to({}, { duration: 0.6 })
  })

  return (
    <section id="bearing" className="bearing" ref={ref} aria-labelledby="bearing-title">
      <div className="bearing__stage container">
        <header className="bearing__head">
          <p className="eyebrow">
            <span className="bearing-tag">02</span> Your bearing
          </p>
          <h2 id="bearing-title" className="display section-title">
            Four directions. <em>One of them is yours.</em>
          </h2>
          <p className="section-lede">
            Before specs and model names, start with how you actually use a phone. Each bearing
            changes what is worth paying for.
          </p>
        </header>

        <div className="bearing__visual" aria-hidden="true">
          <CompassRing className="bearing__compass" pointer />
          <Device
            className="bearing__device"
            screens={['north', ...bearings.map((b) => b.id)]}
          />
          <p className="bearing__dial-readout">
            <span className="bearing__readout">000</span>°
          </p>
        </div>

        <ol className="bearing__list">
          {bearings.map((b) => (
            <li key={b.id} className="bearing-card">
              <p className="bearing-card__tag">
                {b.cardinal} {String(b.degrees).padStart(3, '0')}°
              </p>
              <h3 className="bearing-card__title display">{b.title}</h3>
              <p className="bearing-card__lede">{b.lede}</p>
              <p className="bearing-card__label">Look for</p>
              <ul className="bearing-card__points">
                {b.lookFor.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
