import { reviews } from '../data/reviews.js'

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/**
 * "#reviews": clearly labelled SAMPLE feedback placeholders. A static quote
 * layout (no auto-advancing slider): no ratings, badges or surnames.
 */
export function initReviews() {
  const section = document.getElementById('reviews')
  if (!section) return

  section.innerHTML = `
    <div class="container">
      <header class="rev__head">
        <p class="eyebrow" data-reveal="fade">Words from the community</p>
        <h2 class="rev__title em-color" id="reviews-title" data-reveal>The kind of feedback we’d <em>love</em> to earn.</h2>
        <p class="rev__notice" data-reveal data-reveal-delay="0.05">
          <span class="chip chip--sample">Sample content</span>
          These are fictional placeholder quotes for layout only. They are not real customer
          reviews and must be replaced before any real launch.
        </p>
      </header>
      <ul class="rev__list" role="list" data-reveal-group data-reveal-stagger="0.1">
        ${reviews
          .map(
            (r) => `
          <li class="rev-card">
            <figure class="rev-card__figure">
              <svg class="rev-card__mark" viewBox="0 0 40 32" aria-hidden="true" focusable="false">
                <path d="M0 32V19C0 8 6 1.5 16 0l1.8 4.6C12 6.4 9.4 10 9 15h8v17H0zm22 0V19C22 8 28 1.5 38 0l1.8 4.6C34 6.4 31.4 10 31 15h8v17H22z"/>
              </svg>
              <blockquote class="rev-card__quote"><p>${escape(r.quote)}</p></blockquote>
              <figcaption class="rev-card__by">
                <span class="rev-card__name">${escape(r.name)}</span>
                <span class="rev-card__context">${escape(r.context)}</span>
              </figcaption>
            </figure>
          </li>`,
          )
          .join('')}
      </ul>
    </div>`
  section.setAttribute('aria-labelledby', 'reviews-title')
  section.removeAttribute('aria-label')
}
