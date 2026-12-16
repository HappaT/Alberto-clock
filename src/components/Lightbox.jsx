import { useEffect, useRef } from 'react'
import WatchPlaceholder from './WatchPlaceholder'

function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const item = items[index]

  const prev = () => onChange((index - 1 + items.length) % items.length)
  const next = () => onChange((index + 1) % items.length)

  // keyboard controls: Esc closes, arrow keys move
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // stop the page scrolling behind the popup
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button ref={closeRef} className="lb-btn lb-close" aria-label="Close" onClick={onClose}>
        <i className="bi bi-x-lg"></i>
      </button>
      <button
        className="lb-btn lb-prev"
        aria-label="Previous image"
        onClick={(e) => { e.stopPropagation(); prev() }}
      >
        <i className="bi bi-chevron-left"></i>
      </button>

      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        <div className="lb-media">
          {item.image ? (
            <img src={item.image} alt={item.title} />
          ) : (
            <WatchPlaceholder id={item.id} tone={item.tone} label={item.title} />
          )}
        </div>
        <figcaption>
          <h3>{item.title}</h3>
          <p>{item.caption}</p>
          <span className="lb-count">{index + 1} / {items.length}</span>
        </figcaption>
      </figure>

      <button
        className="lb-btn lb-next"
        aria-label="Next image"
        onClick={(e) => { e.stopPropagation(); next() }}
      >
        <i className="bi bi-chevron-right"></i>
      </button>
    </div>
  )
}

export default Lightbox