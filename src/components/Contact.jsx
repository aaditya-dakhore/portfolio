import React, { useState } from 'react'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const email = 'aadidakhore17@gmail.com'

  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
        {/* Overline */}
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs tracking-widest uppercase font-semibold" style={{ color: 'var(--cobalt)' }}>
            [05] · CONTACT
          </span>
          <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
        </div>

        <h2
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Get In Touch
        </h2>

        <div
          className="rounded-2xl p-8 sm:p-12 construct-card relative overflow-hidden"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)'
          }}
        >
          {/* Accent top border */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: 'var(--orange)' }} />

          <div className="max-w-2xl">
            <p className="text-base sm:text-xl font-normal leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
              Currently open to internship opportunities in backend development, systems programming, and security operations.
              Have a question, project proposal, or security challenge? Let’s connect.
            </p>

            {/* Large interactive email bar */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href={`mailto:${email}`}
                className="text-xl sm:text-2xl md:text-3xl font-bold hover:underline transition-colors break-all"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--cobalt)'
                }}
              >
                {email}
              </a>

              <button
                onClick={copyEmail}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium cursor-pointer transition-all active:scale-95"
                style={{
                  backgroundColor: 'var(--surface-raised)',
                  border: '1px solid var(--border)',
                  color: copied ? 'var(--orange)' : 'var(--text-secondary)'
                }}
                title="Copy email to clipboard"
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>

            {/* Details / Socials row */}
            <div
              className="pt-8 border-t grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <span className="block text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                  Phone
                </span>
                <a
                  href="tel:+919766871022"
                  className="font-medium hover:underline"
                  style={{ color: 'var(--text)' }}
                >
                  +91 97668 71022
                </a>
              </div>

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
                    className="hover:underline flex items-center gap-1"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    <span>GitHub</span>
                    <span>↗</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/aaditya-dakhore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-1"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    <span>LinkedIn</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
