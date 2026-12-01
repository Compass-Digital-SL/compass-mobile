import { useId } from 'react'

interface CompassRingProps {
  className?: string
  /** Show the central needle. */
  needle?: boolean
  /** Show bearing numerals (030, 060…) around the dial. */
  numerals?: boolean
  /** Replace the central needle with a bezel pointer that stays visible around a device. */
  pointer?: boolean
}

const ticks = Array.from({ length: 72 }, (_, i) => i * 5)
const cardinals: [string, number][] = [
  ['N', 0],
  ['E', 90],
  ['S', 180],
  ['W', 270],
]
const numeralAngles = [30, 60, 120, 150, 210, 240, 300, 330]

/**
 * Decorative compass dial. Animated parts are addressed by class:
 * `.compass-dial` (rotating graduations), `.compass-needle`, `.compass-draw`.
 */
export function CompassRing({
  className,
  needle = true,
  numerals = true,
  pointer = false,
}: CompassRingProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={`compass ${className ?? ''}`}
      viewBox="-200 -200 400 400"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`brass-${id}`} x1="0" y1="-1" x2="0" y2="1">
          <stop offset="0" stopColor="#E6C887" />
          <stop offset="0.5" stopColor="#C8A25A" />
          <stop offset="1" stopColor="#8E6F33" />
        </linearGradient>
        <radialGradient id={`glow-${id}`}>
          <stop offset="0" stopColor="#C8A25A" stopOpacity="0.18" />
          <stop offset="1" stopColor="#C8A25A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle r="190" fill={`url(#glow-${id})`} />
      <circle
        className="compass-draw"
        r="186"
        fill="none"
        stroke={`url(#brass-${id})`}
        strokeWidth="1.5"
        pathLength={1}
      />
      <circle r="150" fill="none" stroke="rgba(233,230,223,0.12)" strokeWidth="1" />

      <g className="compass-dial">
        {ticks.map((deg) => {
          const major = deg % 30 === 0
          return (
            <line
              key={deg}
              x1="0"
              y1={-178}
              x2="0"
              y2={major ? -162 : -171}
              stroke={major ? '#C8A25A' : 'rgba(233,230,223,0.35)'}
              strokeWidth={major ? 1.6 : 1}
              transform={`rotate(${deg})`}
            />
          )
        })}
        {cardinals.map(([label, deg]) => (
          <text
            key={label}
            className="compass-cardinal"
            transform={`rotate(${deg}) translate(0 -134) rotate(${-deg})`}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {label}
          </text>
        ))}
        {numerals &&
          numeralAngles.map((deg) => (
            <text
              key={deg}
              className="compass-numeral"
              transform={`rotate(${deg}) translate(0 -140)`}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {String(deg).padStart(3, '0')}
            </text>
          ))}
      </g>

      {pointer && (
        <g className="compass-needle compass-pointer">
          <line x1="0" y1="-132" x2="0" y2="-150" stroke="#C8A25A" strokeWidth="1.5" />
          <path d="M0 -186 L9 -160 L0 -166 L-9 -160 Z" fill={`url(#brass-${id})`} />
          <circle cy="-150" r="3" fill="#C8A25A" />
        </g>
      )}

      {needle && !pointer && (
        <g className="compass-needle">
          <path d="M0 -118 L12 0 L0 118 L-12 0 Z" fill="rgba(233,230,223,0.9)" />
          <path d="M0 -118 L12 0 L-12 0 Z" fill={`url(#brass-${id})`} />
          <circle r="6" fill="#0E0F12" stroke="#C8A25A" strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}
