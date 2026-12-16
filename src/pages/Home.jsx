import { useState } from 'react'
import { Link } from 'react-router-dom'
import WatchCard from '../components/WatchCard'
import WatchModal from '../components/WatchModal'
import useWatches from '../hooks/useWatches'
import './Home.css'

const services = [
  { icon: 'bi-bag-check', title: 'Retail', text: 'New watches from trusted names.' },
  { icon: 'bi-tools', title: 'Repair', text: 'Careful servicing and repairs.' },
  { icon: 'bi-search-heart', title: 'Appraisal', text: 'Honest, expert valuations.' },
]

function Home() {
  const { data } = useWatches()
  const [selected, setSelected] = useState(null)

  const featured = data ? data.watches.filter((w) => w.featured) : []

  return (
    <>
      <section className="hero">
        <p className="hero-kicker">Repair · Appraisal · Retail</p>
        <h1>Timeless watches. Expert care.</h1>
        <p className="hero-text">
          Alberto Watch Company is a full-service watch repair, appraisal and
          retail store, offering a fine selection of timepieces with first-class
          service.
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

          <h2 className="home-heading">Featured watches</h2>
          <div className="row g-4">
            {featured.map((watch) => (
              <div className="col-sm-6 col-lg-4 col-xl-2" key={watch.id}>
                <WatchCard watch={watch} onSelect={setSelected} />
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="home-heading">How we can help</h2>
      <div className="row g-3">
        {services.map((s) => (
          <div className="col-md-4" key={s.title}>
            <div className="home-service">
              <i className={`bi ${s.icon}`}></i>
              <div>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && <WatchModal watch={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

export default Home
