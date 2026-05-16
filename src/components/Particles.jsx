const PARTICLES_CONFIG = [
  { x: '5%', y: '12%', s: '16px', d: '0s', dur: '7s' },
  { x: '12%', y: '75%', s: '10px', d: '1.2s', dur: '9s' },
  { x: '22%', y: '38%', s: '8px', d: '0.5s', dur: '8s' },
  { x: '30%', y: '88%', s: '18px', d: '2s', dur: '6s' },
  { x: '42%', y: '22%', s: '12px', d: '3s', dur: '10s' },
  { x: '55%', y: '65%', s: '9px', d: '1.8s', dur: '7s' },
  { x: '62%', y: '15%', s: '15px', d: '0.8s', dur: '8s' },
  { x: '70%', y: '50%', s: '11px', d: '2.5s', dur: '9s' },
  { x: '78%', y: '80%', s: '8px', d: '0.3s', dur: '6s' },
  { x: '88%', y: '28%', s: '14px', d: '4s', dur: '8s' },
  { x: '92%', y: '70%', s: '10px', d: '1.5s', dur: '7s' },
  { x: '18%', y: '55%', s: '9px', d: '2.2s', dur: '8s' },
  { x: '35%', y: '5%', s: '16px', d: '0.7s', dur: '6s' },
  { x: '75%', y: '95%', s: '11px', d: '1.3s', dur: '9s' },
]

export default function Particles({ count = 14 }) {
  const particles = PARTICLES_CONFIG.slice(0, count).map((config, idx) => (
    { ...config, symbol: idx % 2 === 0 ? '☽' : '✦' }
  ))

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((particle, idx) => (
        <span
          key={idx}
          style={{
            '--x': particle.x,
            '--y': particle.y,
            '--s': particle.s,
            '--d': particle.d,
            '--dur': particle.dur,
          }}
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  )
}
