import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

const EVENTS = [
  {
    id: 'nikkah',
    type: 'Nikkah Ceremony',
    date: 'Thursday · 2nd July 2026',
    image: 'https://images.unsplash.com/photo-1606216174052-a76d0c93aaaa?w=300&h=450&fit=crop',
    icon: '☽',
    month: 'July',
    day: '02',
    year: 'Thursday · 2026',
    hijri: 'Hijri 1448 · Muharram 16th',
    time: '10 : 45 AM — 11 : 45 AM',
    venue: 'Shiraj Hall',
    address: 'Next to Albert Theatre\n4, Whannels Road, Egmore\nChennai — 600 008',
    mapUrl: 'https://www.google.com/maps/search/Shiraj+Hall+Whannels+Road+Egmore+Chennai',
  },
  {
    id: 'walima',
    type: 'Walima Reception',
    date: 'Sunday · 5th July 2026',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=300&h=450&fit=crop',
    icon: '✦',
    month: 'July',
    day: '05',
    year: 'Sunday · 2026',
    hijri: '',
    time: '12 : 00 PM Onwards',
    venue: 'Rasi Mahal',
    address: 'Karur Bypass Road\nNear Kalaingar Arivalayam\nTrichy — 2',
    mapUrl: 'https://www.google.com/maps/search/Rasi+Mahal+Karur+Bypass+Road+Trichy',
  },
]

export default function EventsSection() {
  const headingRef = useRef(null)
  useScrollReveal(headingRef)

  return (
    <section className="events-section">
      <div className="heading-area reveal" ref={headingRef}>
        <span className="label">Save the Date</span>
        <h2 className="section-heading">Wedding Events</h2>
        <div className="gold-rule">
          <span className="gold-rule-icon spin">✦</span>
        </div>
      </div>

      <div className="events-grid">
        {EVENTS.map((event, idx) => (
          <FlipCard key={event.id} event={event} index={idx} />
        ))}
      </div>
    </section>
  )
}

function FlipCard({ event, index }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const cardRef = useRef(null)
  useScrollReveal(cardRef)

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: index * 0.1 }
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 }
    }
  }

  return (
    <motion.div
      ref={cardRef}
      className={`flip-card reveal ${isFlipped ? 'flipped' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true }}
    >
      <div className="flip-inner">
        {/* Front */}
        <div className="flip-front">
          <div className="flip-sparkles" aria-hidden="true">
            <span style={{ '--x': '12%', '--y': '10%', '--s': '13px', '--d': '0s', '--dur': '2.5s' }}>✦</span>
            <span style={{ '--x': '80%', '--y': '8%', '--s': '10px', '--d': '.6s', '--dur': '2s' }}>✦</span>
            <span style={{ '--x': '8%', '--y': '60%', '--s': '12px', '--d': '1s', '--dur': '3s' }}>☽</span>
            <span style={{ '--x': '85%', '--y': '55%', '--s': '10px', '--d': '1.4s', '--dur': '2.5s' }}>✦</span>
            <span style={{ '--x': '50%', '--y': '4%', '--s': '9px', '--d': '.8s', '--dur': '2s' }}>✦</span>
          </div>
          <div className="char-wrap">
            <img
              className="char-svg"
              src={event.image}
              alt={event.type}
            />
          </div>
          <p className="flip-event-type">{event.type}</p>
          <p className="flip-event-date">{event.date}</p>
          <p className="flip-hint">Tap to view details ↺</p>
        </div>

        {/* Back */}
        <div className="flip-back">
          <p className="event-type">{event.type}</p>
          <span className="event-moon">{event.icon}</span>
          <p className="event-month">{event.month}</p>
          <p className="event-day">{event.day}</p>
          <p className="event-weekyear">{event.year}</p>
          {event.hijri && <p className="event-hijri">{event.hijri}</p>}
          <div className="event-hr"></div>
          <p className="event-time">{event.time}</p>
          <div className="event-hr"></div>
          <p className="event-venue-name">{event.venue}</p>
          <p className="event-venue-addr">{event.address}</p>
          <a
            href={event.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="event-map-btn"
          >
            View on Map
          </a>
          <span className="flip-back-hint">Tap to flip back ↺</span>
        </div>
      </div>
    </motion.div>
  )
}
