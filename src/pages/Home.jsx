import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroVideo from '../components/HeroVideo'
import WatchCard from '../components/WatchCard'
import WatchModal from '../components/WatchModal'
import { brands, services, testimonials } from '../data/home'
import useScrollReveal from '../hooks/useScrollReveal'
import useWatches from '../hooks/useWatches'
import './Home.css'

// the sections that fade and pop in while scrolling
const REVEAL =
  '.hero, .home-block, .featured-band, .brand-band, .testimonial-section, .news-insight'

function Home() {
  const { data } = useWatches()
  const [selected, setSelected] = useState(null)
  const pageRef = useRef(null)

  useScrollReveal(pageRef, REVEAL, [data])

  const featured = data ? data.watches.filter((w) => w.featured) : []

  return (
    <div className="home" ref={pageRef}>
      <section className="hero">
        <HeroVideo />
        <p className="hero-kicker">Repair · Appraisal · Retail</p>
        <h1>Timeless watches. Expert care.</h1>
        <p className="hero-text">
          Alberto Watch Company is a full-service watch repair, appraisal and retail store, offering
          a fine selection of timepieces with first-class service.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn btn-gold btn-lg">
            Explore Products
          </Link>
          <Link to="/store-locator" className="btn btn-outline-gold btn-lg">
            Find a store
          </Link>
        </div>
      </section>

      {data && (
        <>
          <section className="home-block">
            <h2 className="home-heading">Shop by line-up</h2>
            <div className="row g-3">
              {data.lineups.map((l) => (
                <div className="col-6 col-md-4 col-xl" key={l.id}>
                  <Link to={`/products?lineup=${l.id}`} className="lineup-tile">
                    <i className={`bi ${l.icon}`}></i>
                    <strong>{l.name}</strong>
                    <span>{data.watches.filter((w) => w.lineup === l.id).length} watches</span>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section className="featured-band">
            <div className="container">
              <h2 className="home-heading">Featured watches</h2>
              <div className="row g-4">
                {featured.map((watch) => (
                  <div className="col-sm-6 col-lg-4 col-xl-2" key={watch.id}>
                    <WatchCard watch={watch} onSelect={setSelected} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="home-block">
        <h2 className="home-heading">How we can help</h2>
        <div className="row g-3">
          {services.map((s) => (
            <div className="col-md-4" key={s.title}>
              <div className="home-service">
                <i className={`bi ${s.icon}`}></i>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="brand-band" aria-labelledby="brand-heading">
        <div className="container">
          <p className="brand-kicker">The finest makers</p>
          <h2 id="brand-heading" className="brand-heading">
            Brand Collection
          </h2>
          <div className="brand-rule" aria-hidden="true"></div>
          <div className="row g-3 justify-content-center">
            {brands.map((b) => (
              <div className="col-6 col-md-4 col-lg-2" key={b.name}>
                <Link
                  to={{ pathname: '/gallery', search: `?brand=${encodeURIComponent(b.name)}` }}
                  aria-label={`See ${b.name} in the gallery`}
                  className={`brand-tile brand-${b.style}`}
                >
                  <span className="brand-name">{b.name}</span>
                  {b.tag && <span className="brand-tag">{b.tag}</span>}
                  <span className="brand-go" aria-hidden="true">
                    View in gallery
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-section" aria-labelledby="testimonial-heading">
        <p className="brand-kicker">Kind words</p>
        <h2 id="testimonial-heading" className="brand-heading">
          Testimonial
        </h2>
        <div className="brand-rule" aria-hidden="true"></div>
        <div className="row g-4">
          {testimonials.map((t) => (
            <div className="col-md-4" key={t.name}>
              <figure className="testimonial-card">
                <i className="bi bi-quote testimonial-mark" aria-hidden="true"></i>
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <i className="bi bi-star-fill" key={n} aria-hidden="true"></i>
                  ))}
                </div>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.place}</span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </section>

      <section className="news-insight" aria-labelledby="news-insight-heading">
        <div className="news-insight-copy">
          <h2 id="news-insight-heading" className="news-insight-title">
            News <span>Insight</span>
          </h2>
          <p className="news-insight-sub">Stay Updated With The World Of Watches.</p>
          <Link to="/contact" className="news-insight-btn">
            Contact Us <span aria-hidden="true">+</span>
          </Link>
        </div>
      </section>

      {selected && <WatchModal watch={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

export default Home
