import { useEffect, useState } from 'react'
import { brand } from '../content/brand'

const links = [
  { href: '#bearing', label: 'Your bearing' },
  { href: '#inside', label: 'Inside' },
  { href: '#range', label: 'The range' },
  { href: '#services', label: 'Services' },
]

export function Logo() {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 5 19.5 16 16 27 12.5 16Z" fill="var(--brass)" />
      <path d="M16 16 19.5 16 16 27 12.5 16Z" fill="currentColor" opacity="0.85" />
    </svg>
  )
}

export function Header() {
  const [condensed, setCondensed] = useState(false)

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${condensed ? 'is-condensed' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header__inner">
        <a className="brand" href="#top" aria-label={`${brand.name}, back to top`}>
          <Logo />
          <span className="brand__name">{brand.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="nav">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--brass btn--sm" href="#finder">
          Find my phone
        </a>
      </div>
    </header>
  )
}
