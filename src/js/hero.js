import { config } from '../config.js'
import { heroStages } from '../data/hero-stages.js'
import { createHeroSequence } from './hero-sequence.js'
import { gsap, prefersReducedMotion, ScrollTrigger, scrollToY } from './smooth-scroll.js'

/** Must match the immersive media query in sections.css. */
const IMMERSIVE = '(min-width: 900px) and (prefers-reduced-motion: no-preference)'
const STACKED = '(max-width: 899px), (prefers-reduced-motion: reduce)'

// Timeline layout (in timeline seconds): a short hold on stage 1, one unit per
// transition, a hold on stage 6.
const LEAD = 0.4
const STEP = 1
const TAIL = 0.6
const TOTAL = LEAD + STEP * (heroStages.length - 1) + TAIL
const transitionAt = (i) => LEAD + STEP * (i - 1) // i = 1..5 → into stage i
const settledAt = (i) => (i === 0 ? 0 : transitionAt(i) + 0.75)

const pad = (n) => String(n).padStart(2, '0')
const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/* ---------------------------------------------------------------------
   Markup
   --------------------------------------------------------------------- */

/** Splits a headline into word spans; `*word*` becomes the emphasised word. */
function headlineMarkup(text, emphasis) {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((part) => {
      if (part.startsWith('*')) {
        const word = escape(part.slice(1, -1))
        return [
          `<span class="hero-word"><em class="hero-em hero-em--${emphasis}">${word}<span class="hero-em__line" aria-hidden="true"></span></em></span>`,
        ]
      }
      return part
        .split(/(\s+)/)
        .map((w) => (/^\s+$/.test(w) ? ' ' : w ? `<span class="hero-word">${escape(w)}</span>` : ''))
    })
    .join('')
}

const devices = {
  phone: (id) => `
    <g class="hero-scene__device">
      <rect x="208" y="70" width="184" height="460" rx="40" fill="url(#body-${id})" stroke="rgba(185,216,255,0.45)" stroke-width="1.5"/>
      <rect x="217" y="79" width="166" height="442" rx="32" fill="url(#screen-${id})"/>
      <rect x="276" y="92" width="48" height="13" rx="6.5" fill="#05080f"/>
      <circle cx="300" cy="300" r="58" fill="none" stroke="rgba(185,216,255,0.35)"/>
      <path d="M300 250 L312 300 L300 350 L288 300 Z" fill="rgba(185,216,255,0.85)"/>
      <rect x="250" y="440" width="100" height="6" rx="3" fill="rgba(185,216,255,0.5)"/>
      <rect x="268" y="456" width="64" height="5" rx="2.5" fill="rgba(185,216,255,0.28)"/>
      <path d="M226 100 L330 100 L240 420 L226 420 Z" fill="rgba(255,255,255,0.05)"/>
      <rect x="393" y="170" width="4" height="56" rx="2" fill="rgba(185,216,255,0.4)"/>
    </g>`,
  camera: (id) => `
    <g class="hero-scene__device">
      <rect x="150" y="150" width="300" height="300" rx="78" fill="url(#body-${id})" stroke="rgba(185,216,255,0.45)" stroke-width="1.5"/>
      ${[
        [235, 235, 58],
        [365, 235, 58],
        [235, 365, 58],
      ]
        .map(
          ([cx, cy, r]) => `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#070b14" stroke="rgba(185,216,255,0.4)" stroke-width="3"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="url(#screen-${id})"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.26}" fill="#05080f"/>
        <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.1}" fill="rgba(255,255,255,0.75)"/>`,
        )
        .join('')}
      <circle cx="365" cy="365" r="22" fill="rgba(233,241,255,0.85)"/>
      <circle cx="365" cy="365" r="34" fill="none" stroke="rgba(185,216,255,0.3)"/>
    </g>`,
  tablet: (id) => `
    <g class="hero-scene__device">
      <rect x="150" y="95" width="300" height="410" rx="30" fill="url(#body-${id})" stroke="rgba(185,216,255,0.45)" stroke-width="1.5"/>
      <rect x="161" y="106" width="278" height="388" rx="22" fill="url(#screen-${id})"/>
      <rect x="185" y="140" width="110" height="140" rx="12" fill="rgba(185,216,255,0.16)"/>
      <rect x="305" y="140" width="110" height="64" rx="12" fill="rgba(185,216,255,0.24)"/>
      <rect x="305" y="216" width="110" height="64" rx="12" fill="rgba(185,216,255,0.12)"/>
      <rect x="185" y="296" width="230" height="10" rx="5" fill="rgba(185,216,255,0.35)"/>
      <rect x="185" y="318" width="160" height="8" rx="4" fill="rgba(185,216,255,0.2)"/>
      <rect x="462" y="150" width="8" height="200" rx="4" transform="rotate(8 466 250)" fill="rgba(185,216,255,0.55)"/>
    </g>`,
  watch: (id) => `
    <g class="hero-scene__device">
      <rect x="300" y="110" width="150" height="350" rx="34" fill="#16202f" stroke="rgba(185,216,255,0.25)" opacity="0.85"/>
      <rect x="308" y="118" width="134" height="334" rx="27" fill="url(#screen-${id})" opacity="0.45"/>
      <rect x="182" y="120" width="96" height="120" rx="30" fill="rgba(185,216,255,0.14)"/>
      <rect x="182" y="370" width="96" height="120" rx="30" fill="rgba(185,216,255,0.14)"/>
      <rect x="150" y="215" width="160" height="180" rx="54" fill="url(#body-${id})" stroke="rgba(185,216,255,0.5)" stroke-width="1.5"/>
      <rect x="163" y="228" width="134" height="154" rx="44" fill="url(#screen-${id})"/>
      <circle cx="230" cy="305" r="44" fill="none" stroke="#C7F36B" stroke-width="6" stroke-dasharray="190 300" stroke-linecap="round" transform="rotate(-90 230 305)"/>
      <circle cx="230" cy="305" r="30" fill="none" stroke="rgba(185,216,255,0.8)" stroke-width="5" stroke-dasharray="120 200" stroke-linecap="round" transform="rotate(-90 230 305)"/>
      <rect x="310" y="270" width="9" height="34" rx="4" fill="rgba(185,216,255,0.55)"/>
      <path d="M92 300 a14 14 0 1 1 9 24 l-2 22 h-7 l-2-25 a14 14 0 0 1 2-21z" fill="rgba(185,216,255,0.55)"/>
    </g>`,
}

const sceneTilt = [-18, -8, -26, 10, -14, -22]
const sceneDeviceAngle = [-8, 0, 6, -4, 0, -10]

/** Designed full-stage fallback scene for a stage with no image. */
function sceneMarkup(stage, i) {
  const id = `${stage.id}-${i}`
  const tilt = sceneTilt[i % sceneTilt.length]
  const angle = sceneDeviceAngle[i % sceneDeviceAngle.length]
  const draw = devices[stage.device] ?? devices.phone
  return `
    <div class="hero-scene" aria-hidden="true">
      <span class="hero-scene__num">${pad(i + 1)}</span>
      <svg class="hero-scene__art" viewBox="0 0 600 600" focusable="false" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="body-${id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#2b3a52"/>
            <stop offset="0.5" stop-color="#18212f"/>
            <stop offset="1" stop-color="#0d1420"/>
          </linearGradient>
          <linearGradient id="screen-${id}" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0" stop-color="#397BFF" stop-opacity="0.9"/>
            <stop offset="0.55" stop-color="#1b3f8f"/>
            <stop offset="1" stop-color="#0b1426"/>
          </linearGradient>
        </defs>
        <g class="hero-scene__rings">
          <ellipse cx="300" cy="300" rx="290" ry="96" fill="none" stroke="rgba(185,216,255,0.42)" transform="rotate(${tilt} 300 300)"/>
          <ellipse cx="300" cy="300" rx="236" ry="236" fill="none" stroke="rgba(185,216,255,0.16)" stroke-dasharray="2 7"/>
          <ellipse cx="300" cy="300" rx="300" ry="150" fill="none" stroke="rgba(57,123,255,0.28)" transform="rotate(${tilt + 48} 300 300)"/>
          <circle cx="${300 + 290 * Math.cos((tilt * Math.PI) / 180)}" cy="${300 + 290 * Math.sin((tilt * Math.PI) / 180)}" r="5" fill="#C7F36B"/>
        </g>
        <g transform="rotate(${angle} 300 300)">${draw(id)}</g>
      </svg>
      <span class="hero-scene__label">Stage ${i + 1} · ${escape(stage.eyebrow)} — image placeholder</span>
    </div>`
}

function chapterMarkup(stage, i, total) {
  const isFirst = i === 0
  const tag = isFirst ? 'h1' : 'h2'
  const emphasis = i === 1 || i === 4 ? 'tint' : 'marker'
  return `
    <article class="hero-chapter${isFirst ? ' is-first' : ''}" data-stage="${i}" aria-labelledby="hero-title-${i}">
      <div class="hero-chapter__visual hero-visual">
        ${sceneMarkup(stage, i)}
        <img class="hero-visual__img" src="${stage.image}" alt="${escape(stage.alt)}"
          ${isFirst ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
      </div>
      <div class="hero-chapter__copy">
        <div class="hero-chapter__text">
          <p class="hero-chapter__meta" aria-hidden="true">${pad(i + 1)} / ${pad(total)}</p>
          <p class="eyebrow hero-chapter__eyebrow">${escape(stage.eyebrow)}</p>
          <${tag} class="hero-chapter__title" id="hero-title-${i}">${headlineMarkup(stage.headline, emphasis)}</${tag}>
          <p class="hero-chapter__body">${escape(stage.body)}</p>
        </div>
        ${
          isFirst
            ? `<div class="hero__ctas">
                <a class="btn btn--primary" href="#products">Explore devices <span class="btn__arrow" aria-hidden="true">→</span></a>
                <a class="btn btn--ghost-light" href="#finder">Find your fit</a>
              </div>`
            : ''
        }
      </div>
    </article>`
}

function heroMarkup() {
  const total = heroStages.length
  return `
    <div class="hero__stage">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="hero__sequence" aria-hidden="true"></div>
      <div class="hero__chapters">
        ${heroStages.map((s, i) => chapterMarkup(s, i, total)).join('')}
      </div>
      <div class="hero__bar">
        <p class="hero__counter" aria-hidden="true">
          <span class="hero__counter-current">01</span><span class="hero__counter-sep">/</span>${pad(total)}
        </p>
        <ol class="hero__progress" role="list" aria-label="Story stages">
          ${heroStages
            .map(
              (s, i) => `
            <li>
              <button class="hero__seg" type="button" data-stage="${i}" aria-label="Go to stage ${i + 1}: ${escape(s.eyebrow)}"${i === 0 ? ' aria-current="step"' : ''}>
                <span class="hero__seg-track"><span class="hero__seg-fill"></span></span>
              </button>
            </li>`,
            )
            .join('')}
        </ol>
        <p class="hero__cue" aria-hidden="true"><span class="hero__cue-line"></span>Scroll to explore</p>
      </div>
    </div>`
}

/* ---------------------------------------------------------------------
   Behaviour
   --------------------------------------------------------------------- */

/** Wires each stills image: keep it if it loads, reveal the designed scene if not. */
function wireStills(root, onFirstReady) {
  root.querySelectorAll('.hero-visual').forEach((visual, i) => {
    const img = visual.querySelector('.hero-visual__img')
    const scene = visual.querySelector('.hero-scene')
    const ready = () => i === 0 && onFirstReady()
    const missing = () => {
      img.remove()
      visual.classList.add('is-fallback')
      scene.removeAttribute('aria-hidden')
      scene.setAttribute('role', 'img')
      scene.setAttribute('aria-label', `${img.alt} (image placeholder)`)
      ready()
    }
    const loaded = () => {
      visual.classList.add('is-loaded')
      ready()
    }
    if (img.complete && img.loading !== 'lazy') {
      img.naturalWidth ? loaded() : missing()
    } else {
      img.addEventListener('load', loaded, { once: true })
      img.addEventListener('error', missing, { once: true })
    }
  })
}

function hidePreloader(onHidden) {
  const el = document.getElementById('preloader')
  if (!el || el.dataset.done) return onHidden()
  el.dataset.done = ''
  if (prefersReducedMotion()) {
    el.remove()
    return onHidden()
  }
  gsap.to(el, {
    autoAlpha: 0,
    duration: 0.45,
    ease: 'power2.out',
    onComplete: () => el.remove(),
  })
  onHidden()
}

function playIntro(root) {
  if (prefersReducedMotion()) return
  const first = root.querySelector('.hero-chapter.is-first')
  const visual = first.querySelector('.hero-visual')
  const media = visual.classList.contains('is-loaded')
    ? visual.querySelector('.hero-visual__img')
    : visual.querySelector('.hero-scene__art')
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
  intro
    .from(media, { scale: 0.92, opacity: 0, duration: 1.2 }, 0)
    .from(first.querySelector('.hero-chapter__eyebrow'), { y: 16, opacity: 0, duration: 0.6 }, 0.15)
    .from(first.querySelectorAll('.hero-word'), { yPercent: 60, opacity: 0, duration: 0.7, stagger: 0.04 }, 0.2)
    .from(first.querySelector('.hero-em__line'), { scaleX: 0, duration: 0.6, ease: 'power2.inOut' }, 0.75)
    .from(first.querySelector('.hero-chapter__body'), { y: 16, opacity: 0, duration: 0.6 }, 0.5)
    .from(root.querySelectorAll('.hero__ctas, .hero__bar'), { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.65)
}

/** Desktop: one pinned panel scrubbing through all six stages. */
function buildImmersive(root, sequence) {
  const chapters = gsap.utils.toArray('.hero-chapter', root)
  const texts = chapters.map((c) => c.querySelector('.hero-chapter__text'))
  const visuals = chapters.map((c) => c.querySelector('.hero-visual'))
  const segFills = gsap.utils.toArray('.hero__seg-fill', root)
  const segs = gsap.utils.toArray('.hero__seg', root)
  const counter = root.querySelector('.hero__counter-current')
  const cue = root.querySelector('.hero__cue')

  // Stages 2–6 start hidden.
  gsap.set(texts.slice(1), { autoAlpha: 0 })
  gsap.set(visuals.slice(1), { autoAlpha: 0, scale: 1.06 })
  chapters.slice(1).forEach((c) => {
    gsap.set(c.querySelectorAll('.hero-word, .hero-chapter__eyebrow, .hero-chapter__body'), { y: 22, opacity: 0 })
    gsap.set(c.querySelector('.hero-em__line'), { scaleX: 0 })
  })

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  for (let i = 1; i < chapters.length; i++) {
    const t = transitionAt(i)
    const prev = chapters[i - 1]
    const cur = chapters[i]
    tl.to(texts[i - 1], { autoAlpha: 0, y: -24, duration: 0.32, ease: 'power1.in' }, t)
      .to(visuals[i - 1], { autoAlpha: 0, scale: 1.03, duration: 0.5, ease: 'power1.inOut' }, t)
      .to(visuals[i], { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, t + 0.08)
      .fromTo(cur.querySelector('.hero-scene__device'), { y: 40, rotation: 3, svgOrigin: '300 300' }, { y: 0, rotation: 0, svgOrigin: '300 300', duration: 0.9 }, t)
      .fromTo(cur.querySelector('.hero-scene__rings'), { rotation: -10, svgOrigin: '300 300' }, { rotation: 0, svgOrigin: '300 300', duration: 1 }, t)
      .set(texts[i], { autoAlpha: 1, y: 0 }, t + 0.3)
      .to(cur.querySelector('.hero-chapter__eyebrow'), { y: 0, opacity: 1, duration: 0.3 }, t + 0.3)
      .to(cur.querySelectorAll('.hero-word'), { y: 0, opacity: 1, duration: 0.35, stagger: 0.025 }, t + 0.34)
      .to(cur.querySelector('.hero-em__line'), { scaleX: 1, duration: 0.25, ease: 'power2.inOut' }, t + 0.62)
      .to(cur.querySelector('.hero-chapter__body'), { y: 0, opacity: 1, duration: 0.35 }, t + 0.45)
    // Gentle drift on the outgoing device.
    tl.to(prev.querySelector('.hero-scene__device'), { y: -30, svgOrigin: '300 300', duration: 0.5, ease: 'power1.in' }, t)
  }
  tl.to({}, { duration: TAIL }, transitionAt(chapters.length - 1) + STEP - 0.0001)

  let activeStage = 0
  const st = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: () => `+=${window.innerHeight * 4.5}`,
    pin: true,
    scrub: 0.6,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    animation: tl,
    onUpdate(self) {
      const time = self.progress * TOTAL
      let stage = 0
      for (let i = 1; i < chapters.length; i++) if (time >= transitionAt(i) + 0.3) stage = i
      segFills.forEach((fill, i) => {
        const start = i === 0 ? 0 : transitionAt(i)
        const end = i === chapters.length - 1 ? TOTAL : transitionAt(i + 1)
        const p = gsap.utils.clamp(0, 1, (time - start) / (end - start))
        fill.style.transform = `scaleX(${i < stage ? 1 : i === stage ? Math.max(p, 0.08) : 0})`
      })
      if (stage !== activeStage) {
        activeStage = stage
        counter.textContent = pad(stage + 1)
        segs.forEach((s, i) => (i === stage ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current')))
      }
      cue.classList.toggle('is-hidden', self.progress > 0.03)
      sequence?.setProgress(self.progress)
    },
  })

  const onSeg = (e) => {
    const seg = e.target.closest('.hero__seg')
    if (!seg) return
    const stage = Number(seg.dataset.stage)
    scrollToY(st.start + (st.end - st.start) * (settledAt(stage) / TOTAL))
  }
  root.addEventListener('click', onSeg)

  return () => {
    root.removeEventListener('click', onSeg)
    segs.forEach((s, i) => (i === 0 ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current')))
    counter.textContent = '01'
    segFills.forEach((f) => (f.style.transform = ''))
    cue.classList.remove('is-hidden')
  }
}

/** Mobile / reduced motion: stacked chapters with gentle reveals. */
function buildStacked(root) {
  if (prefersReducedMotion()) return
  gsap.utils.toArray('.hero-chapter:not(.is-first)', root).forEach((chapter) => {
    gsap.from(chapter.querySelectorAll('.hero-visual, .hero-chapter__text > *'), {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
      scrollTrigger: { trigger: chapter, start: 'top 85%', once: true },
    })
  })
}

export function initHero() {
  const root = document.getElementById('hero')
  if (!root) return
  root.innerHTML = heroMarkup()

  let introStarted = false
  const startIntro = () => {
    if (introStarted) return
    introStarted = true
    hidePreloader(() => playIntro(root))
  }
  // Never hold the page behind the preloader for more than 2 seconds.
  setTimeout(startIntro, 2000)

  // Optional canvas sequence (desktop immersive only), with fallback to stills.
  let sequence = null
  const sequenceHost = root.querySelector('.hero__sequence')
  if (config.HERO_MODE === 'sequence' && window.matchMedia(IMMERSIVE).matches) {
    root.classList.add('is-sequence')
    sequence = createHeroSequence(sequenceHost, config.HERO_SEQUENCE, {
      onReady: startIntro,
      onFail: () => {
        root.classList.remove('is-sequence')
        sequence = null
      },
    })
  }

  wireStills(root, () => {
    if (!root.classList.contains('is-sequence')) startIntro()
  })

  const mm = gsap.matchMedia()
  mm.add(IMMERSIVE, () => buildImmersive(root, sequence && !sequence.failed ? sequence : null))
  mm.add(STACKED, () => buildStacked(root))
}
