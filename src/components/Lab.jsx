import React from 'react'
import CipherReveal from './animations/CipherReveal'

export function Lab() {
  const htbModules = [
    { name: 'Linux Fundamentals', status: 'Completed', completed: true },
    { name: 'Web Requests', status: 'Completed', completed: true },
    { name: 'Network Traffic Analysis', status: 'In Progress', completed: false },
    { name: 'Introduction to Web Applications', status: 'Queued', completed: false },
  ]

  return (
    <section id="lab" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
      {/* Overline */}
      <div className="flex items-center gap-3 mb-3">
        <CipherReveal
          text="[03] · LAB"
          as="span"
          className="font-mono text-xs tracking-widest uppercase font-semibold"
          style={{ color: 'var(--cobalt)' }}
          speed={28}
          trigger="view"
        />
        <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
      </div>

      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-12"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Security & Certifications
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Hack The Box Academy Path */}
        <div
          className="lg:col-span-7 rounded-2xl p-6 sm:p-8 construct-card relative overflow-hidden"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)'
          }}
        >
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: 'var(--cobalt)' }} />

          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
              [PATH] HACK THE BOX ACADEMY
            </span>
            <span
              className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: 'var(--cobalt-dim)',
                color: 'var(--cobalt)',
                border: '1px solid var(--cobalt-border)'
              }}
            >
              IN PROGRESS
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
            Junior Cybersecurity Analyst
          </h3>

          <p className="text-sm font-normal leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
            Rigorous hands-on training path covering practical threat hunting, network traffic telemetry, packet capture triage, and Linux kernel fundamentals.
          </p>

          {/* Module Verification Table */}
          <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-xs font-mono uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
              // Verified Module Statuses
            </span>

            {htbModules.map((mod, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg text-sm"
                style={{
                  backgroundColor: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center text-[10px] font-bold ${
                      mod.completed ? 'text-emerald-600 bg-emerald-500/10' : 'text-amber-500 bg-amber-500/10'
                    }`}
                  >
                    {mod.completed ? '✓' : '⟳'}
                  </span>
                  <span className="font-medium text-xs sm:text-sm" style={{ color: 'var(--text)' }}>
                    {mod.name}
                  </span>
                </div>
                <span
                  className="text-xs font-mono font-medium"
                  style={{
                    color: mod.completed ? 'var(--cobalt)' : 'var(--text-muted)'
                  }}
                >
                  {mod.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Cisco CCNA Certification & Protocol Labs */}
        <div className="lg:col-span-5 space-y-6">
          {/* CCNA Card */}
          <div
            className="rounded-2xl p-6 sm:p-7 construct-card relative overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)'
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: 'var(--orange)' }} />

            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--orange)' }}>
                [CERTIFICATION] CISCO
              </span>
              <span
                className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: 'var(--orange-dim)',
                  color: 'var(--orange)',
                  border: '1px solid var(--orange-border)'
                }}
              >
                CERTIFIED · 2023
              </span>
            </div>

            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
              Cisco CCNA: Introduction to Networks (ITN)
            </h3>

            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              Certified comprehension of OSI & TCP/IP models, IPv4/IPv6 subnetting, Ethernet switching, routing algorithms, and network protocol architecture.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {['OSI Model', 'IPv4/IPv6 Subnetting', 'Ethernet', 'Routing Protocols', 'Packet Tracer'].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: 'var(--surface-raised)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Security Methodology */}
          <div
            className="rounded-2xl p-6 construct-card"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)'
            }}
          >
            <h4 className="text-xs font-mono font-bold tracking-wider uppercase mb-3" style={{ color: 'var(--cobalt)' }}>
              // Practical Security Methodology
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Engaged in hands-on exploration across packet capture inspection (Wireshark), network surface mapping (Nmap), web security proxies (Burp Suite), and Linux server hardening.
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Lab
