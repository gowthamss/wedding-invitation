import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

const VENUES = [
  {
    id: 'nikkah',
    type: 'Nikkah Ceremony',
    date: '2nd July 2026',
    name: 'Shiraj Hall',
    address: 'Next to Albert Theatre\n4, Whannels Road, Egmore\nChennai — 600 008',
    mapSrc: 'https://www.openstreetmap.org/export/embed.html?bbox=80.243,13.056,80.283,13.096&layer=mapnik&marker=13.076,80.263',
    dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=Shiraj+Hall+Whannels+Road+Egmore+Chennai',
  },
  {
    id: 'walima',
    type: 'Walima Reception',
    date: '5th July 2026',
    name: 'Rasi Mahal',
    address: 'Karur Bypass Road\nNear Kalaingar Arivalayam\nTrichy — 2',
    mapSrc: 'https://www.openstreetmap.org/export/embed.html?bbox=78.665,10.763,78.725,10.823&layer=mapnik&marker=10.793,78.695',
    dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=Rasi+Mahal+Karur+Bypass+Road+Trichy',
  },
]

export default function MapSection() {
  const headingRef = useRef(null)
  useScrollReveal(headingRef)

  return (
    <section className="map-section">
      <div className="inner">
        <div className="heading-area reveal" ref={headingRef}>
          <span className="label">Find Us</span>
          <h2 className="section-heading">Venue Locations</h2>
          <div className="gold-rule" style={{ maxWidth: '300px', margin: '16px auto 0' }}>
            <span className="gold-rule-icon spin">✦</span>
          </div>
        </div>

        <div className="map-grid">
          {VENUES.map((venue) => (
            <MapCard key={venue.id} venue={venue} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MapCard({ venue }) {
  const ref = useRef(null)
  useScrollReveal(ref)

  return (
    <div className="map-card reveal" ref={ref}>
      <div className="map-card-label">
        <span className="map-card-event">{venue.type}</span>
        <span className="map-card-date">{venue.date}</span>
      </div>
      <iframe
        src={venue.mapSrc}
        loading="lazy"
        title={venue.name}
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
      <div className="map-card-info">
        <p className="map-card-venue">{venue.name}</p>
        <p className="map-card-addr">{venue.address}</p>
        <a href={venue.dirUrl} target="_blank" rel="noopener noreferrer" className="map-dir-btn">
          Get Directions
        </a>
      </div>
    </div>
  )
}
