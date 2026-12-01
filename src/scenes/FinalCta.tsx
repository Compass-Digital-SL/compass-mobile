import { useRef, useState, type FormEvent } from 'react'
import { CompassRing } from '../components/CompassRing'
import { gsap, useScene } from '../hooks/useScene'

export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')

  useScene(ref, ({ motion }, root) => {
    const needle = '.final__compass .compass-needle'
    if (!motion) {
      gsap.set(needle, { rotation: 90, svgOrigin: '0 0' })
      return
    }
    // Scene 7 — the needle comes to rest pointing at the call to action.
    gsap.fromTo(
      needle,
      { rotation: 220, svgOrigin: '0 0' },
      {
        rotation: 90,
        svgOrigin: '0 0',
        ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 85%', end: 'center 55%', scrub: 0.8 },
      },
    )
  })

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement
    setStatus(input.checkValidity() && input.value ? 'done' : 'error')
  }

  return (
    <section id="notify" className="final" ref={ref} aria-labelledby="final-title">
      <div className="container final__inner">
        <div className="final__visual" aria-hidden="true">
          <CompassRing className="final__compass" numerals={false} />
        </div>
        <div className="final__copy">
          <p className="eyebrow">
            <span className="bearing-tag">E 090°</span> Set your course
          </p>
          <h2 id="final-title" className="display section-title">
            The right phone is <em>out there.</em> Let us point the way.
          </h2>
          {status === 'done' ? (
            <p className="final__success" role="status">
              Thank you. This is a concept demo, so your email was not sent or stored anywhere.
            </p>
          ) : (
            <form className="final__form" noValidate onSubmit={onSubmit}>
              <label htmlFor="email" className="final__label">
                Email for launch updates
              </label>
              <div className="final__field">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  aria-invalid={status === 'error'}
                  aria-describedby="email-help"
                  onInput={() => status === 'error' && setStatus('idle')}
                />
                <button type="submit" className="btn btn--brass">
                  Notify me
                </button>
              </div>
              <p id="email-help" className={`final__help ${status === 'error' ? 'is-error' : ''}`}>
                {status === 'error'
                  ? 'Please enter a valid email address.'
                  : 'Concept demo: nothing is sent or stored.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
