import React from 'react'

export function Hero({ theme }) {
  const isDark = theme === 'dark'

  return (
    <section id="hero" className="relative w-full min-h-screen flex flex-col justify-between pt-28 pb-10">
      {/* Expansive 1400px grid matching Concept 02 */}
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 xl:gap-20 items-center w-full">
          
          {/* Left Column: Headline, Bio, Actions */}
          <div className="flex flex-col">
            {/* Location Coordinate */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-medium tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                Nagpur, Maharashtra, India
              </span>
            </div>

            {/* Massive Display Name in Unbounded */}
            <h1
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem] font-black tracking-tight leading-[0.92] mb-6 select-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              AADITYA
              <br />
              DAKH<span style={{ color: 'var(--orange)' }}>O</span>RE
            </h1>

            {/* Descriptor */}
            <p
              className="text-lg sm:text-xl md:text-2xl font-normal max-w-2xl mb-10 leading-relaxed"
              style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}
            >
              <strong className="font-semibold" style={{ color: 'var(--text)' }}>B.Tech CSE</strong> · Security Learner · Builder of things that matter.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-primary">
                <span>Get in touch</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a href="#projects" className="btn-secondary">
                <span>Explore Projects</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17l10-10M17 17V7H7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Operator Telemetry Console (SYS-01) */}
          <div className="w-full sm:w-[340px] lg:w-[360px] shrink-0 self-center">
            <div
              className="relative p-5 sm:p-6 rounded-2xl construct-card overflow-hidden"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: isDark ? '0 16px 40px rgba(0,0,0,0.45)' : '0 12px 32px rgba(10,10,10,0.06)'
              }}
            >
              {/* Top Accent Cobalt Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: 'var(--cobalt)' }}
              />

              {/* Console Header Bar */}
              <div
                className="flex items-center justify-between pb-3.5 mb-4 border-b text-xs font-mono"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-semibold tracking-wider" style={{ color: 'var(--cobalt)' }}>
                    OPERATOR // SYS-01
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded font-bold tracking-widest uppercase" style={{ backgroundColor: 'var(--cobalt-dim)', color: 'var(--cobalt)', border: '1px solid var(--cobalt-border)' }}>
                  ONLINE
                </span>
              </div>

              {/* Operator Identity Block with Uploaded Avatar */}
              <div className="flex items-center gap-4 mb-5 p-3 rounded-xl" style={{ backgroundColor: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}>
                <div className="relative shrink-0">
                  <img
                    src="/pixel_avatar_favicon.png"
                    alt="Aaditya Dakhore Pixel Avatar"
                    className="w-14 h-14 rounded-lg object-cover"
                    style={{
                      imageRendering: 'pixelated',
                      border: '1.5px solid var(--cobalt)'
                    }}
                  />
                  <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2" style={{ borderColor: 'var(--surface)' }} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold tracking-tight truncate" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
                    Aaditya Dakhore
                  </div>
                  <div className="text-xs font-mono font-medium truncate" style={{ color: 'var(--cobalt)' }}>
                    Security & Systems Builder
                  </div>
                  <div className="text-[11px] font-mono mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                    B.Tech CSE '27 · CGPA 7.2
                  </div>
                </div>
              </div>

              {/* Telemetry Metric Quad (2x2) */}
              <div className="grid grid-cols-2 gap-2.5 mb-5 font-mono text-xs">
                <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                    [01] Discipline
                  </div>
                  <div className="font-semibold text-xs leading-tight" style={{ color: 'var(--text)' }}>
                    Systems & AppSec
                  </div>
                </div>

                <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                    [02] Primary
                  </div>
                  <div className="font-semibold text-xs leading-tight" style={{ color: 'var(--text)' }}>
                    C / C++ · Python
                  </div>
                </div>

                <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                    [03] Track
                  </div>
                  <div className="font-semibold text-xs leading-tight" style={{ color: 'var(--text)' }}>
                    CCNA · HTB Path
                  </div>
                </div>

                <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'rgba(249, 87, 56, 0.35)' }}>
                  <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: 'var(--orange)' }}>
                    [04] Status
                  </div>
                  <div className="font-semibold text-xs leading-tight" style={{ color: 'var(--orange)' }}>
                    Open to Work →
                  </div>
                </div>
              </div>

              {/* Bottom Quick Commands Bar */}
              <div className="flex items-center justify-between pt-3 border-t text-xs font-mono" style={{ borderColor: 'var(--border)' }}>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1 font-semibold"
                  style={{ color: 'var(--cobalt)' }}
                >
                  <span>&gt; cat resume.pdf</span>
                  <span>↗</span>
                </a>
                <a
                  href="#contact"
                  className="hover:underline flex items-center gap-1 font-semibold"
                  style={{ color: 'var(--orange)' }}
                >
                  <span>&gt; ping contact</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Spec Strip — 1400px bounded */}
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 mt-auto">
        <div
          className="pt-5 pb-1 border-t flex items-center justify-between text-xs font-mono"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>Available for Internships & Engineering Roles</span>
          </div>
          <div className="text-[11px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--cobalt)' }}>
            [SYS · ACTIVE]
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
