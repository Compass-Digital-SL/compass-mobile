import { Logo } from '../components/Header'
import { brand } from '../content/brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a className="brand" href="#top">
            <Logo />
            <span className="brand__name">{brand.name}</span>
          </a>
          <p className="site-footer__tag">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="site-footer__nav">
            <li><a href="#bearing">Your bearing</a></li>
            <li><a href="#inside">Inside the device</a></li>
            <li><a href="#range">The range</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#finder">Phone Finder</a></li>
          </ul>
        </nav>
        <div className="site-footer__legal">
          <p>{brand.disclaimer}</p>
          <p>
            Accessibility: this page supports keyboard navigation and respects your device’s
            reduced-motion setting.
          </p>
          <p>© {new Date().getFullYear()} {brand.agency}. Concept work.</p>
        </div>
      </div>
    </footer>
  )
}
