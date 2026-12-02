import { gsap } from './smooth-scroll.js'

const PARALLAX = '(min-width: 900px) and (prefers-reduced-motion: no-preference)'

const principles = [
  {
    id: 'clarity',
    name: 'Clarity',
    text: 'Plain-language explanations of what actually differs between devices, so the choice makes sense.',
    marker: `<circle cx="12" cy="12" r="7" fill="none" stroke="var(--ice-blue)" stroke-width="1.6"/><circle cx="12" cy="12" r="2.2" fill="var(--ice-blue)"/>`,
  },
  {
    id: 'choice',
    name: 'Choice',
    text: 'Phones, tablets, wearables and audio presented side by side, so you can compare before you commit.',
    marker: `<ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="var(--electric-blue)" stroke-width="1.4" transform="rotate(-20 12 12)"/><circle cx="4" cy="15" r="2" fill="var(--electric-blue)"/><circle cx="12" cy="12" r="2" fill="var(--electric-blue)"/><circle cx="20" cy="9" r="2" fill="var(--electric-blue)"/>`,
  },
  {
    id: 'everyday',
    name: 'Everyday use',
    text: 'A focus on how a device fits into a normal day, not on the longest spec sheet.',
    marker: `<rect x="7" y="3" width="10" height="18" rx="3" fill="none" stroke="var(--ice-blue)" stroke-width="1.5"/><circle cx="19.5" cy="5" r="2.6" fill="var(--lime-signal)"/>`,
  },
]

/** Large editorial image; the designed placeholder shows if the file is missing. */
const composition = `
  <img class="story-art" src="./assets/brand/story.jpg"
    alt="A phone, a tablet and a watch suspended on fine orbital lines" loading="lazy" decoding="async"
    data-ph="scene" data-ph-tone="midnight" data-ph-label="Why Nova · image placeholder" />`

/** "#story": the Why Nova brand section, with desktop-only parallax. */
export function initStory() {
  const section = document.getElementById('story')
  if (!section) return

  section.innerHTML = `
    <div class="container story">
      <div class="story__visual" data-reveal="scale">${composition}</div>
      <div class="story__copy">
        <p class="eyebrow eyebrow--signal" data-reveal="fade">A more considered way to choose</p>
        <h2 class="story__title" id="story-title" data-reveal>Good technology starts with a good <em>fit</em>.</h2>
        <p class="lead story__lead" data-reveal data-reveal-delay="0.05">
          Nova Mobile is a concept store built around comparison, not pressure. Explore device
          types side by side, focus on what matters to you, and choose at your own pace.
        </p>
        <ul class="story__principles" role="list" data-reveal-group data-reveal-stagger="0.1">
          ${principles
            .map(
              (p) => `
            <li class="principle principle--${p.id}">
              <svg class="principle__marker" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p.marker}</svg>
              <div>
                <h3 class="principle__name">${p.name}</h3>
                <p class="principle__text">${p.text}</p>
              </div>
            </li>`,
            )
            .join('')}
        </ul>
        <a class="btn btn--primary story__cta" href="#finder" data-reveal data-reveal-delay="0.1">
          Find your fit <span class="btn__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>`
  section.setAttribute('aria-labelledby', 'story-title')
  section.removeAttribute('aria-label')

  const mm = gsap.matchMedia()
  mm.add(PARALLAX, () => {
    const art = section.querySelector('.story-art')
    if (!art) return
    gsap.fromTo(
      art,
      { y: 24 },
      {
        y: -24,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  })
}
