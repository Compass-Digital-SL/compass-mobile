import { useRef } from 'react'
import { Device } from '../components/Device'
import { tiers } from '../content/content'
import { gsap, useScene } from '../hooks/useScene'

export function Range() {
  const ref = useRef<HTMLElement>(null)

  useScene(ref, ({ immersive, motion }, root) => {
    const track = root.querySelector<HTMLElement>('.range__track')!
    if (!immersive) {
      if (motion) {
        gsap.from('.tier-card', {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.range__cards', start: 'top 85%' },
        })
      }
      return
    }

    const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth)

    // Scene 4 — vertical scroll drives a horizontal track of tiers.
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: 0.6,
        pin: true,
        invalidateOnRefresh: true,
      },
    })
  })

  return (
    <section id="range" className="range" ref={ref} aria-labelledby="range-title">
      <div className="range__track">
        <header className="range__head">
          <p className="eyebrow">
            <span className="bearing-tag">04</span> The range
          </p>
          <h2 id="range-title" className="display section-title">
            Four tiers, <em>plotted like a compass.</em>
          </h2>
          <p className="section-lede">
            An honest map of what each tier is for, so you know where to look before you look at
            models.
          </p>
        </header>

        <ul className="range__cards" aria-label="Device tiers">
          {tiers.map((t) => (
            <li key={t.id} className="tier-card">
              <span className="bearing-tag tier-card__tag">{t.bearing}</span>
              <Device className="tier-card__device" screens={[t.variant]} />
              <h3 className="tier-card__name display">{t.name}</h3>
              <p className="tier-card__summary">{t.summary}</p>
              <p className="tier-card__label">Best if</p>
              <p className="tier-card__for">{t.forWho}</p>
              <ul className="tier-card__expect">
                {t.expect.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <a className="tier-card__link" href="#finder">
                See if it fits you<span className="visually-hidden">: {t.name}</span>{' '}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
