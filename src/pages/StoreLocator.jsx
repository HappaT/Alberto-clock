import { useEffect, useMemo, useState } from 'react'
import PageTitle from '../components/PageTitle'
import useGeolocation from '../hooks/useGeolocation'
import './StoreLocator.css'

// Haversine formula: distance in km between two latitude/longitude points.
function distanceKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function mapUrl(store) {
  const w = store.lon - 0.01
  const e = store.lon + 0.01
  const s = store.lat - 0.006
  const n = store.lat + 0.006
  return `https://www.openstreetmap.org/export/embed.html?bbox=${w}%2C${s}%2C${e}%2C${n}&layer=mapnik&marker=${store.lat}%2C${store.lon}`
}

function StoreLocator() {
  const [stores, setStores] = useState(null)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const { position, error: geoError, loading, locate } = useGeolocation()

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}stores.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load the store list.')
        return res.json()
      })
      .then((data) => setStores(data.stores))
      .catch((err) => setError(err.message))
  }, [])

  // add a distance to every store and sort by it once we know the position
  const list = useMemo(() => {
    if (!stores) return []
    const withDistance = stores.map((s) => ({
      ...s,
      distance: position ? distanceKm(position, s) : null,
    }))
    return position
      ? withDistance.sort((a, b) => a.distance - b.distance)
      : withDistance
  }, [stores, position])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!stores) return <p className="text-secondary">Loading...</p>

  const selected = list.find((s) => s.id === selectedId) || list[0]

  return (
    <>
      <PageTitle
        title="Store Locator"
        subtitle="Find an Alberto Watch Company store near you."
      />

      <div className="locate-bar">
        <button className="btn btn-gold" onClick={locate} disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>{' '}
              Finding you...
            </>
          ) : (
            <>
              <i className="bi bi-geo-alt-fill"></i> Find my nearest store
            </>
          )}
        </button>
        {position && !geoError && (
          <span className="locate-ok">
            <i className="bi bi-check-circle"></i> Stores are sorted by distance from you.
          </span>
        )}
      </div>
      {geoError && (
        <div className="alert alert-warning mt-3" role="alert">
          {geoError}
        </div>
      )}

      <div className="row g-4 mt-1">
        <div className="col-lg-5">
          <ul className="store-list">
            {list.map((store, i) => (
              <li key={store.id}>
                <button
                  className={`store-card ${store.id === selected.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(store.id)}
                  aria-pressed={store.id === selected.id}
                >
                  <span className="store-top">
                    <strong>{store.name}</strong>
                    {store.distance !== null && (
                      <span className="distance-badge">
                        {i === 0 ? 'Nearest · ' : ''}
                        {store.distance.toFixed(1)} km
                      </span>
                    )}
                  </span>
                  <span className="store-address">
                    <i className="bi bi-geo-alt"></i> {store.address}
                  </span>
                  <span className="store-services">
                    {store.services.map((s) => (
                      <em key={s}>{s}</em>
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-lg-7">
          <div className="map-frame">
            <iframe
              title={`Map of ${selected.name}`}
              src={mapUrl(selected)}
              loading="lazy"
            ></iframe>
          </div>

          <div className="store-detail">
            <h2>{selected.name}</h2>
            <p>
              <i className="bi bi-clock"></i> {selected.hours}
            </p>
            <p>
              <i className="bi bi-telephone"></i>{' '}
              <a href={`tel:${selected.phone.replace(/\s/g, '')}`}>{selected.phone}</a>
            </p>
            <a
              className="btn btn-outline-gold btn-sm"
              href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lon}`}
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-signpost-split"></i> Get directions
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export default StoreLocator