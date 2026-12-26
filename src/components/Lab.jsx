import React, { useState, useEffect, useRef } from 'react'
import CipherReveal from './animations/CipherReveal'

const COMPLETED_MODULES = [
  {
    num: '01',
    name: 'Introduction to Information Security',
    note: 'Mapped common attack surfaces and basic risk controls across user accounts and exposed services.',
    cmd: 'id && cat /etc/passwd'
  },
  {
    num: '02',
    name: 'Network Foundations',
    note: 'Practiced IPv4 subnetting by hand and traced how frames resolve from MAC addresses up to Layer 3.',
    cmd: 'ip -br addr && arp -n'
  },
  {
    num: '03',
    name: 'Introduction to Networking',
    note: 'Checked listening TCP/UDP sockets and followed packet hops with traceroute when debugging unreachable hosts.',
    cmd: 'ss -tulnp'
  },
  {
    num: '04',
    name: 'Linux Fundamentals',
    note: 'Fixed SSH key permission errors (0600 on ~/.ssh), managed units with systemctl, and read service logs.',
    cmd: 'systemctl status sshd'
  },
  {
    num: '05',
    name: 'Introduction to Bash Scripting',
    note: 'Wrote small loops to sweep lab subnets and filter host output with grep and awk.',
    cmd: 'while read -r ip; do ping -c1 -W1 "$ip"; done < hosts.txt'
  },
  {
    num: '06',
    name: 'Windows Fundamentals',
    note: 'Inspected NTFS folder permissions with icacls and queried local user accounts and running services in PowerShell.',
    cmd: 'Get-LocalUser | Select Name,Enabled'
  }
]

const LOCKED_MODULES = [
  { num: '07', name: 'Network Traffic Analysis', state: 'IN PROGRESS' },
  { num: '08', name: 'Introduction to Web Applications', state: 'QUEUED' }
]

const CCNA_SPECS = [
  { label: 'Models', value: 'OSI & TCP/IP encapsulation' },
  { label: 'Addressing', value: 'IPv4/IPv6 & VLSM subnetting' },
  { label: 'Switching', value: 'Ethernet, ARP & 802.1Q VLANs' },
  { label: 'Routing', value: 'Static & default routes' },
  { label: 'Lab Env', value: 'Cisco Packet Tracer' }
]

function CcnaSeal({ settled }) {
  return (
    <div
      className="shrink-0 transition-transform duration-500"
      style={{
        transform: settled ? 'rotate(-6deg) scale(1)' : 'rotate(-14deg) scale(1.12)'
      }}
    >
      <svg width="88" height="88" viewBox="0 0 100 100" aria-label="Cisco CCNA Verified Seal">
        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--orange)" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="50" cy="50" r="38" fill="var(--orange-dim)" stroke="var(--orange)" strokeWidth="1.5" />
        <text x="50" y="34" textAnchor="middle" fill="var(--orange)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700">
          CISCO · ITN
        </text>
        <text x="50" y="53" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="800">
          VERIFIED
        </text>
        <text x="50" y="69" textAnchor="middle" fill="var(--orange)" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700">
          2023
        </text>
      </svg>
    </div>
  )
}

export function Lab() {
  const railRef = useRef(null)
  const dossierRef = useRef(null)
  const [fill, setFill] = useState(0)
  const [sealSettled, setSealSettled] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setFill(1)
      setSealSettled(true)
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const el = railRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight
        const val = (vh * 0.72 - rect.top) / Math.max(1, rect.height)
        setFill(Math.max(0, Math.min(1, val)))
      }
      const dossier = dossierRef.current
      if (dossier && dossier.getBoundingClientRect().top < window.innerHeight * 0.85) {
        setSealSettled(true)
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="lab" className="py-20 border-t w-full" style={{ borderColor: 'var(--border)' }}>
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
          className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-10"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Labs & Certifications
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT (Progressive): HTB Academy Scroll-Scrubbed Rail + Shadowed Locked Tail */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--cobalt)' }}>
                  Hack The Box Academy
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
                  Junior Cybersecurity Analyst
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--cobalt)' }}>6</strong> Completed · In Progress
              </span>
            </div>

            {/* Scroll-Scrubbed Rail */}
            <div ref={railRef} className="relative pl-7 space-y-5">
              {/* Base Track */}
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5" style={{ backgroundColor: 'var(--border)' }}>
                <div
                  className="w-full origin-top transition-transform duration-75"
                  style={{
                    height: '100%',
                    transform: `scaleY(${fill})`,
                    backgroundColor: 'var(--cobalt)'
                  }}
                />
              </div>

              {COMPLETED_MODULES.map((mod, idx) => {
                const threshold = idx / Math.max(1, COMPLETED_MODULES.length) * 0.85
                const lit = fill >= threshold
                return (
                  <div
                    key={mod.num}
                    className="relative p-4 sm:p-5 border transition-all duration-400"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: lit ? 'var(--cobalt-border)' : 'var(--border)',
                      opacity: lit ? 1 : 0.82,
                      transform: lit ? 'translateY(0)' : 'translateY(6px)'
                    }}
                  >
                    {/* Rail Node */}
                    <span
                      className="absolute -left-[27px] top-5 w-3 h-3 border-2 transition-colors duration-300"
                      style={{
                        borderColor: lit ? 'var(--cobalt)' : 'var(--border)',
                        backgroundColor: lit ? 'var(--cobalt)' : 'var(--canvas)'
                      }}
                    />

                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h4 className="text-base sm:text-lg font-bold leading-snug" style={{ color: 'var(--text)' }}>
                        <span className="font-mono text-xs mr-2" style={{ color: 'var(--cobalt)' }}>{mod.num}</span>
                        {mod.name}
                      </h4>
                      <span className="font-mono text-[10.5px] shrink-0" style={{ color: 'var(--cobalt)' }}>
                        DONE
                      </span>
                    </div>

                    <p
                      className="text-sm leading-relaxed mb-3"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                    >
                      {mod.note}
                    </p>

                    <div
                      className="px-3 py-2 border font-mono text-[11px] overflow-x-auto"
                      style={{ backgroundColor: 'var(--canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text)' }}
                    >
                      $ {mod.cmd}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Shadowed, Non-Scrollable Locked Rows */}
            <div className="pt-4 border-t border-dashed space-y-2.5 pointer-events-none select-none" style={{ borderColor: 'var(--border)' }}>
              <div className="font-mono text-[10.5px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                Next in Path
              </div>
              {LOCKED_MODULES.map((m) => (
                <div
                  key={m.num}
                  className="px-4 py-2.5 border border-dashed flex items-center justify-between gap-3 opacity-75"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                >
                  <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <span className="font-mono text-xs mr-2">{m.num}</span>
                    {m.name}
                  </span>
                  <span className="font-mono text-[10.5px] shrink-0" style={{ color: 'var(--text-secondary)' }}>
                    {m.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT (Completed): Sticky Cisco CCNA Official Dossier */}
          <aside
            ref={dossierRef}
            className="lg:col-span-5 lg:sticky lg:top-24 p-6 sm:p-7 border relative flex flex-col justify-between gap-6"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              boxShadow: '5px 5px 0px var(--border)'
            }}
          >
            {/* Corner Registration Ticks */}
            <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2" style={{ borderColor: 'var(--orange)' }} />
            <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2" style={{ borderColor: 'var(--orange)' }} />
            <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2" style={{ borderColor: 'var(--orange)' }} />
            <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2" style={{ borderColor: 'var(--orange)' }} />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--orange)' }}>
                  Cisco Networking Academy
                </div>
                <h3 className="text-2xl font-black mt-1 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  CCNA: Introduction to Networks (ITN)
                </h3>
              </div>
              <CcnaSeal settled={sealSettled} />
            </div>

            <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              {CCNA_SPECS.map((spec) => (
                <div key={spec.label} className="py-2.5 flex items-baseline justify-between gap-4 text-xs">
                  <span className="font-mono uppercase tracking-wider shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {spec.label}
                  </span>
                  <span className="font-mono text-right" style={{ color: 'var(--text)' }}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="font-mono text-[11px] flex items-center justify-between" style={{ color: 'var(--text-muted)' }}>
              <span>ISSUER: CISCO</span>
              <span style={{ color: 'var(--orange)' }}>COMPLETED · 2023</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Lab
