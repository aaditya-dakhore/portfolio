import React, { useState, useRef, useEffect } from 'react'
import CipherReveal from './animations/CipherReveal'

export function Contact() {
  const [copied, setCopied] = useState(false)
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
      // Using Web3Forms API (100% free, sends directly to aaditya.dakhore.work@gmail.com)
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '5f958a0b-cf19-4b69-823d-4c374667a48d', // Web3Forms public access key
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
        {/* Overline */}
        <div className="flex items-center gap-3 mb-3">
          <CipherReveal
            text="[05] · CONTACT"
            speed={30}
            className="font-mono text-xs tracking-widest uppercase font-semibold"
            style={{ color: 'var(--cobalt)' }}
          />
          <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
        </div>

        <h2
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Get In Touch
        </h2>

        <div
          className="p-6 sm:p-10 lg:p-12 construct-card relative overflow-hidden"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)'
          }}
        >
          {/* Accent top border */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: 'var(--orange)' }} />

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16">
            {/* Left Column: Direct Info & Communication Channels */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-base sm:text-lg font-normal leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
                  Currently open to internship opportunities in backend development, systems programming, and security operations.
                  Have a question, project proposal, or security challenge? Let’s connect.
                </p>

                {/* Interactive Email Bar */}
                <div className="mb-8">
                  <span className="block text-xs font-mono uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                    Email
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${email}`}
                      className="text-xl sm:text-2xl font-bold hover:underline transition-colors break-all"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--cobalt)'
                      }}
                    >
                      {email}
                    </a>

                    <button
                      type="button"
                      onClick={copyEmail}
                      className="px-3 py-1.5 text-xs font-mono font-medium cursor-pointer transition-all active:scale-95"
                      style={{
                        backgroundColor: 'var(--surface-raised)',
                        border: '1px solid var(--border)',
                        color: copied ? 'var(--orange)' : 'var(--text-secondary)'
                      }}
                      title="Copy email to clipboard"
                    >
                      {copied ? '✓ Copied' : 'Copy'}
                    </button>
                    <span className="sr-only" aria-live="polite">
                      {copied ? 'Email copied to clipboard' : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Details / Socials */}
              <div
                className="pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                    Location
                  </span>
                  <span className="font-medium" style={{ color: 'var(--text)' }}>
                    Nagpur, MH, India
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                    Networks
                  </span>
                  <div className="flex items-center gap-4 font-mono text-xs">
                    <a
                      href="https://github.com/aaditya-dakhore"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-1 font-semibold"
                      style={{ color: 'var(--cobalt)' }}
                    >
                      <span>GitHub</span>
                      <span>↗</span>
                    </a>
                    <a
                      href="https://linkedin.com/in/aaditya-dakhore"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-1 font-semibold"
                      style={{ color: 'var(--cobalt)' }}
                    >
                      <span>LinkedIn</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Direct In-Browser Transmission Form */}
            <div
              className="p-6 sm:p-8 border relative"
              style={{
                backgroundColor: 'var(--surface-raised)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <div className="flex items-center justify-between pb-3 mb-5 border-b font-mono text-xs" style={{ borderColor: 'var(--border)' }}>
                <span className="font-semibold tracking-wider" style={{ color: 'var(--cobalt)' }}>
                  Send a Message
                </span>
              </div>

              {formStatus === 'success' ? (
                <div className="py-10 text-center flex flex-col items-center justify-center font-mono">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-500 flex items-center justify-center text-xl mb-4 font-bold">
                    ✓
                  </div>
                  <h3 className="text-base font-bold mb-2" style={{ color: 'var(--text)' }}>
                    Message Sent
                  </h3>
                  <p className="text-xs mb-6 max-w-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Your message has been sent to {email}. I’ll get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="text-xs px-4 py-2 font-mono font-semibold hover:underline"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    Send another message →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  {/* Web3Forms honeypot */}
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
                      placeholder="e.g. Alex Turing"
                      className="w-full px-3.5 py-2.5 border outline-none transition-all font-sans text-sm focus:border-[var(--cobalt)]"
                      style={{
                        backgroundColor: 'var(--surface)',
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
                      placeholder="e.g. alex@example.com"
                      className="w-full px-3.5 py-2.5 border outline-none transition-all font-sans text-sm focus:border-[var(--cobalt)]"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    />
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
                      placeholder="Hi Aaditya, let's discuss an internship role / security project..."
                      className="w-full px-3.5 py-2.5 border outline-none transition-all font-sans text-sm resize-none focus:border-[var(--cobalt)]"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full py-3 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-all hover:opacity-90 active:scale-[0.99] flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: '#1d4ed8',
                      color: '#ffffff',
                      opacity: formStatus === 'sending' ? 0.7 : 1
                    }}
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <span className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message →</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
