import { useEffect, useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function ProseSection() {
  const ref = useRef(null)

  useScrollReveal(ref)

  return (
    <div className="prose-section reveal" ref={ref}>
      <span className="label" style={{ marginBottom: '16px' }}>A Joyous Occasion</span>
      <div className="gold-rule">
        <span className="gold-rule-icon spin">✦</span>
      </div>
      <p>
        We cordially invite your esteemed presence and blessings with family and friends on the auspicious occasion of the <strong>Nikkaah</strong> of our beloved ones.
      </p>
    </div>
  )
}
