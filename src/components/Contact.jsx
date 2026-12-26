import React, { useState, useRef, useEffect } from 'react'
import CipherReveal from './animations/CipherReveal'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [formStatus, setFormStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [formData, setFormData] = useState({ name: '', email: '', message: '', botcheck: '' })
  const copyTimerRef = useRef(null)
  const email = 'aaditya.dakhore.work@gmail.com'

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.botcheck) return
    setFormStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '5f958a0b-cf19-4b69-823d-4c374667a48d',
          subject: `Portfolio Message from ${formData.name}`,
          from_name: formData.name,
          replyto: formData.email,
          message: formData.message,
          to_email: email,
          botcheck: ''
        })
      })

      const data = await res.json()
      if (res.ok && data.success) {
        setFormStatus('success')
        setFormData({ name: '', email: '', message: '', botcheck: '' })
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          {/* Overline */}
          <div className="flex items-center gap-3 mb-3">
            <CipherReveal
              text="[05] · CONTACT"
              as="span"
              className="font-mono text-xs tracking-widest uppercase font-semibold"
              style={{ color: 'var(--cobalt)' }}
              speed={28}
              trigger="view"
            />
            <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] mb-10"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
          >
            Open to backend, systems &amp; security internships.
          </h2>

          {/* 4-Row Hairline Directory (Editorial Monolith) */}
          <div className="border-t border-b divide-y" style={{ borderColor: 'var(--border)' }}>
            {/* Email */}
            <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="font-mono text-xs uppercase tracking-wider w-28 shrink-0" style={{ color: 'var(--text-muted)' }}>
                Email
              </span>
              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 flex-1">
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-sm sm:text-base font-medium hover:underline break-all"
                  style={{ color: 'var(--cobalt)' }}
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-2.5 py-1 font-mono text-xs border cursor-pointer transition-colors hover:opacity-80 shrink-0"
                  style={{
                    borderColor: copied ? 'var(--orange)' : 'var(--border)',
                    backgroundColor: copied ? 'var(--orange-dim)' : 'var(--surface)',
                    color: copied ? 'var(--orange)' : 'var(--text-secondary)'
                  }}
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email copied to clipboard' : ''}
                </span>
              </div>
            </div>

            {/* GitHub */}
            <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="font-mono text-xs uppercase tracking-wider w-28 shrink-0" style={{ color: 'var(--text-muted)' }}>
                GitHub
              </span>
              <a
                href="https://github.com/aaditya-dakhore"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm sm:text-base hover:underline"
                style={{ color: 'var(--text)' }}
              >
                @aaditya-dakhore ↗
              </a>
            </div>

            {/* LinkedIn */}
            <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="font-mono text-xs uppercase tracking-wider w-28 shrink-0" style={{ color: 'var(--text-muted)' }}>
                LinkedIn
              </span>
              <a
                href="https://linkedin.com/in/aaditya-dakhore"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm sm:text-base hover:underline"
                style={{ color: 'var(--text)' }}
              >
                /in/aaditya-dakhore ↗
              </a>
            </div>

            {/* Location */}
            <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="font-mono text-xs uppercase tracking-wider w-28 shrink-0" style={{ color: 'var(--text-muted)' }}>
                Location
              </span>
              <span className="font-mono text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Nagpur, IN · IST (UTC+5:30)
              </span>
            </div>
          </div>

          {/* Toggleable In-Browser Form */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setFormOpen((o) => !o)}
              aria-expanded={formOpen}
              className="font-mono text-xs uppercase tracking-wider cursor-pointer hover:underline"
              style={{ color: 'var(--cobalt)' }}
            >
              {formOpen ? '− Hide message form' : '+ Send a message in-browser'}
            </button>

            {formOpen && (
              <div
                className="mt-5 p-6 border"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                {formStatus === 'success' ? (
                  <div className="py-6 font-mono space-y-3">
                    <div className="text-sm font-bold" style={{ color: '#10b981' }}>
                      ✓ Message sent to {email}
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormStatus('idle')}
                      className="text-xs underline cursor-pointer"
                      style={{ color: 'var(--cobalt)' }}
                    >
                      Send another message →
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={Boolean(formData.botcheck)}
                      onChange={(e) => setFormData((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    {formStatus === 'error' && (
                      <div
                        className="p-3 border text-xs flex flex-wrap items-center justify-between gap-2"
                        style={{ borderColor: 'var(--orange)', backgroundColor: 'var(--orange-dim)', color: 'var(--text)' }}
                      >
                        <span>Could not send via form.</span>
                        <a
                          href={`mailto:${email}?subject=Message from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`}
                          className="underline font-semibold"
                          style={{ color: 'var(--orange)' }}
                        >
                          Open email client →
                        </a>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block mb-1.5 uppercase tracking-wider font-semibold" style={{ color: 'var(--text-secondary)' }}>
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          required
                          maxLength={100}
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 border outline-none transition-all font-sans text-sm focus:border-[var(--cobalt)]"
                          style={{
                            backgroundColor: 'var(--canvas)',
                            borderColor: 'var(--border)',
                            color: 'var(--text)'
                          }}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block mb-1.5 uppercase tracking-wider font-semibold" style={{ color: 'var(--text-secondary)' }}>
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          maxLength={160}
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="you@domain.com"
                          className="w-full px-3.5 py-2.5 border outline-none transition-all font-sans text-sm focus:border-[var(--cobalt)]"
                          style={{
                            backgroundColor: 'var(--canvas)',
                            borderColor: 'var(--border)',
                            color: 'var(--text)'
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block mb-1.5 uppercase tracking-wider font-semibold" style={{ color: 'var(--text-secondary)' }}>
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        maxLength={2000}
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="What are we working on?"
                        className="w-full px-3.5 py-2.5 border outline-none transition-all font-sans text-sm resize-none focus:border-[var(--cobalt)]"
                        style={{
                          backgroundColor: 'var(--canvas)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)'
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === 'sending'}
                      className="px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: '#1d4ed8',
                        color: '#ffffff',
                        opacity: formStatus === 'sending' ? 0.7 : 1
                      }}
                    >
                      {formStatus === 'sending' ? 'Sending...' : 'Send Message →'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
