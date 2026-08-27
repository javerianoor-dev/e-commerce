import { useState } from 'react'
import { useToast } from '../context/ToastContext.jsx'
import { submitContactForm } from '../services/googleSheets.js'
import './About.css'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const { showToast } = useToast()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return // guard against double-submit while a request is in flight
    if (!validate()) return

    setSubmitting(true)
    const result = await submitContactForm({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      date: new Date().toISOString(),
    })
    setSubmitting(false)

    if (result.ok) {
      showToast("Message sent — we'll get back to you soon")
      setForm(EMPTY_FORM)
      setErrors({})
    } else {
      showToast("Couldn't send your message — please try again", 'error')
    }
  }

  return (
    <div className="static-page container">
      <h1>Contact Us</h1>
      <p>Questions about an order, a product, or anything else — reach out below.</p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-field">
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className={errors.name ? 'has-error' : ''}
            aria-label="Your name"
          />
          {errors.name && <span className="contact-error">{errors.name}</span>}
        </div>

        <div className="contact-field">
          <input
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={errors.email ? 'has-error' : ''}
            aria-label="Your email"
          />
          {errors.email && <span className="contact-error">{errors.email}</span>}
        </div>

        <div className="contact-field">
          <input
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            className={errors.subject ? 'has-error' : ''}
            aria-label="Subject"
          />
          {errors.subject && <span className="contact-error">{errors.subject}</span>}
        </div>

        <div className="contact-field">
          <textarea
            placeholder="Your message"
            rows={5}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            className={errors.message ? 'has-error' : ''}
            aria-label="Your message"
          />
          {errors.message && <span className="contact-error">{errors.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}

export default Contact
