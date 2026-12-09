import { useState } from 'react'
import usePageTitle from '../hooks/usePageTitle.js'

const EMPTY_FORM = { fullName: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Your name should be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'That email address does not look valid.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Your message should be at least 10 characters.'
  }

  return errors
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p className="field-error" id={id}>
      {message}
    </p>
  )
}

const contactDetails = [
  { icon: '📍', title: 'Visit us', lines: ['12 Marina Crescent', 'Victoria Island, Lagos'] },
  { icon: '📞', title: 'Call us', lines: ['+234 801 234 5678'] },
  { icon: '✉️', title: 'Email us', lines: ['hello@savannakitchen.example'] },
  { icon: '🕒', title: 'Opening hours', lines: ['Mon – Sat: 11:00 – 22:00', 'Sun: 12:00 – 21:00'] },
]

export default function Contact() {
  usePageTitle('Contact')
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | 'error' | 'success'
  const [firstName, setFirstName] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status) setStatus(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    setFirstName(form.fullName.trim().split(/\s+/)[0])
    setStatus('success')
    setForm(EMPTY_FORM)
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Say hello</p>
          <h1>Contact us</h1>
          <p>
            Questions, reservations, catering or feedback - we would love to hear from you.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>We are easy to find</h2>
            <p>
              Drop by the restaurant, give us a call, or send a message using the form. Our team
              replies within one working day.
            </p>

            <ul className="info-list">
              {contactDetails.map((detail) => (
                <li className="info-card" key={detail.title}>
                  <span className="info-icon" aria-hidden="true">
                    {detail.icon}
                  </span>
                  <div>
                    <h3>{detail.title}</h3>
                    {detail.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send us a message</h2>

            {status === 'success' && (
              <div className="form-success" role="status">
                <strong>Thank you, {firstName}!</strong> Your message has been sent. We usually
                reply within one working day.
              </div>
            )}
            {status === 'error' && (
              <div className="form-error-banner" role="alert">
                Please fix the highlighted fields and try again.
              </div>
            )}

            <div className="field-row">
              <div className={`field${errors.fullName ? ' has-error' : ''}`}>
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Ada Obi"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
                <FieldError id="fullName-error" message={errors.fullName} />
              </div>

              <div className={`field${errors.email ? ' has-error' : ''}`}>
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                <FieldError id="email-error" message={errors.email} />
              </div>
            </div>

            <div className={`field${errors.subject ? ' has-error' : ''}`}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              <FieldError id="subject-error" message={errors.subject} />
            </div>

            <div className={`field${errors.message ? ' has-error' : ''}`}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help…"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              <FieldError id="message-error" message={errors.message} />
            </div>

            <button type="submit" className="btn btn-primary">
              Send message
            </button>
            <p className="form-hint">All fields are required. This demo does not send real email.</p>
          </form>
        </div>
      </section>
    </>
  )
}
