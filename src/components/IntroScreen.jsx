import { useEffect, useState } from 'react'
import Particles from './Particles'
import CrescentMoon from './CrescentMoon'

export default function IntroScreen({ onOpenClick }) {
  const [introPhase, setIntroPhase] = useState('active')

  const handleOpenClick = () => {
    setIntroPhase('opening')
    onOpenClick()
  }

  return (
    <div className="intro dot-bg">
      <Particles count={14} />
      <div className="intro-content">
        <CrescentMoon className="intro-crescent" />
        <p className="intro-arabic">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
        <p className="intro-tagline">Wedding Invitation</p>
        <div>
          <div className="intro-groom">Imthiyaz Ahmed</div>
          <span className="intro-and">&amp;</span>
          <div className="intro-bride">Rasool Fathima</div>
        </div>
        <p className="intro-date">2nd July 2026 &nbsp;·&nbsp; Chennai</p>
        <div className="intro-btn-wrap">
          <button className="intro-btn" onClick={handleOpenClick}>
            Open Invitation
          </button>
        </div>
      </div>
    </div>
  )
}
