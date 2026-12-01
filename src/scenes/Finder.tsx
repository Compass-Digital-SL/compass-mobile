import { useEffect, useRef, useState } from 'react'
import { Device } from '../components/Device'
import { finderSteps, recommend, type FinderAnswers } from '../content/finder'

type Partial3 = Partial<FinderAnswers>

export function Finder() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Partial3>({})
  const [done, setDone] = useState(false)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const legendRef = useRef<HTMLLegendElement>(null)
  const interacted = useRef(false)

  const current = finderSteps[step]
  const value = answers[current.key]
  const result = done ? recommend(answers as FinderAnswers) : null

  useEffect(() => {
    if (!interacted.current) return
    if (done) resultHeading.current?.focus()
    else legendRef.current?.focus()
  }, [done, step])

  const next = () => {
    interacted.current = true
    if (step < finderSteps.length - 1) setStep(step + 1)
    else setDone(true)
  }
  const back = () => {
    interacted.current = true
    setStep(Math.max(0, step - 1))
  }
  const restart = () => {
    interacted.current = true
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  return (
    <section id="finder" className="finder" aria-labelledby="finder-title">
      <div className="container finder__inner">
        <header className="finder__head">
          <p className="eyebrow">
            <span className="bearing-tag">06</span> Phone Finder
          </p>
          <h2 id="finder-title" className="display section-title">
            Three questions. <em>One clear direction.</em>
          </h2>
          <p className="section-lede">
            Answer honestly and we will point you to the tier worth exploring first. It takes
            under a minute.
          </p>
        </header>

        <div className="finder__panel">
          {!result ? (
            <form
              className="finder__form"
              onSubmit={(e) => {
                e.preventDefault()
                if (value) next()
              }}
            >
              <div className="finder__progress" aria-hidden="true">
                {finderSteps.map((s, i) => (
                  <span key={s.key} className={i <= step ? 'is-active' : ''} />
                ))}
              </div>
              <fieldset className="finder__fieldset">
                <legend ref={legendRef} tabIndex={-1} className="finder__legend">
                  <span className="finder__count">
                    Step {step + 1} of {finderSteps.length}
                  </span>
                  {current.question}
                </legend>
                <div className="finder__options">
                  {current.options.map((o) => (
                    <label key={o.value} className="finder-option">
                      <input
                        type="radio"
                        name={current.key}
                        value={o.value}
                        checked={value === o.value}
                        onChange={() => setAnswers({ ...answers, [current.key]: o.value })}
                      />
                      <span className="finder-option__body">
                        <span className="finder-option__label">{o.label}</span>
                        <span className="finder-option__hint">{o.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="finder__actions">
                {step > 0 && (
                  <button type="button" className="btn btn--ghost" onClick={back}>
                    Back
                  </button>
                )}
                <button type="submit" className="btn btn--brass" disabled={!value}>
                  {step < finderSteps.length - 1 ? 'Next' : 'Show my direction'}
                </button>
              </div>
            </form>
          ) : (
            <div className="finder__result" aria-live="polite">
              <Device className="finder__device" screens={[result.tier.variant]} />
              <div>
                <p className="bearing-tag">{result.tier.bearing}</p>
                <h3 ref={resultHeading} tabIndex={-1} className="finder__result-title display">
                  Start with <em>{result.tier.name}</em>
                </h3>
                <p className="finder__reason">{result.reason}</p>
                <p className="finder__platform">{result.platformNote}</p>
                <div className="finder__actions">
                  <a className="btn btn--brass" href="#notify">
                    Get launch updates
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={restart}>
                    Start again
                  </button>
                </div>
                <p className="finder__note">
                  Illustrative recommendation logic for this concept. No data leaves your browser.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
