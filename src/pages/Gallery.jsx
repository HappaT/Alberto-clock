import { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle'
import WatchPlaceholder from '../components/WatchPlaceholder'
import Lightbox from '../components/Lightbox'
import './Gallery.css'

function Gallery() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}gallery.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load the gallery.')
        return res.json()
      })
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!data) return <p className="text-secondary">Loading...</p>

  const visible =
    filter === 'all'
      ? data.items
      : data.items.filter((item) => item.category === filter)

  const chooseFilter = (id) => {
    setFilter(id)
    setActiveIndex(null)
  }

  return (
    <>
      <PageTitle
        title="Gallery"
        subtitle="A closer look at our timepieces. Tap any picture to enlarge it."
      />

      <div className="gallery-filters" role="group" aria-label="Filter gallery">
        <button
          className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
          onClick={() => chooseFilter('all')}
        >
          All
        </button>
        {data.categories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-pill ${filter === cat.id ? 'active' : ''}`}
            onClick={() => chooseFilter(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visible.map((item, i) => (
          <button
            key={item.id}
            className="gallery-item"
            onClick={() => setActiveIndex(i)}
            aria-label={`Open ${item.title}`}
          >
            {item.image ? (
              <img src={item.image} alt={item.title} loading="lazy" />
            ) : (
              <WatchPlaceholder id={item.id} tone={item.tone} label={item.title} />
            )}
            <span className="gallery-overlay">
              <strong>{item.title}</strong>
              <small>{item.category}</small>
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={visible}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      )}
    </>
  )
}

export default Gallery