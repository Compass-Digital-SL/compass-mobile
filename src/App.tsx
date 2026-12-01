import { useEffect } from 'react'
import { Header } from './components/Header'
import { ProgressBearing } from './components/ProgressBearing'
import { ScrollTrigger } from './hooks/useScene'
import { Bearing } from './scenes/Bearing'
import { FinalCta } from './scenes/FinalCta'
import { Finder } from './scenes/Finder'
import { Footer } from './scenes/Footer'
import { Hero } from './scenes/Hero'
import { Inside } from './scenes/Inside'
import { Range } from './scenes/Range'
import { Services } from './scenes/Services'

export default function App() {
  useEffect(() => {
    // Web fonts change text metrics; recalculate pin positions once they are ready.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Header />
      <ProgressBearing />
      <main id="main">
        <Hero />
        <Bearing />
        <Inside />
        <Range />
        <Services />
        <Finder />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
