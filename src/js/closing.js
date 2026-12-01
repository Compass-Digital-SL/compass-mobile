import { config } from '../config.js'
import { categories } from '../data/categories.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const orbitArt = `
  <svg class="cta__art" viewBox="0 0 800 800" aria-hidden="true" focusable="false">
    <ellipse cx="400" cy="400" rx="390" ry="140" transform="rotate(-18 400 400)"/>
    <ellipse cx="400" cy="400" rx="300" ry="300" class="is-dashed"/>
    <ellipse cx="400" cy="400" rx="380" ry="210" transform="rotate(30 400 400)" class="is-blue"/>
    <ellipse cx="400" cy="400" rx="200" ry="70" transform="rotate(8 400 400)"/>
    <circle cx="771" cy="281" r="6" class="is-signal"/>
  </svg>`

/** "#cta": the closing midnight panel. */
export function initCta() {
  const section = document.getElementById('cta')
  if (!section) return
  section.innerHTML = `
    <div class="container">
      <div class="cta-panel on-dark">
        ${orbitArt}
        <div class="cta-panel__content">
          <p class="eyebrow eyebrow--signal" data-reveal="fade">Ready when you are</p>
          <h2 class="cta-panel__title" id="cta-title" data-reveal>Your next chapter starts with the right <em>device</em>.</h2>
          <p class="lead cta-panel__lead" data-reveal data-reveal-delay="0.05">
            Explore the demo collection and find a sensible place to start.
          </p>
          <div class="cta-panel__actions" data-reveal data-reveal-delay="0.1">
            <a class="btn btn--primary" href="#products">Explore the collection <span class="btn__arrow" aria-hidden="true">→</span></a>
            <a class="btn btn--ghost-light" href="#top">Back to the top</a>
          </div>
        </div>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'cta-title')
  section.removeAttribute('aria-label')
}

/** Site footer: wordmark, explore links, categories, placeholder contact. */
export function initFooter() {
  const footer = document.getElementById('site-footer')
  if (!footer) return
  const { brand, contact, social } = config

  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="logo" href="#top" aria-label="${escape(brand.name)}, back to top">
            <svg class="logo__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <circle cx="16" cy="16" r="6" fill="currentColor" />
              <ellipse cx="16" cy="16" rx="14" ry="6.5" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(-24 16 16)" />
              <circle cx="28.2" cy="10.6" r="2" class="logo__signal" />
            </svg>
            <span class="logo__word">${escape(brand.wordmark)}</span>
          </a>
          <p class="footer__tagline">${escape(brand.tagline)}</p>
          <p class="footer__concept">${escape(brand.concept)}. A frontend preview with sample content: nothing is sold, sent or stored.</p>
        </div>

        <nav class="footer__col" aria-labelledby="footer-explore">
          <h2 class="footer__heading" id="footer-explore">Explore</h2>
          <ul role="list">
            <li><a href="#finder">Discover</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#products">Devices</a></li>
            <li><a href="#story">Why Nova</a></li>
            <li><a href="#reviews">Reviews</a></li>
          </ul>
        </nav>

        <nav class="footer__col" aria-labelledby="footer-categories">
          <h2 class="footer__heading" id="footer-categories">Categories</h2>
          <ul role="list">
            ${categories
              .map((c) => `<li><a href="#products" data-filter="${c.id}">${escape(c.name)}</a></li>`)
              .join('')}
          </ul>
        </nav>

        <div class="footer__col">
          <h2 class="footer__heading">Contact <span class="footer__demo">(demo placeholders)</span></h2>
          <dl class="footer__contact">
            ${Object.values(contact)
              .map((c) => `<div><dt>${escape(c.label)}</dt><dd>${escape(c.value)}</dd></div>`)
              .join('')}
          </dl>
          <p class="footer__social-label">Social profiles</p>
          <ul class="footer__social" role="list" aria-label="Social profiles (placeholders, not linked)">
            ${social.map((s) => `<li><span class="footer__chip">${escape(s.label)}</span></li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p>${escape(brand.copyright)}</p>
        <button class="footer__top" type="button" data-back-to-top>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </div>`

  footer.querySelector('[data-back-to-top]').addEventListener('click', () => {
    // Reuse nav.js anchor handling (scroll + focus) via the #top link.
    footer.querySelector('a[href="#top"]').click()
  })
}
