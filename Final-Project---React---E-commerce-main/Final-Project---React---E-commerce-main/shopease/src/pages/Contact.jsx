import { useState, useId, useRef, useEffect } from 'react'

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please tell us your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'An email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'That doesn\'t look like a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Give your message a short subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Message can\'t be empty.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Say a little more — at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const formId = useId()
  const nameInputRef = useRef(null)

  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      setErrors(validate({ ...formData, [name]: value }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(formData))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(formData)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
      setFormData(initialForm)
      setTouched({})
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  const fieldClass = (name) =>
    `w-full rounded-md border bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brass ${
      touched[name] && errors[name] ? 'border-rust' : 'border-ink/15'
    }`

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brass">
          Get in touch
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">
          Questions, returns, or a good idea?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">
          Send a note and someone from the small team behind the counter will read it —
          usually within a day or two.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          className="mt-8 rounded-lg border border-sage/40 bg-sage/10 px-5 py-4 text-center text-sm font-medium text-sageDark"
        >
          ✓ Thanks — your message has been sent. We'll be in touch soon.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <label htmlFor={`${formId}-name`} className="mb-1.5 block text-sm font-medium text-ink">
            Full name
          </label>
          <input
            ref={nameInputRef}
            id={`${formId}-name`}
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('name')}
            placeholder="Ada Lovelace"
          />
          {touched.name && errors.name && (
            <p className="mt-1.5 text-xs text-rust">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="mb-1.5 block text-sm font-medium text-ink">
            Email address
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('email')}
            placeholder="ada@example.com"
          />
          {touched.email && errors.email && (
            <p className="mt-1.5 text-xs text-rust">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-subject`} className="mb-1.5 block text-sm font-medium text-ink">
            Subject
          </label>
          <input
            id={`${formId}-subject`}
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('subject')}
            placeholder="Question about an order"
          />
          {touched.subject && errors.subject && (
            <p className="mt-1.5 text-xs text-rust">{errors.subject}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className="mb-1.5 block text-sm font-medium text-ink">
            Message
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('message')}
            placeholder="Tell us a bit more…"
          />
          {touched.message && errors.message && (
            <p className="mt-1.5 text-xs text-rust">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-ink py-3 text-sm font-semibold text-cream transition hover:bg-sageDark"
        >
          Send message
        </button>
      </form>
    </div>
  )
}
