import { brandLogo } from '../data/brandLogos'
import { formatPrice } from '../utils/format'
import './Watches.css'

function WatchCard({ watch, onSelect }) {
  const logo = brandLogo(watch.brand)

  return (
    <article className={`watch-card ${watch.inStock ? '' : 'sold-out'}`}>
      <button
        type="button"
        className="watch-media"
        onClick={() => onSelect(watch)}
        aria-label={`View details of ${watch.name}`}
      >
        <img src={watch.image} alt={watch.name} loading="lazy" />
        {logo && (
          <img
            className="brand-pop"
            data-b={watch.brand.replace(/\W/g, '')}
            src={logo}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        )}
        <span className="badges">
          <span className={`badge-pill ${watch.condition === 'New' ? '' : 'pre'}`}>
            {watch.condition}
          </span>
          {!watch.inStock && <span className="badge-pill out">Out of stock</span>}
        </span>
      </button>

      <div className="watch-info">
        <p className="watch-brand">{watch.brand}</p>
        <h3>{watch.name}</h3>
        <div className="watch-bottom">
          <strong className="watch-price">{formatPrice(watch.price, watch.currency)}</strong>
          <button
            type="button"
            className="btn btn-outline-gold btn-sm"
            onClick={() => onSelect(watch)}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  )
}

export default WatchCard
