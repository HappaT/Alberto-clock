import { useMemo, useState } from 'react'
import PageTitle from '../components/PageTitle'
import WatchModal from '../components/WatchModal'
import useWatches from '../hooks/useWatches'
import { formatPrice } from '../utils/format'
import './PriceList.css'

const columns = [
  { key: 'name', label: 'Watch' },
  { key: 'brand', label: 'Brand' },
  { key: 'lineup', label: 'Line-up' },
  { key: 'condition', label: 'Condition' },
  { key: 'price', label: 'Price' },
]

function PriceList() {
  const { data, error } = useWatches()
  const [lineup, setLineup] = useState('all')
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState('lineup')
  const [dir, setDir] = useState('asc')
  const [selected, setSelected] = useState(null)

  const rows = useMemo(() => {
    if (!data) return []
    const names = Object.fromEntries(data.lineups.map((l) => [l.id, l.name]))
    const text = query.trim().toLowerCase()

    const list = data.watches
      .map((w) => ({ ...w, lineupName: names[w.lineup] }))
      .filter((w) => lineup === 'all' || w.lineup === lineup)
      .filter(
        (w) =>
          !text ||
          w.name.toLowerCase().includes(text) ||
          w.brand.toLowerCase().includes(text)
      )

    const field = sortKey === 'lineup' ? 'lineupName' : sortKey
    list.sort((a, b) => {
      const result =
        typeof a[field] === 'number'
          ? a[field] - b[field]
          : String(a[field]).localeCompare(String(b[field]))
      return dir === 'asc' ? result : -result
    })
    return list
  }, [data, lineup, query, sortKey, dir])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!data) return <p className="text-secondary">Loading...</p>

  const sortBy = (key) => {
    if (key === sortKey) setDir(dir === 'asc' ? 'desc' : 'asc')
    else {
      setSortKey(key)
      setDir('asc')
    }
  }

  return (
    <>
      <PageTitle
        title="Price List"
        subtitle="Prices for every watch in our collection. Click a heading to sort."
      />

      <div className="price-tools" data-bs-theme="dark">
        <label htmlFor="priceSearch" className="visually-hidden">
          Search the price list
        </label>
        <input
          id="priceSearch"
          type="search"
          className="form-control price-search"
          placeholder="Search by name or brand"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <label htmlFor="priceLineup" className="visually-hidden">
          Filter by line-up
        </label>
        <select
          id="priceLineup"
          className="form-select price-select"
          value={lineup}
          onChange={(e) => setLineup(e.target.value)}
        >
          <option value="all">All line-ups</option>
          {data.lineups.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>

      <p className="products-count" role="status">
        {rows.length} {rows.length === 1 ? 'watch' : 'watches'} listed
      </p>

      <div className="table-responsive">
        <table className="table table-dark align-middle price-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={
                    sortKey === col.key ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'
                  }
                  className={col.key === 'price' ? 'text-end' : ''}
                >
                  <button type="button" className="sort-btn" onClick={() => sortBy(col.key)}>
                    {col.label}
                    {sortKey === col.key && (
                      <i className={`bi ${dir === 'asc' ? 'bi-caret-up-fill' : 'bi-caret-down-fill'}`}></i>
                    )}
                  </button>
                </th>
              ))}
              <th scope="col">Availability</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((w) => (
              <tr key={w.id}>
                <td>
                  <button type="button" className="price-watch" onClick={() => setSelected(w)}>
                    <img src={w.image} alt="" width="44" height="44" loading="lazy" />
                    <span>{w.name}</span>
                  </button>
                </td>
                <td>{w.brand}</td>
                <td>{w.lineupName}</td>
                <td>{w.condition}</td>
                <td className="text-end price-cell">{formatPrice(w.price, w.currency)}</td>
                <td>
                  <span className={`stock ${w.inStock ? 'in' : 'out'}`}>
                    {w.inStock ? 'In stock' : 'Out of stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && (
        <p className="products-empty">No watches match your search.</p>
      )}

      <p className="price-note">
        Prices are in {data.watches[0].currency} and are shown for information.
        Please contact the store to confirm the current price.
      </p>

      {selected && <WatchModal watch={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

export default PriceList
