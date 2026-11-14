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
            {/* Overline Coordinate Badge */}
            <div className="inline-flex items-center gap-3 mb-6">
              <span
                className="px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase rounded-xs"
                style={{
                  backgroundColor: 'var(--cobalt-dim)',
                  color: 'var(--cobalt)',
                  border: '1px solid var(--cobalt-border)'
                }}
              >
                [ PORTFOLIO · 2025 ]
              </span>
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                · Nagpur, Maharashtra, India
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

          {/* Right Column: Concept 02 Technical Blueprint Spec Block */}
          <div className="w-full sm:w-[320px] lg:w-[340px] shrink-0 self-center">
            <div
              className="relative p-6 sm:p-7 rounded-sm construct-card"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                boxShadow: isDark ? '0 12px 36px rgba(0,0,0,0.4)' : '0 8px 24px rgba(10,10,10,0.06)'
              }}
            >
              {/* Left cobalt bar */}
              <div
                className="absolute top-0 left-0 w-1 h-full"
                style={{ backgroundColor: 'var(--cobalt)' }}
              />

              {/* Top datasheet tag badge */}
              <div
                className="absolute -top-2.5 left-5 px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase font-semibold"
                style={{
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border)'
                }}
              >
                TECHNICAL DATA SHEET
              </div>

              {/* Spec Rows */}
              <div className="space-y-3.5 pt-1">
                <div className="flex justify-between items-center text-xs font-mono pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>Location</span>
                  <span className="font-semibold" style={{ color: 'var(--text)' }}>Maharashtra, IN</span>
                </div>

                <div className="flex justify-between items-center text-xs font-mono pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>Status</span>
                  <span className="font-semibold flex items-center gap-1.5" style={{ color: 'var(--cobalt)' }}>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Studying
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs font-mono pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>Degree</span>
                  <span className="font-semibold" style={{ color: 'var(--text)' }}>B.Tech CSE</span>
                </div>

                <div className="flex justify-between items-center text-xs font-mono pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>University</span>
                  <span className="font-semibold" style={{ color: 'var(--text)' }}>TMU · 2024–2027</span>
                </div>

                <div className="flex justify-between items-center text-xs font-mono pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>CGPA</span>
                  <span className="font-semibold" style={{ color: 'var(--text)' }}>7.2 / 10.0</span>
                </div>

                <div className="flex justify-between items-center text-xs font-mono pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>Focus</span>
                  <span className="font-semibold" style={{ color: 'var(--cobalt)' }}>Security + Eng</span>
                </div>

                <div className="flex justify-between items-center text-xs font-mono pt-0.5">
                  <span className="text-[11px] tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>Available</span>
                  <a href="#contact" className="font-bold hover:underline flex items-center gap-1" style={{ color: 'var(--orange)' }}>
                    YES →
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Spec Strip — 1400px bounded */}
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 mt-auto">
        <div
          className="pt-5 pb-1 border-t flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>B.Tech CSE</span>
            <span>·</span>
            <span>CCNA: ITN</span>
            <span>·</span>
            <span>HTB Analyst Path</span>
            <span>·</span>
            <span style={{ color: 'var(--cobalt)' }}>tux-pet-js 🐧</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Internships</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
