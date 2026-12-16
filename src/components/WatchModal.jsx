import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, prettyLabel } from '../utils/format'
import './Watches.css'

// The popup window that shows the full details of one watch.
function WatchModal({ watch, onClose }) {
  const closeRef = useRef(null)

  // Esc closes the popup
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // stop the page scrolling behind the popup, and focus the close button
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div className="watch-modal-backdrop" onClick={onClose}>
      <div
        className="watch-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="watch-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="watch-modal-close"
          aria-label="Close details"
          onClick={onClose}
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="row g-0">
          <div className="col-md-5 watch-modal-media">
            <img src={watch.image} alt={watch.name} />
          </div>

          <div className="col-md-7 watch-modal-body">
            <p className="watch-brand">{watch.brand}</p>
            <h2 id="watch-modal-title">{watch.name}</h2>
            <p className="watch-modal-price">
              {formatPrice(watch.price, watch.currency)}
            </p>

            <p>
              <span className={`badge-pill ${watch.condition === 'New' ? '' : 'pre'}`}>
                {watch.condition}
              </span>{' '}
              <span className={`badge-pill ${watch.inStock ? '' : 'out'}`}>
                {watch.inStock ? 'In stock' : 'Out of stock'}
              </span>
            </p>

            <p className="watch-modal-desc">{watch.description}</p>

            <table className="spec-table">
              <tbody>
                {Object.entries(watch.specs).map(([key, value]) => (
                  <tr key={key}>
                    <th scope="row">{prettyLabel(key)}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="modal-actions">
              <Link to="/contact" className="btn btn-gold" onClick={onClose}>
                <i className="bi bi-chat-dots"></i> Enquire about this watch
              </Link>
              <button type="button" className="btn btn-outline-gold" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WatchModal
