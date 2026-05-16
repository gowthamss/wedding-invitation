import { useState, useEffect, useRef } from 'react'
import CloudDoors from './components/CloudDoors'
import IntroScreen from './components/IntroScreen'
import Hero from './components/Hero'
import ProseSection from './components/ProseSection'
import CoupleSection from './components/CoupleSection'
import CountdownSection from './components/CountdownSection'
import EventsSection from './components/EventsSection'
import MapSection from './components/MapSection'
import Footer from './components/Footer'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const doorsRef = useRef(null)

  useEffect(() => {
    if (introComplete) {
      document.body.classList.remove('no-scroll')
    } else {
      document.body.classList.add('no-scroll')
    }
  }, [introComplete])

  const handleOpenClick = () => {
    // Trigger doors opening by calling the exposed method
    if (doorsRef.current) {
      doorsRef.current.openDoors()
    }
  }

  return (
    <div>
      {!introComplete && (
        <>
          <CloudDoors ref={doorsRef} onTransitionComplete={() => setIntroComplete(true)} />
          <IntroScreen onOpenClick={handleOpenClick} />
        </>
      )}
      {introComplete && (
        <main>
          <Hero />
          <ProseSection />
          <CoupleSection />
          <CountdownSection />
          <EventsSection />
          <MapSection />
          <Footer />
        </main>
      )}
    </div>
  )
}
