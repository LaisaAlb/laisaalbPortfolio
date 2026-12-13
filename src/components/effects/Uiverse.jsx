import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, CheckCircle2, AlertCircle, Sparkles, Copy, Check } from 'lucide-react'
import { Arrow } from '../Editorial'

/**
 * Uiverse-inspired animated gradient-border button.
 */
export function UiverseButton({
  to,
  href,
  children,
  variant = 'primary',
  className = '',
  icon = true,
  ...props
}) {
  const content = (
    <>
      <span className="uv-btn-glow" aria-hidden="true" />
      <span className="uv-btn-inner">
        <span>{children}</span>
        {icon && <Arrow />}
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`uv-btn uv-btn--${variant} ${className}`} {...props}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={`uv-btn uv-btn--${variant} ${className}`} {...props}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={`uv-btn uv-btn--${variant} ${className}`} {...props}>
      {content}
    </button>
  )
}

/**
 * Uiverse-inspired interactive tech/skill pill with subtle border glow.
 */
export function UiverseBadge({ label, tone = 'cyan', icon: Icon = null }) {
  return (
    <span className={`uv-badge uv-badge--${tone}`}>
      {Icon && <Icon size={14} strokeWidth={1.8} aria-hidden="true" />}
      <span>{label}</span>
    </span>
  )
}

/**
 * Uiverse-inspired 1-click Copy Email button with instant visual confirmation.
 */
export function CopyEmailButton({ email, label = 'Copiar e-mail', copiedLabel = 'E-mail copiado!', className = '' }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`uv-copy-btn ${copied ? 'is-copied' : ''} ${className}`}
      aria-live="polite"
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  )
}

/**
 * Uiverse-inspired interactive Contact Form that opens WhatsApp or mailto with prefilled message.
 */
export function UiverseContactForm({ copyContact, whatsappUrl, email }) {
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'success' | 'error'

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setStatus('error')
      return
    }
    const text = `Olá Laísa! Sou ${name.trim()} (${senderEmail.trim()}${phone.trim() ? ` · ${phone.trim()}` : ''}).\n\n${message.trim()}`
    const targetUrl = `${whatsappUrl}?text=${encodeURIComponent(text)}`
    window.open(targetUrl, '_blank', 'noopener,noreferrer')
    setStatus('success')
  }

  return (
    <form className="uv-form" onSubmit={handleSubmit} noValidate>
      <div className="uv-form-grid">
        <div className="uv-field">
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={e => { setName(e.target.value); if (status !== 'idle') setStatus('idle') }}
            placeholder=" "
            required
          />
          <label htmlFor="contact-name">{copyContact.placeholders.name}</label>
          <span className="uv-field-bar" aria-hidden="true" />
        </div>

        <div className="uv-field">
          <input
            id="contact-email"
            type="email"
            value={senderEmail}
            onChange={e => { setSenderEmail(e.target.value); if (status !== 'idle') setStatus('idle') }}
            placeholder=" "
            required
          />
          <label htmlFor="contact-email">{copyContact.placeholders.email}</label>
          <span className="uv-field-bar" aria-hidden="true" />
        </div>
      </div>

      <div className="uv-field">
        <input
          id="contact-phone"
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder=" "
        />
        <label htmlFor="contact-phone">{copyContact.placeholders.phone}</label>
        <span className="uv-field-bar" aria-hidden="true" />
      </div>

      <div className="uv-field uv-field--textarea">
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={e => { setMessage(e.target.value); if (status !== 'idle') setStatus('idle') }}
          placeholder=" "
          required
        />
        <label htmlFor="contact-message">{copyContact.placeholders.message}</label>
        <span className="uv-field-bar" aria-hidden="true" />
      </div>

      <div className="uv-form-actions">
        <button type="submit" className="uv-btn uv-btn--amber">
          <span className="uv-btn-glow" aria-hidden="true" />
          <span className="uv-btn-inner">
            <Send size={16} aria-hidden="true" />
            <span>{copyContact.button}</span>
          </span>
        </button>

        <a className="uv-mailto-fallback" href={`mailto:${email}`}>
          <Sparkles size={14} aria-hidden="true" />
          <span>{email}</span>
        </a>
      </div>

      {status === 'success' && (
        <p className="uv-form-feedback is-success" role="status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{copyContact.feedback.success}</span>
        </p>
      )}
      {status === 'error' && (
        <p className="uv-form-feedback is-error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{copyContact.feedback.error}</span>
        </p>
      )}
    </form>
  )
}
