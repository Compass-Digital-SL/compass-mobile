/**
 * Designed fallbacks for missing images.
 *
 * Any <img data-ph> that fails to load is replaced by a styled surface with
 * an abstract device silhouette, orbit lines and a visible label, so the page
 * never shows a broken-image icon.
 *
 *   <img src="…" alt="…" data-ph="phone" data-ph-tone="midnight" data-ph-label="…">
 *
 * data-ph:       silhouette: phone | fold | tablet | watch | buds | camera | scene
 * data-ph-tone:  midnight | graphite | cloud | ice (default midnight)
 * data-ph-label: visible label (defaults to the alt text)
 */

const silhouettes = {
  phone: `
    <rect x="72" y="28" width="56" height="144" rx="14" class="ph-body"/>
    <rect x="77" y="33" width="46" height="134" rx="10" class="ph-screen"/>
    <circle cx="100" cy="41" r="2.5" class="ph-detail"/>`,
  fold: `
    <rect x="44" y="36" width="56" height="128" rx="10" class="ph-body" transform="skewY(-6) translate(0 10)"/>
    <rect x="100" y="36" width="56" height="128" rx="10" class="ph-body"/>
    <rect x="105" y="41" width="46" height="118" rx="7" class="ph-screen"/>
    <line x1="100" y1="40" x2="100" y2="164" class="ph-line"/>`,
  tablet: `
    <rect x="48" y="30" width="104" height="140" rx="14" class="ph-body"/>
    <rect x="54" y="36" width="92" height="128" rx="9" class="ph-screen"/>
    <circle cx="100" cy="33" r="1.5" class="ph-detail"/>`,
  watch: `
    <rect x="84" y="20" width="32" height="44" rx="10" class="ph-band"/>
    <rect x="84" y="136" width="32" height="44" rx="10" class="ph-band"/>
    <rect x="70" y="58" width="60" height="84" rx="20" class="ph-body"/>
    <rect x="76" y="64" width="48" height="72" rx="15" class="ph-screen"/>
    <rect x="130" y="88" width="5" height="16" rx="2" class="ph-detail"/>`,
  buds: `
    <rect x="58" y="98" width="84" height="62" rx="28" class="ph-body"/>
    <line x1="62" y1="116" x2="138" y2="116" class="ph-line"/>
    <path d="M78 54 a16 16 0 1 1 10 28 l-2 26 h-8 l-2-30 a16 16 0 0 1 2-24z" class="ph-screen"/>
    <path d="M122 54 a16 16 0 1 0 -10 28 l2 26 h8 l2-30 a16 16 0 0 0 -2-24z" class="ph-screen"/>`,
  camera: `
    <rect x="52" y="52" width="96" height="96" rx="28" class="ph-body"/>
    <circle cx="82" cy="82" r="16" class="ph-screen"/>
    <circle cx="118" cy="82" r="16" class="ph-screen"/>
    <circle cx="82" cy="118" r="16" class="ph-screen"/>
    <circle cx="118" cy="118" r="5" class="ph-detail"/>`,
  scene: `
    <circle cx="100" cy="100" r="34" class="ph-screen"/>
    <circle cx="100" cy="100" r="12" class="ph-detail"/>`,
}

const escape = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Returns placeholder markup for a silhouette, tone and label. */
export function placeholderMarkup({ silhouette = 'phone', tone = 'midnight', label = '' } = {}) {
  const shape = silhouettes[silhouette] ?? silhouettes.phone
  return `
    <svg class="ph__art" viewBox="0 0 200 200" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <ellipse cx="100" cy="100" rx="96" ry="34" class="ph-orbit" transform="rotate(-18 100 100)"/>
      <ellipse cx="100" cy="100" rx="78" ry="78" class="ph-orbit ph-orbit--faint"/>
      ${shape}
      <circle cx="186" cy="74" r="3" class="ph-signal"/>
    </svg>
    ${label ? `<span class="ph__label">${escape(label)}</span>` : ''}`
}

/** Builds a placeholder element that can stand in for an image. */
export function createPlaceholder({ silhouette, tone = 'midnight', label = '', alt = '', className = '' } = {}) {
  const el = document.createElement('div')
  el.className = `ph ph--${tone} ${className}`.trim()
  if (alt) {
    el.setAttribute('role', 'img')
    el.setAttribute('aria-label', alt)
  } else {
    el.setAttribute('aria-hidden', 'true')
  }
  el.innerHTML = placeholderMarkup({ silhouette, tone, label })
  return el
}

function replaceImage(img) {
  if (img.dataset.phApplied) return
  img.dataset.phApplied = ''
  const ph = createPlaceholder({
    silhouette: img.dataset.ph || 'phone',
    tone: img.dataset.phTone || 'midnight',
    label: img.dataset.phLabel ?? img.alt,
    alt: img.alt,
    className: img.className,
  })
  img.replaceWith(ph)
}

/** Watches every image marked with data-ph, including ones added later. */
export function initPlaceholders(root = document) {
  // `error` does not bubble, so listen in the capture phase.
  document.addEventListener(
    'error',
    (e) => {
      if (e.target instanceof HTMLImageElement && 'ph' in e.target.dataset) replaceImage(e.target)
    },
    true,
  )
  root.querySelectorAll('img[data-ph]').forEach((img) => {
    // Lazy images that have not started loading can report `complete`, so
    // only pre-check eager images; lazy ones are caught by the error listener.
    const eager = img.loading !== 'lazy'
    if (!img.getAttribute('src') || (eager && img.complete && img.naturalWidth === 0)) {
      replaceImage(img)
    }
  })
}
