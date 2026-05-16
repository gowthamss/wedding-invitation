import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const COUPLE_DATA = [
  {
    id: 'groom',
    role: 'Groom',
    name: 'Dr. Imthiyaz Ahmed',
    quals: 'M.B.B.S., M.D. (Internal Medicine)',
    parentsLabel: 'Parents',
    parents: 'Mr. A. Rasheed Ali & Mrs. P. Halima Begum'
  },
  {
    id: 'bride',
    role: 'Bride',
    name: 'Dr. Rasool Fathima',
    quals: 'B.D.S., M.D.S. (Orthodontics)',
    parentsLabel: 'Parents',
    parents: 'Mr. S. Rasool Pasha & Mrs. S. Ayesha Begum'
  }
]

export default function CoupleSection() {
  const headingRef = useRef(null)
  const groomRef = useRef(null)
  const brideRef = useRef(null)

  useScrollReveal(headingRef)
  useScrollReveal(groomRef, 'left')
  useScrollReveal(brideRef, 'right')

  return (
    <section className="couple-section">
      <div className="inner">
        <div className="heading-area reveal" ref={headingRef}>
          <span className="label">The Blessed Union</span>
          <div className="gold-rule">
            <span className="gold-rule-icon spin">✦</span>
          </div>
        </div>
        <div className="couple-grid">
          {COUPLE_DATA.map((person, idx) => (
            <div
              key={person.id}
              className={`person ${idx === 0 ? 'reveal-left' : 'reveal-right'}`}
              ref={idx === 0 ? groomRef : brideRef}
            >
              <div className="role">{person.role}</div>
              <h3>{person.name}</h3>
              <div className="quals">{person.quals}</div>
              <div className="parents-label">{person.parentsLabel}</div>
              <div className="parents">{person.parents}</div>
            </div>
          ))}
          <div className="couple-sep">
            <div className="sep-line"></div>
            <div className="sep-and">&amp;</div>
            <div className="sep-line"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
