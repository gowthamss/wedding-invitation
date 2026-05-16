import Particles from './Particles'
import CrescentMoon from './CrescentMoon'

export default function Hero() {
  return (
    <header className="hero dot-bg">
      <Particles count={8} />
      <CrescentMoon className="hero-emblem" />
      <p className="hero-bismillah-arabic">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
      <p className="hero-bismillah">Bismillah</p>
      <p className="hero-sub">In the name of Allah, the Most Beneficent and Most Merciful</p>
      <p className="hero-badge">Wedding Invitation</p>
      <div className="hero-rule"></div>
      <div className="hero-names">
        <div className="hero-name">Imthiyaz Ahmed</div>
        <span className="hero-and">&amp;</span>
        <div className="hero-name italic">Rasool Fathima</div>
      </div>
      <p className="hero-date-strip">2nd July 2026 &nbsp;·&nbsp; Chennai</p>
      <div className="hero-scroll" aria-hidden="true">↓</div>
    </header>
  )
}
