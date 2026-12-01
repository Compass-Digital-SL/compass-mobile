import { useRef } from 'react'
import { services } from '../content/content'
import { gsap, useScene } from '../hooks/useScene'

export function Services() {
  const ref = useRef<HTMLElement>(null)

  useScene(ref, ({ motion }, root) => {
    if (!motion) return
    // Scene 5 — staggered reveal with a bearing line drawing across.
    gsap.from('.service-card', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.services__grid', start: 'top 80%' },
    })
    gsap.from('.services__line', {
      scaleX: 0,
      transformOrigin: 'left center',
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 60%', scrub: true },
    })
  })

  return (
    <section id="services" className="services daylight" ref={ref} aria-labelledby="services-title">
      <div className="container">
        <header className="services__head">
          <p className="eyebrow">
            <span className="bearing-tag">05</span> Services
          </p>
          <h2 id="services-title" className="display section-title">
            Help at <em>every bearing.</em>
          </h2>
          <p className="section-lede">
            The kind of support a premium phone retailer could offer around the purchase. These are
            concept offerings, shown to illustrate the experience.
          </p>
        </header>
        <div className="services__line" aria-hidden="true" />
        <ul className="services__grid">
          {services.map((s, i) => (
            <li key={s.id} className="service-card">
              <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="service-card__name">{s.name}</h3>
              <p className="service-card__text">{s.text}</p>
              <span className="service-card__tag">Concept offering</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
