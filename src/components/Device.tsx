import { useId } from 'react'
import type { ScreenVariant } from '../content/content'

interface DeviceProps {
  /** Screens stacked in the display. The first is visible; others start hidden for scroll crossfades. */
  screens?: ScreenVariant[]
  className?: string
}

const palette: Record<ScreenVariant, [string, string, string]> = {
  north: ['#0B1316', '#123B3B', '#C8A25A'],
  capture: ['#1C0F10', '#9C4A2C', '#F2C38A'],
  endurance: ['#08201D', '#1F7C74', '#9BE3D6'],
  work: ['#0C1222', '#33498A', '#B9C8F2'],
  value: ['#1A140A', '#7D6127', '#EAD29C'],
}

function Glyph({ variant, accent }: { variant: ScreenVariant; accent: string }) {
  switch (variant) {
    case 'capture':
      return (
        <g fill="none" stroke={accent} strokeWidth="2">
          <circle cx="100" cy="190" r="46" opacity="0.9" />
          <circle cx="100" cy="190" r="30" opacity="0.6" />
          <circle cx="100" cy="190" r="12" fill={accent} opacity="0.85" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1="100"
              y1="144"
              x2="112"
              y2="166"
              transform={`rotate(${a} 100 190)`}
              opacity="0.7"
            />
          ))}
        </g>
      )
    case 'endurance':
      return (
        <g fill={accent}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={62 + i * 16}
              y={226 - i * 14}
              width="10"
              height={20 + i * 14}
              rx="3"
              opacity={0.35 + i * 0.15}
            />
          ))}
        </g>
      )
    case 'work':
      return (
        <g fill={accent}>
          {[0, 1, 2].flatMap((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={62 + c * 27}
                y={152 + r * 27}
                width="21"
                height="21"
                rx="6"
                opacity={(r + c) % 2 === 0 ? 0.85 : 0.4}
              />
            )),
          )}
        </g>
      )
    case 'value':
      return (
        <g fill="none" stroke={accent} strokeWidth="2">
          {[14, 26, 38, 50].map((r, i) => (
            <circle key={r} cx="100" cy="190" r={r} opacity={0.9 - i * 0.18} />
          ))}
        </g>
      )
    default:
      return (
        <g>
          <circle cx="100" cy="190" r="48" fill="none" stroke={accent} strokeOpacity="0.5" />
          <path d="M100 146 L108 190 L100 234 L92 190 Z" fill={accent} opacity="0.9" />
        </g>
      )
  }
}

/** Original, generic smartphone illustration (not modelled on any real product). */
export function Device({ screens = ['north'], className }: DeviceProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={`device ${className ?? ''}`}
      viewBox="0 0 200 410"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`frame-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5A5D66" />
          <stop offset="0.35" stopColor="#24262C" />
          <stop offset="0.65" stopColor="#3A3D45" />
          <stop offset="1" stopColor="#15161A" />
        </linearGradient>
        <clipPath id={`screen-${id}`}>
          <rect x="9" y="9" width="182" height="392" rx="27" />
        </clipPath>
        {screens.map((v) => {
          const [a, b] = palette[v]
          return (
            <linearGradient key={v} id={`bg-${v}-${id}`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor={a} />
              <stop offset="1" stopColor={b} />
            </linearGradient>
          )
        })}
        <linearGradient id={`sheen-${id}`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* side buttons */}
      <rect x="-2" y="110" width="4" height="34" rx="2" fill="#3A3D45" />
      <rect x="198" y="96" width="4" height="52" rx="2" fill="#3A3D45" />
      <rect x="198" y="160" width="4" height="30" rx="2" fill="#3A3D45" />

      <rect x="0" y="0" width="200" height="410" rx="34" fill={`url(#frame-${id})`} />
      <rect x="5" y="5" width="190" height="400" rx="30" fill="#050506" />

      <g clipPath={`url(#screen-${id})`}>
        {screens.map((v, i) => {
          const accent = palette[v][2]
          return (
            <g
              key={v}
              className="device-screen"
              data-screen={v}
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <rect x="0" y="0" width="200" height="410" fill={`url(#bg-${v}-${id})`} />
              <circle cx="150" cy="110" r="90" fill={accent} opacity="0.12" />
              <Glyph variant={v} accent={accent} />
              <rect x="40" y="300" width="120" height="8" rx="4" fill={accent} opacity="0.55" />
              <rect x="60" y="318" width="80" height="6" rx="3" fill={accent} opacity="0.3" />
              <rect x="70" y="378" width="60" height="4" rx="2" fill="#fff" opacity="0.5" />
            </g>
          )
        })}
        <rect x="0" y="0" width="200" height="410" fill={`url(#sheen-${id})`} />
      </g>
      <circle cx="100" cy="26" r="5.5" fill="#050506" />
    </svg>
  )
}
