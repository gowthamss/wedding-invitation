import { useState, useEffect } from 'react'

export default function CountdownSection() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    done: false,
  })

  useEffect(() => {
    const target = new Date('2026-07-02T10:45:00').getTime()

    const tick = () => {
      const now = new Date().getTime()
      const diff = target - now

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true })
        return
      }

      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        done: false,
      })
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <section className="countdown-section">
      <div className="cd-inner">
        <span className="cd-label-top">Counting Down</span>
        <h2 className="cd-heading">To the Nikkah</h2>
        <p className="cd-sub">Thursday, 2nd July 2026 · 10:45 AM</p>

        {countdown.done ? (
          <div className="cd-done">
            Alhamdulillah! The blessed day has arrived.
          </div>
        ) : (
          <div className="cd-grid">
            <CountdownBox value={pad(countdown.days)} label="Days" />
            <CountdownBox value={pad(countdown.hours)} label="Hours" />
            <CountdownBox value={pad(countdown.minutes)} label="Minutes" />
            <CountdownBox value={pad(countdown.seconds)} label="Seconds" />
          </div>
        )}
      </div>
    </section>
  )
}

function CountdownBox({ value, label }) {
  return (
    <div className="cd-box">
      <span className="cd-num">{value}</span>
      <div className="cd-unit">{label}</div>
    </div>
  )
}
