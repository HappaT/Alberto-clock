import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import useGeolocation from '../hooks/useGeolocation'
import './StoreLocator.css'

// Haversine formula: distance in km between two latitude/longitude points.
const PAGE_SIZE = 5 // stores shown per page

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
  const [page, setPage] = useState(1)
  const { position, error: geoError, loading, locate } = useGeolocation()
  const { search } = useLocation()

  // the Store Locator menu links here with ?city=Lagos and so on
  const city = new URLSearchParams(search).get('city') || ''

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
    return position ? withDistance.sort((a, b) => a.distance - b.distance) : withDistance
  }, [stores, position])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!stores) return <p className="text-secondary">Loading...</p>

  // optional city filter, then split into pages of five
  const filterByCity = city && city.toLowerCase() !== 'all'
  const filtered = filterByCity
    ? list.filter((s) => String(s.city).toLowerCase() === city.toLowerCase())
    : list
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = filterByCity ? 1 : Math.min(page, totalPages)
  const pageStores = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const selected = pageStores.find((s) => s.id === selectedId) || pageStores[0] || list[0]

  return (
    <>
      <PageTitle title="Store Locator" subtitle="Find an Alberto Watch Company store near you." />

      <div className="locate-bar">
        <button className="btn btn-gold" onClick={locate} disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm" aria-hidden="true"></span> Finding
              you...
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
            {pageStores.map((store) => (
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
                        {store.id === list[0].id ? 'Nearest · ' : ''}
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

          {!filterByCity && (
            <div className="store-pager">
              <button
                type="button"
                className="pager-btn"
                disabled={currentPage <= 1}
                aria-label="Previous stores"
                onClick={() => setPage(currentPage - 1)}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <span className="pager-count" aria-live="polite">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                className="pager-btn"
                disabled={currentPage >= totalPages}
                aria-label="Next stores"
                onClick={() => setPage(currentPage + 1)}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          )}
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
