import { useEffect, useState } from 'react'
import useGeolocation from '../hooks/useGeolocation'
import './Ticker.css'

// Scrolling bar fixed to the bottom of the page: date, time and location.
function Ticker() {
  const [now, setNow] = useState(() => new Date())
  const [place, setPlace] = useState('')
  const { position, error, locate } = useGeolocation()

  // clock: update every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  // ask for the visitor's location once, when the site opens
  useEffect(() => {
    locate()
  }, [locate])

  // turn latitude/longitude into a town name (free service, no key needed)
  useEffect(() => {
    if (!position) return
    let cancelled = false
    const coords = `${position.lat.toFixed(3)}, ${position.lon.toFixed(3)}`
    const url =
      'https://api.bigdatacloud.net/data/reverse-geocode-client' +
      `?latitude=${position.lat}&longitude=${position.lon}&localityLanguage=en`

    fetch(url)
      .then((res) => res.json())
      .then((d) => {
        const parts = [d.city || d.locality, d.principalSubdivision, d.countryName]
        const name = parts.filter(Boolean).join(', ')
        if (!cancelled) setPlace(name || coords)
      })
      .catch(() => {
        if (!cancelled) setPlace(coords)
      })

    return () => {
      cancelled = true
    }
  }, [position])

  const date = now.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const time = now.toLocaleTimeString('en-GB')

  let location = 'Detecting your location...'
  if (place) location = place
  else if (error) location = 'Location not shared'

  const items = [
    { icon: 'bi-calendar3', label: 'Date', value: date },
    { icon: 'bi-clock', label: 'Time', value: time },
    { icon: 'bi-geo-alt', label: 'Your location', value: location },
    { icon: 'bi-watch', label: '', value: 'Alberto Watch Company: Repair · Appraisal · Retail' },
  ]

  const group = (hidden) => (
    <div className="ticker-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="ticker-item" key={item.icon}>
          <i className={`bi ${item.icon}`}></i>
          {item.label && <em>{item.label}:</em>} {item.value}
        </span>
      ))}
    </div>
  )

  return (
    <div className="ticker" role="region" aria-label="Date, time and location">
      <div className="ticker-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

export default Ticker
