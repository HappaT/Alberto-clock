import { useState } from 'react'
import PageTitle from '../components/PageTitle'
import { company } from '../data/company'
import './Contact.css'

const initialValues = { name: '', email: '', phone: '', subject: '', message: '' }

const subjects = ['General enquiry', 'Product enquiry', 'Repair', 'Appraisal', 'Other']

// Returns an object with one message for every field that is not valid.
function validate(values) {
  const errors = {}
  const phone = values.phone.trim()
  const phoneDigits = phone.replace(/\D/g, '')

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, for example name@example.com.'
  }
  if (
    phone &&
    (!/^\+?[0-9\s-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15)
  ) {
    errors.phone = 'Use 7 to 15 digits. You may start with + and use spaces or dashes.'
  }
  if (!values.subject) {
    errors.subject = 'Please choose a subject.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Your message must be at least 10 characters long.'
  }
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {children}
      {error && (
        <div id={`${id}-error`} className="field-error" role="alert">
          {error}
        </div>
      )}
    </div>
  )
}

function Contact() {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sent, setSent] = useState(false)

  const errors = validate(values)
  const showError = (field) => (touched[field] || submitted) && errors[field]

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setSent(false)
  }

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) return

    // No server here: we only show a confirmation and clear the form.
    setSent(true)
    setValues(initialValues)
    setTouched({})
    setSubmitted(false)
  }

  // props shared by every input
  const bind = (field, base = 'form-control') => ({
    id: field,
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    className: `${base} ${showError(field) ? 'is-invalid' : ''}`,
    'aria-invalid': Boolean(showError(field)),
    'aria-describedby': showError(field) ? `${field}-error` : undefined,
  })

  return (
    <>
      <PageTitle title="Contact Us" subtitle="Get in touch with our team." />

      <div className="row g-4 mt-1">
        <div className="col-lg-7">
          <form
            className="contact-card"
            onSubmit={handleSubmit}
            noValidate
            data-bs-theme="dark"
          >
            <h2>Send us a message</h2>

            {sent && (
              <div className="alert alert-success" role="status">
                Thank you! Your message passed validation. This is a demo site
                with no server, so nothing was sent or stored.
              </div>
            )}

            <Field id="name" label="Full name *" error={showError('name')}>
              <input type="text" placeholder="e.g. Ada Okafor" {...bind('name')} />
            </Field>

            <Field id="email" label="Email *" error={showError('email')}>
              <input type="email" placeholder="you@example.com" {...bind('email')} />
            </Field>

            <Field id="phone" label="Phone (optional)" error={showError('phone')}>
              <input type="tel" placeholder="+234 800 000 0000" {...bind('phone')} />
            </Field>

            <Field id="subject" label="Subject *" error={showError('subject')}>
              <select {...bind('subject', 'form-select')}>
                <option value="">-- Choose a subject --</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="message" label="Message *" error={showError('message')}>
              <textarea rows="5" placeholder="How can we help?" {...bind('message')} />
              <div className="char-count">{values.message.trim().length} characters</div>
            </Field>

            <button type="submit" className="btn btn-gold">
              <i className="bi bi-send"></i> Send message
            </button>
          </form>
        </div>

        <div className="col-lg-5">
          <aside className="contact-card">
            <h2>Our details</h2>
            <ul className="contact-list">
              <li>
                <i className="bi bi-geo-alt"></i>
                <span>{company.address.join(', ')}</span>
              </li>
              <li>
                <i className="bi bi-telephone"></i>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
              </li>
              <li>
                <i className="bi bi-envelope"></i>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>

            <h3>Opening hours</h3>
            <table className="hours-table">
              <tbody>
                {company.hours.map(([day, time]) => (
                  <tr key={day}>
                    <td>{day}</td>
                    <td>{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </aside>
        </div>
      </div>
    </>
  )
}

export default Contact