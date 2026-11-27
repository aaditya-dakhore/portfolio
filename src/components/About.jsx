import React from 'react'
import CipherReveal from './animations/CipherReveal'

export function About() {
  const specs = [
    { label: 'Status', value: 'B.Tech CSE Student (2024–2027)' },
    { label: 'Institution', value: 'Teerthankar Mahaveer University' },
    { label: 'CGPA', value: '7.2 / 10' },
    { label: 'Focus Area', value: 'Security Analysis & Backend Systems' },
    { label: 'Diploma', value: 'Computer Eng., GP Murtizapur (Distinction)' },
    { label: 'Location', value: 'Nagpur, Maharashtra, India' },
    { label: 'Availability', value: 'Internship Opportunities' },
    //{ label: 'Sports', value: 'Chess (Runner-up) · Table Tennis (Winner)' },
  ]

  return (
    <section id="about" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
      {/* Section Overline */}
      <div className="flex items-center gap-3 mb-3">
        <CipherReveal
          text="[01] · ABOUT"
          speed={30}
          className="font-mono text-xs tracking-widest uppercase font-semibold"
          style={{ color: 'var(--cobalt)' }}
        />
        <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
      </div>

      {/* Section Heading */}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-12"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        About Me
      </h2>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Bio & Education & Experience */}
        <div className="lg:col-span-7 space-y-8">
          {/* Bio Box */}
          <div
            className="p-6 sm:p-8 rounded-2xl construct-card"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)'
            }}
          >
            <p
              className="text-base sm:text-lg leading-relaxed font-normal"
              style={{ color: 'var(--text)' }}
            >
              Computer science student with hands-on experience in Python, Flask, REST APIs, Linux, and Android development.
              Currently pursuing practical cybersecurity training through HTB Academy's Junior Cybersecurity Analyst path.
            </p>
            <p
              className="text-sm sm:text-base leading-relaxed mt-4 font-normal"
              style={{ color: 'var(--text-secondary)' }}
            >
              Passionate about building resilient systems from the ground up, dissecting network protocols, and developing automated tools.
              Balancing rigorous security labs with practical software architecture.
            </p>
          </div>

          {/* Education & Experience Stack */}
          <div className="space-y-4">
            <h3
              className="text-xs font-mono tracking-widest uppercase font-semibold mb-4"
              style={{ color: 'var(--text-muted)' }}
            >
              // Academic History & Industry Experience
            </h3>

            {/* B.Tech */}
            <div
              className="p-5 rounded-xl construct-card"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)'
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-bold text-base" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
                    B.Tech in Computer Science & Engineering
                  </h4>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Teerthankar Mahaveer University
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-medium px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--cobalt-dim)', color: 'var(--cobalt)' }}>
                    2024–2027
                  </span>
                  <div className="text-xs font-mono mt-1 font-semibold" style={{ color: 'var(--text)' }}>
                    CGPA: 7.2
                  </div>
                </div>
              </div>
            </div>

            {/* Diploma */}
            <div
              className="p-5 rounded-xl construct-card"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)'
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-bold text-base" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
                    Diploma in Computer Engineering
                  </h4>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Government Polytechnic, Murtizapur
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-medium px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--surface-raised)', color: 'var(--text-secondary)' }}>
                    2021–2024
                  </span>
                  <div className="text-xs font-mono mt-1 font-semibold text-emerald-600 dark:text-emerald-400">
                    Distinction
                  </div>
                </div>
              </div>
            </div>

            {/* Internships */}
            <div
              className="p-5 rounded-xl construct-card"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)'
              }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h5 className="font-bold text-sm" style={{ color: 'var(--text)' }}>
                      Android Developer Intern
                    </h5>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Mountreach Solution Pvt. Ltd.
                    </p>
                  </div>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    2023
                  </span>
                </div>
                <div className="h-px" style={{ backgroundColor: 'var(--border-subtle)' }} />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h5 className="font-bold text-sm" style={{ color: 'var(--text)' }}>
                      Software Intern
                    </h5>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      UEF Edtech Pvt. Ltd.
                    </p>
                  </div>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    2023
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Blueprint Data Sheet */}
        <div className="lg:col-span-5">
          <div
            className="rounded-2xl p-6 sm:p-7 construct-card relative overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)'
            }}
          >
            {/* Top Blueprint accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: 'var(--cobalt)' }}
            />

            <div className="flex items-center justify-between pb-4 mb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="text-xs font-mono font-bold tracking-widest uppercase" style={{ color: 'var(--cobalt)' }}>
                SPEC // SPECIFICATION SHEET
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--surface-raised)', color: 'var(--text-muted)' }}>
                VERIFIED · 2025
              </span>
            </div>

            <div className="space-y-3.5">
              {specs.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-2 border-b last:border-b-0"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </span>
                  <span className="text-xs sm:text-sm font-medium sm:text-right" style={{ color: 'var(--text)' }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

export default About
