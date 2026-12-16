import { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle'
import './Technology.css'

function Technology() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)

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

  const toggle = (id) => setOpenId(openId === id ? null : id)

  return (
    <>
      <PageTitle
        title="Technology"
        subtitle="Discover what makes a watch tick, from classic springs to smart sensors."
      />

      <div className="row g-4">
        {data.technologies.map((tech) => (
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
  )
}

export default Technology