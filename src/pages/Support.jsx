import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import './Support.css'

function Support() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}support.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load the support information.')
        return res.json()
      })
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!data) return <p className="text-secondary">Loading...</p>

  const text = query.trim().toLowerCase()
  const faqs = data.faqs.filter((faq) => {
    const inCategory = category === 'All' || faq.category === category
    const matches =
      !text ||
      faq.question.toLowerCase().includes(text) ||
      faq.answer.toLowerCase().includes(text)
    return inCategory && matches
  })

  return (
    <>
      <PageTitle
        title="Support"
        subtitle="Repairs, appraisals and answers to common questions."
      />

      {/* ---------- repairs ---------- */}
      <h2 className="support-heading">How repairs work</h2>
      <div className="row g-4">
        {data.repairSteps.map((step, i) => (
          <div className="col-sm-6 col-xl-3" key={step.title}>
            <article className="step-card h-100">
              <span className="step-number">{i + 1}</span>
              <i className={`bi ${step.icon}`}></i>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          </div>
        ))}
      </div>

      {/* ---------- appraisals ---------- */}
      <h2 className="support-heading">Appraisals</h2>
      <div className="row g-4">
        <div className="col-md-6">
          <section className="info-card h-100">
            <h3>
              <i className="bi bi-search-heart"></i> What we appraise
            </h3>
            <ul>
              {data.appraisal.appraise.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
        <div className="col-md-6">
          <section className="info-card h-100">
            <h3>
              <i className="bi bi-card-checklist"></i> What to bring
            </h3>
            <ul>
              {data.appraisal.bring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* ---------- FAQs ---------- */}
      <h2 className="support-heading">Frequently asked questions</h2>

      <div className="faq-tools">
        <label htmlFor="faqSearch" className="visually-hidden">
          Search the questions
        </label>
        <div className="faq-search">
          <i className="bi bi-search"></i>
          <input
            id="faqSearch"
            type="search"
            placeholder="Search questions, e.g. battery"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setOpenId(null)
            }}
          />
        </div>

        <div className="faq-pills" role="group" aria-label="Filter questions">
          {['All', ...data.categories].map((cat) => (
            <button
              key={cat}
              className={`support-pill ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat)
                setOpenId(null)
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="faq-list">
        {faqs.length === 0 && (
          <p className="faq-empty">
            No questions match your search. Try another word, or contact us and
            we will help.
          </p>
        )}

        {faqs.map((faq) => {
          const open = openId === faq.id
          return (
            <div className={`faq-item ${open ? 'open' : ''}`} key={faq.id}>
              <h3>
                <button
                  className="faq-question"
                  id={`faq-button-${faq.id}`}
                  aria-expanded={open}
                  aria-controls={`faq-answer-${faq.id}`}
                  onClick={() => setOpenId(open ? null : faq.id)}
                >
                  <span>{faq.question}</span>
                  <i className="bi bi-chevron-down"></i>
                </button>
              </h3>
              <div
                className="faq-answer"
                id={`faq-answer-${faq.id}`}
                role="region"
                aria-labelledby={`faq-button-${faq.id}`}
              >
                <div>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ---------- help ---------- */}
      <section className="support-cta">
        <div>
          <h2>Still need help?</h2>
          <p>Our team is happy to answer any question about repairs or appraisals.</p>
        </div>
        <div className="support-cta-buttons">
          <Link to="/contact" className="btn btn-gold">
            Contact Us
          </Link>
          <Link to="/store-locator" className="btn btn-outline-gold">
            Find a store
          </Link>
        </div>
      </section>
    </>
  )
}

export default Support