import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/sections.css'

import { config } from './config.js'
import { initSmoothScroll, ScrollTrigger } from './js/smooth-scroll.js'
import { initReveals } from './js/reveal.js'
import { initPlaceholders } from './js/placeholders.js'
import { initNav } from './js/nav.js'
import { initFinder } from './js/finder.js'
import { initHero } from './js/hero.js'
import { initCategories } from './js/categories.js'
import { initStory } from './js/story.js'
import { initProducts } from './js/products.js'
import { initShowcase } from './js/showcase.js'
import { initGallery } from './js/gallery.js'
import { initReviews } from './js/reviews.js'
import { initCta, initFooter } from './js/closing.js'

// Render sections first so placeholders and reveals see their markup.
initHero()
initFinder()
initCategories()
initStory()
initProducts()
initShowcase()
initGallery()
initReviews()
initCta()
initFooter()

initPlaceholders()
initSmoothScroll()
initNav()
initReveals()

// Fonts and late images change layout: keep ScrollTrigger positions accurate.
document.fonts?.ready.then(() => ScrollTrigger.refresh())
window.addEventListener('load', () => ScrollTrigger.refresh())

document.documentElement.dataset.demo = String(config.demo.isDemo)
