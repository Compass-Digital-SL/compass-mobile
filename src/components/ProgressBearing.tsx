import { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger } from '../hooks/useScene'

const cardinal = (deg: number) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8]

/** Fixed dial on the right edge (desktop only) showing page progress as a bearing. */
export function ProgressBearing() {
  const needle = useRef<SVGGElement>(null)
  const readout = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const deg = Math.round(self.progress * 359)
        needle.current?.setAttribute('transform', `rotate(${deg})`)
        if (readout.current) {
          readout.current.textContent = `${cardinal(deg)} ${String(deg).padStart(3, '0')}°`
        }
      },
    })
    return () => st.kill()
  }, [])

  return (
    <div className="progress-bearing" aria-hidden="true">
      <svg viewBox="-24 -24 48 48">
        <circle r="21" fill="none" stroke="var(--hairline)" />
        {[0, 90, 180, 270].map((d) => (
          <line key={d} y1="-21" y2="-17" stroke="var(--brass)" transform={`rotate(${d})`} />
        ))}
        <g ref={needle}>
          <path d="M0 -15 3 0 0 15 -3 0Z" fill="var(--fog)" opacity="0.8" />
          <path d="M0 -15 3 0 -3 0Z" fill="var(--brass)" />
        </g>
      </svg>
      <span ref={readout} className="progress-bearing__readout">
        N 000°
      </span>
    </div>
  )
}
