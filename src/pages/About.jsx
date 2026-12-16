import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { company } from '../data/company'
import './About.css'

const services = [
  {
    icon: 'bi-bag-check',
    title: 'Retail',
    text: 'A wide selection of new watches from trusted names, chosen with care.',
  },
  {
    icon: 'bi-tools',
    title: 'Repair',
    text: 'Skilled repairs and servicing to keep your watch running beautifully.',
  },
  {
    icon: 'bi-search-heart',
    title: 'Appraisal',
    text: 'Honest, expert valuations for watches you own, buy or want to sell.',
  },
]

const brands = ['Michael Kors', 'Rolex', 'Citizen Eco-Drive', 'Bulova']

const promises = [
  { icon: 'bi-chat-heart', title: 'Honest advice', text: 'We help you choose the right watch, not the most expensive one.' },
  { icon: 'bi-gem', title: 'Careful workmanship', text: 'Every watch is handled with the care it deserves.' },
  { icon: 'bi-stars', title: 'First-class service', text: 'Friendly, personal help before and after your purchase.' },
]

function About() {
  return (
    <>
      <PageTitle title="About Us" subtitle="Who we are and what we do." />

      <section className="about-intro">
        <p>
          {company.name} is a full-service watch repair, appraisal and retail
          store. We offer a fine selection of timepieces and look after them
          long after the sale, so every watch keeps its value and its charm.
        </p>
      </section>

      <h2 className="about-heading">What we do</h2>
      <div className="row g-4">
        {services.map((s) => (
          <div className="col-md-4" key={s.title}>
            <article className="about-card h-100">
              <i className={`bi ${s.icon}`}></i>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          </div>
        ))}
      </div>

      <h2 className="about-heading">Brands we carry</h2>
      <ul className="brand-list">
        {brands.map((b) => (
          <li key={b}>{b}</li>
        ))}
        <li>and more</li>
      </ul>

      <h2 className="about-heading">Our promise</h2>
      <div className="row g-4">
        {promises.map((p) => (
          <div className="col-md-4" key={p.title}>
            <article className="about-card h-100">
              <i className={`bi ${p.icon}`}></i>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          </div>
        ))}
      </div>

      <section className="about-contact">
        <div>
          <h2>Visit or get in touch</h2>
          <p>
            {company.address.join(', ')} <br />
            {company.phone} · {company.email}
          </p>
        </div>
        <Link to="/contact" className="btn btn-gold">
          Contact Us
        </Link>
      </section>
    </>
  )
}

export default About