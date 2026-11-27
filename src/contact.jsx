import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { CircleAlert, CircleCheck, Mail, MapPin, Send } from 'lucide-react'
import { profile } from './content'
import { emailLink, Reveal, SectionHeading, SocialLinks } from './components'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
const emailConfigured = serviceId && serviceId !== 'YOUR_SERVICE_ID' &&
  templateId && templateId !== 'YOUR_TEMPLATE_ID' && publicKey && publicKey !== 'YOUR_PUBLIC_KEY'

const fieldRules = {
  name: { max: 100, autocomplete: 'name' },
  email: { max: 254, autocomplete: 'email', type: 'email' },
  subject: { max: 150 },
  message: { max: 5000 },
}

function getInvalidFields(formData) {
  return Object.keys(fieldRules).filter((key) => {
    const value = formData[key]
    return !value || value.length > fieldRules[key].max ||
      (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
  })
}

function ContactForm({ copy: t }) {
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState([])
  const pending = useRef(false)
  const fields = Object.keys(fieldRules)
  const feedback = {
    sent: t.success, invalid_fields: t.invalid, rate_limited: t.rateLimit,
    delivery_unavailable: t.unavailable, error: t.error,
  }

  function showErrors(form, invalid) {
    setErrors(invalid)
    setStatus('invalid_fields')
    form.elements.namedItem(invalid[0])?.focus()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending.current) return

    const form = event.currentTarget
    const data = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]))
    const invalid = getInvalidFields(data)
    if (invalid.length) {
      showErrors(form, invalid)
      return
    }

    setErrors([])
    if (data.website) {
      setStatus('error')
      return
    }
    if (!emailConfigured) {
      setStatus('delivery_unavailable')
      return
    }

    pending.current = true
    setStatus('sending')
    try {
      const response = await emailjs.send(serviceId, templateId, {
        name: data.name,
        email: data.email,
        title: data.subject,
        message: data.message,
        time: new Date().toISOString(),
      }, { publicKey })
      if (response.status !== 200) throw response

      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('EmailJS contact submission failed', {
        status: error?.status,
        message: error?.text ?? error?.message ?? String(error),
      })
      setStatus(error?.status === 429 ? 'rate_limited' : 'error')
    } finally {
      pending.current = false
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-busy={status === 'sending'}>
      <div className="form-grid">
        {fields.map((field) => {
          const rules = fieldRules[field]
          const invalid = errors.includes(field)
          const attributes = {
            id: 'contact-' + field, name: field, required: true, maxLength: rules.max,
            placeholder: t.placeholders[field],
            'aria-invalid': invalid || undefined,
            'aria-describedby': invalid ? 'error-' + field : undefined,
          }
          return (
            <div className={'form-field form-' + field} key={field}>
              <label htmlFor={attributes.id}>{t[field]}</label>
              {field === 'message' ? (
                <textarea rows="5" {...attributes} />
              ) : (
                <input type={rules.type ?? 'text'} autoComplete={rules.autocomplete} {...attributes} />
              )}
              {invalid && <p id={'error-' + field} className="field-error">{t.errors[field]}</p>}
            </div>
          )
        })}
      </div>
      <div className="form-trap" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Website" />
      </div>
      <button type="submit" className="button button-primary" disabled={status === 'sending'}>
        <Send size={17} />{status === 'sending' ? t.sending : t.send}
      </button>
      <div aria-live="polite" aria-atomic="true">
        {feedback[status] && (
          <p className={'form-feedback' + (status === 'sent' ? ' form-success' : ' field-error')}>
            {status === 'sent' ? <CircleCheck size={17} /> : <CircleAlert size={17} />}{feedback[status]}
          </p>
        )}
      </div>
    </form>
  )
}

export function Contact({ copy }) {
  const t = copy.contact
  return (
    <section className="section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <SectionHeading id="contact-title" eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <Reveal className="contact-details">
            <dl>
              <div>
                <span className="panel-icon"><Mail size={19} /></span>
                <dt>{t.email}</dt><dd><a href={emailLink} dir="ltr">{profile.email}</a></dd>
              </div>
              <div>
                <span className="panel-icon"><MapPin size={19} /></span>
                <dt>{t.location}</dt><dd>{copy.about.locationValue}</dd>
              </div>
            </dl>
            <SocialLinks emailLabel={t.email} />
          </Reveal>
        </div>
        <Reveal className="contact-panel"><ContactForm copy={t.form} /></Reveal>
      </div>
    </section>
  )
}
