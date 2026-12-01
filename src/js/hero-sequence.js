/**
 * Optional canvas image-sequence for the hero (HERO_MODE = "sequence").
 *
 * Frames: <path><0001>.<ext> … up to frameCount. DPR is capped at 2, frames
 * are cover-fitted, and the first frames preload immediately while the rest
 * load during idle time. If the sequence is missing or mostly fails, the
 * module calls onFail() so the hero falls back to stills/placeholders.
 */
const idle = window.requestIdleCallback || ((cb) => setTimeout(() => cb({ timeRemaining: () => 8 }), 60))

export function createHeroSequence(container, { path, extension, digits, frameCount }, { onReady, onFail } = {}) {
  const canvas = document.createElement('canvas')
  canvas.className = 'hero__canvas'
  canvas.setAttribute('aria-hidden', 'true')
  container.append(canvas)
  const ctx = canvas.getContext('2d')

  const frames = new Array(frameCount)
  let loaded = 0
  let attempted = 0
  let failed = false
  let target = 0
  let current = 0
  let raf = 0
  let destroyed = false

  const src = (i) => `${path}${String(i + 1).padStart(digits, '0')}.${extension}`

  function fail() {
    if (failed || destroyed) return
    failed = true
    destroy()
    onFail?.()
  }

  function load(i) {
    return new Promise((resolve) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        frames[i] = img
        loaded++
        attempted++
        resolve(true)
      }
      img.onerror = () => {
        attempted++
        resolve(false)
      }
      img.src = src(i)
    })
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const { clientWidth: w, clientHeight: h } = canvas
    canvas.width = Math.max(1, Math.round(w * dpr))
    canvas.height = Math.max(1, Math.round(h * dpr))
    draw(Math.round(current))
  }

  function nearestFrame(i) {
    for (let d = 0; d < frameCount; d++) {
      if (frames[i - d]) return frames[i - d]
      if (frames[i + d]) return frames[i + d]
    }
    return null
  }

  function draw(i) {
    const img = nearestFrame(Math.max(0, Math.min(frameCount - 1, i)))
    if (!img) return
    const cw = canvas.width
    const ch = canvas.height
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
    const w = img.naturalWidth * scale
    const h = img.naturalHeight * scale
    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
  }

  function loop() {
    current += (target - current) * 0.2
    if (Math.abs(target - current) < 0.01) current = target
    draw(Math.round(current))
    raf = current === target ? 0 : requestAnimationFrame(loop)
  }

  function setProgress(p) {
    if (failed || destroyed) return
    target = Math.max(0, Math.min(1, p)) * (frameCount - 1)
    if (!raf) raf = requestAnimationFrame(loop)
  }

  function destroy() {
    destroyed = true
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    canvas.remove()
  }

  // First frame decides whether the sequence exists at all.
  load(0).then((ok) => {
    if (!ok) return fail()
    window.addEventListener('resize', resize)
    resize()
    onReady?.()
    const eager = Math.min(8, frameCount)
    Promise.all(Array.from({ length: eager - 1 }, (_, k) => load(k + 1))).then(() => {
      let next = eager
      const pump = (deadline) => {
        while (next < frameCount && deadline.timeRemaining() > 4) load(next++)
        if (next < frameCount) idle(pump)
        else checkHealth()
      }
      idle(pump)
    })
  })

  function checkHealth() {
    const wait = () => {
      if (destroyed) return
      if (attempted < frameCount) return setTimeout(wait, 200)
      if (loaded < frameCount * 0.1) fail()
    }
    wait()
  }

  return { setProgress, destroy, get failed() { return failed } }
}
