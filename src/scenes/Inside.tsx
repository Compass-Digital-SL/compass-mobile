import { useRef } from 'react'
import { layers } from '../content/content'
import { gsap, useScene } from '../hooks/useScene'

function PlateArt({ id }: { id: string }) {
  switch (id) {
    case 'glass':
      return (
        <svg viewBox="0 0 200 410" aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="198" height="408" rx="34" fill="rgba(233,230,223,0.08)" stroke="rgba(233,230,223,0.55)" />
          <path d="M20 40 L120 40 L40 300 L20 300Z" fill="rgba(255,255,255,0.08)" />
          <circle cx="100" cy="26" r="6" fill="none" stroke="rgba(233,230,223,0.5)" />
        </svg>
      )
    case 'display':
      return (
        <svg viewBox="0 0 200 410" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="plate-display" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#0B1316" />
              <stop offset="1" stopColor="#1F7C74" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="188" height="398" rx="30" fill="url(#plate-display)" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="6" x2="194" y1={36 + i * 30} y2={36 + i * 30} stroke="rgba(155,227,214,0.12)" />
          ))}
        </svg>
      )
    case 'chip':
      return (
        <svg viewBox="0 0 200 410" aria-hidden="true" focusable="false">
          <rect x="10" y="10" width="180" height="390" rx="26" fill="#1A1C21" stroke="rgba(200,162,90,0.45)" />
          <rect x="62" y="120" width="76" height="76" rx="10" fill="#24262C" stroke="#C8A25A" strokeWidth="2" />
          <rect x="80" y="138" width="40" height="40" rx="6" fill="#C8A25A" opacity="0.85" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${66 + i * 14} 196 V${240 + (i % 3) * 20} H${30 + i * 26}`} fill="none" stroke="rgba(200,162,90,0.5)" />
          ))}
          <rect x="40" y="290" width="50" height="26" rx="4" fill="#2E3038" />
          <rect x="110" y="290" width="50" height="26" rx="4" fill="#2E3038" />
        </svg>
      )
    case 'camera':
      return (
        <svg viewBox="0 0 200 410" aria-hidden="true" focusable="false">
          <rect x="10" y="10" width="180" height="390" rx="26" fill="rgba(36,38,44,0.55)" stroke="rgba(233,230,223,0.3)" strokeDasharray="4 6" />
          <rect x="22" y="22" width="96" height="120" rx="24" fill="#24262C" stroke="rgba(233,230,223,0.35)" />
          {[
            [50, 54],
            [90, 54],
            [50, 108],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="16" fill="#0E0F12" stroke="#5A5D66" strokeWidth="3" />
              <circle cx={cx} cy={cy} r="7" fill="#123B3B" />
              <circle cx={cx - 3} cy={cy - 3} r="2" fill="#9BE3D6" />
            </g>
          ))}
          <circle cx="90" cy="108" r="6" fill="#E9E6DF" opacity="0.6" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 200 410" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="plate-battery" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3A3D45" />
              <stop offset="1" stopColor="#15161A" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="198" height="408" rx="34" fill="url(#plate-battery)" />
          <rect x="34" y="160" width="132" height="210" rx="14" fill="#2B2418" stroke="#C8A25A" strokeWidth="1.5" />
          <rect x="88" y="152" width="24" height="10" rx="3" fill="#C8A25A" />
          <path d="M104 220 86 270 H102 L94 312 116 256 H100 Z" fill="#C8A25A" />
        </svg>
      )
  }
}

export function Inside() {
  const ref = useRef<HTMLElement>(null)

  useScene(ref, ({ immersive, motion }, root) => {
    const plates = gsap.utils.toArray<HTMLElement>('.plate', root)
    const mid = (plates.length - 1) / 2
    const spread = (gap: number) => (i: number) => (mid - i) * gap
    gsap.set('.inside__stack', { rotationX: 62, rotationZ: -40 })

    if (!immersive) {
      gsap.set(plates, { z: spread(46) })
      if (motion) {
        gsap.from('.inside-label', {
          y: 24,
          opacity: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.inside__labels', start: 'top 85%' },
        })
      }
      return
    }

    // Scene 3 — exploded view: layers separate along Z as you scroll.
    const labels = gsap.utils.toArray<HTMLElement>('.inside-label', root)
    gsap.set(plates, { z: 0 })
    gsap.set(labels, { autoAlpha: 0.15 })

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${window.innerHeight * 2}`,
        scrub: 0.8,
        pin: true,
      },
    })
    tl.to(plates, { z: spread(125), duration: 1.4 }, 0)
      .to('.inside__stack', { rotationZ: -30, duration: 1.4 }, 0)
    labels.forEach((label, i) => {
      tl.to(label, { autoAlpha: 1, duration: 0.3 }, 0.3 + i * 0.28)
    })
    tl.to({}, { duration: 0.4 })
  })

  return (
    <section id="inside" className="inside" ref={ref} aria-labelledby="inside-title">
      <div className="inside__stage container">
        <header className="inside__head">
          <p className="eyebrow">
            <span className="bearing-tag">03</span> Inside the device
          </p>
          <h2 id="inside-title" className="display section-title">
            What you are <em>really</em> paying for.
          </h2>
          <p className="section-lede">
            Five layers decide how a phone feels in your hand for years. Here is what each one
            does, in plain language.
          </p>
        </header>

        <div className="inside__visual" aria-hidden="true">
          <div className="inside__stack">
            {layers.map((l) => (
              <div key={l.id} className={`plate plate--${l.id}`}>
                <PlateArt id={l.id} />
              </div>
            ))}
          </div>
        </div>

        <ol className="inside__labels">
          {layers.map((l, i) => (
            <li key={l.id} className="inside-label">
              <span className="inside-label__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="inside-label__name">{l.name}</h3>
                <p className="inside-label__note">{l.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
