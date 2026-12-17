import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import './Technology.css'

// the filter buttons above the cards
const topics = [
  { id: 'all', name: 'All' },
  { id: 'movement', name: 'Movement' },
  { id: 'smart', name: 'Smart features' },
  { id: 'materials', name: 'Materials' },
  { id: 'durable', name: 'Built to last' },
]

// which topic(s) each technology card belongs to (the first one decides the order)
const topicsOf = {
  mechanical: ['movement'],
  quartz: ['movement'],
  solar: ['movement'],
  chronograph: ['movement'],
  smart: ['smart'],
  crystal: ['materials', 'durable'],
  water: ['durable'],
  automatic: ['movement'],
  'power-reserve': ['movement'],
  jewels: ['movement'],
  tourbillon: ['movement'],
  health: ['smart'],
  gps: ['smart'],
  payments: ['smart'],
  steel: ['materials'],
  titanium: ['materials'],
  ceramic: ['materials', 'durable'],
  straps: ['materials'],
  antimagnetic: ['durable'],
  shock: ['durable'],
  care: ['durable'],
}

const topicOrder = topics.slice(1).map((t) => t.id)

function Technology() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const location = useLocation()

  // the Technology menu links here with ?topic=movement and so on
  const wanted = new URLSearchParams(location.search).get('topic')
  const topicInUrl = topics.some((t) => t.id === wanted) ? wanted : 'all'
  const [view, setView] = useState({ key: location.key, topic: topicInUrl, openId: null })

  // what the visitor picked wins until the address changes (a new location key)
  const { topic, openId } = view.key === location.key ? view : { topic: topicInUrl, openId: null }

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}technology.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load the technology data.')
        return res.json()
      })
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!data) return <p className="text-secondary">Loading...</p>

  const toggle = (id) => setView({ key: location.key, topic, openId: openId === id ? null : id })

  const chooseTopic = (id) => setView({ key: location.key, topic: id, openId: null })

  // cards in the chosen topic, grouped by topic, keeping the original order inside each group
  const rank = (tech) => topicOrder.indexOf((topicsOf[tech.id] || [''])[0])
  const visible = data.technologies
    .map((tech, index) => ({ tech, index }))
    .filter(({ tech }) => topic === 'all' || (topicsOf[tech.id] || []).includes(topic))
    .sort((a, b) => rank(a.tech) - rank(b.tech) || a.index - b.index)
    .map(({ tech }) => tech)

  // the movement table only makes sense for movement-related topics
  const showTable = topic === 'all' || topic === 'movement' || topic === 'smart'

  return (
    <>
      <PageTitle
        title="Technology"
        subtitle="Discover what makes a watch tick, from classic springs to smart sensors."
      />

      <div className="gallery-filters" role="group" aria-label="Filter technology topics">
        {topics.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`filter-pill ${topic === t.id ? 'active' : ''}`}
            aria-pressed={topic === t.id}
            onClick={() => chooseTopic(t.id)}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {visible.map((tech) => (
          <div className="col-md-6 col-xl-4" key={tech.id}>
            <article className="tech-card h-100">
              <i className={`bi ${tech.icon} tech-icon`}></i>
              <h2>{tech.title}</h2>
              <p>{tech.summary}</p>
              <button
                type="button"
                className="btn btn-outline-gold btn-sm"
                aria-expanded={openId === tech.id}
                onClick={() => toggle(tech.id)}
              >
                {openId === tech.id ? 'Show less' : 'Learn more'}
              </button>
              {openId === tech.id && (
                <ul className="tech-points">
                  {tech.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          </div>
        ))}
      </div>

      {showTable && (
        <>
          <h2 className="section-heading">Movement comparison</h2>
          <div className="table-responsive">
            <table className="table table-dark table-striped align-middle tech-table">
              <thead>
                <tr>
                  {data.comparison.columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.comparison.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  )
}

export default Technology
