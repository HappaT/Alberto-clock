import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import WatchCard from '../components/WatchCard'
import WatchModal from '../components/WatchModal'
import useWatches from '../hooks/useWatches'
import './Products.css'

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

function Products() {
  const { data, error } = useWatches()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [selected, setSelected] = useState(null)

  // the chosen line-up lives in the web address, e.g. #/products?lineup=luxury
  const lineup = params.get('lineup') || 'all'

  const visible = useMemo(() => {
    if (!data) return []
    const text = query.trim().toLowerCase()
    return data.watches
      .filter((w) => lineup === 'all' || w.lineup === lineup)
      .filter(
        (w) =>
          !text ||
          w.name.toLowerCase().includes(text) ||
          w.brand.toLowerCase().includes(text)
      )
      .sort(sorters[sort])
  }, [data, lineup, query, sort])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!data) return <p className="text-secondary">Loading...</p>

  const chooseLineup = (id) => (id === 'all' ? setParams({}) : setParams({ lineup: id }))
  const countFor = (id) =>
    id === 'all' ? data.watches.length : data.watches.filter((w) => w.lineup === id).length
  const current = data.lineups.find((l) => l.id === lineup)

  return (
    <>
      <PageTitle
        title="Products"
        subtitle="Choose a line-up to see every watch in it. Select a watch for full details."
      />

      <div className="lineup-pills" role="group" aria-label="Choose a line-up">
        {[{ id: 'all', name: 'All' }, ...data.lineups].map((l) => (
          <button
            key={l.id}
            className={`lineup-pill ${lineup === l.id ? 'active' : ''}`}
            onClick={() => chooseLineup(l.id)}
          >
            {l.name} <span>{countFor(l.id)}</span>
          </button>
        ))}
      </div>
      {current && <p className="lineup-desc">{current.description}</p>}

      <div className="products-tools" data-bs-theme="dark">
        <div className="products-search">
          <i className="bi bi-search"></i>
          <label htmlFor="watchSearch" className="visually-hidden">
            Search watches
          </label>
          <input
            id="watchSearch"
            type="search"
            placeholder="Search by name or brand"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <label htmlFor="watchSort" className="visually-hidden">
          Sort watches
        </label>
        <select
          id="watchSort"
          className="form-select products-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="featured">Featured first</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      <p className="products-count" role="status">
        Showing {visible.length} of {data.watches.length} watches
      </p>

      {visible.length === 0 ? (
        <p className="products-empty">
          No watches match your search. Try a different word or line-up.
        </p>
      ) : (
        <div className="row g-4">
          {visible.map((watch) => (
            <div className="col-sm-6 col-lg-4 col-xl-3" key={watch.id}>
              <WatchCard watch={watch} onSelect={setSelected} />
            </div>
          ))}
        </div>
      )}

      {selected && <WatchModal watch={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

export default Products
