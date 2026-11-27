import React from 'react'
import CipherReveal from './animations/CipherReveal'

const SKILL_COLUMNS = [
  {
    label: 'Languages',
    accent: 'cobalt',
    items: [
      { name: 'Python',      dot: 'cobalt' },
      { name: 'Java',        dot: 'cobalt' },
      { name: 'C++',         dot: 'cobalt' },
      { name: 'JavaScript',  dot: 'muted'  },
      { name: 'HTML / CSS',  dot: 'muted'  },
      { name: 'Bash',        dot: 'muted'  },
    ]
  },
  {
    label: 'Security',
    accent: 'cobalt',
    items: [
      { name: 'Networking (CCNA)', dot: 'cobalt' },
      { name: 'Linux Administration', dot: 'cobalt' },
      { name: 'Wireshark',     dot: 'cobalt' },
      { name: 'Nmap',          dot: 'cobalt' },
      { name: 'Burp Suite',    dot: 'cobalt' },
      { name: 'HTB Academy',   dot: 'muted'  },
    ]
  },
  {
    label: 'Tools',
    accent: 'orange',
    items: [
      { name: 'Git / GitHub',  dot: 'orange' },
      { name: 'Flask',         dot: 'orange' },
      { name: 'Firebase',      dot: 'orange' },
      { name: 'Android SDK',   dot: 'orange' },
      { name: 'VS Code',       dot: 'muted'  },
      { name: 'IntelliJ IDEA', dot: 'muted'  },
    ]
  },
  {
    label: 'Platforms',
    accent: 'cobalt',
    items: [
      { name: 'Linux (primary)', dot: 'cobalt' },
      { name: 'Android',         dot: 'cobalt' },
      { name: 'Windows',         dot: 'muted'  },
      { name: 'HackTheBox',      dot: 'cobalt' },
      { name: 'GitHub',          dot: 'muted'  },
      { name: 'GCP / Firebase',  dot: 'muted'  },
    ]
  }
]

const DOT_COLORS = {
  cobalt: 'var(--cobalt)',
  orange: 'var(--orange)',
  muted:  'var(--text-muted)',
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 border-t w-full"
      style={{ borderColor: 'var(--border)' }}
      aria-label="Skills"
    >
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-3">
          <CipherReveal
            text="[04] · SKILLS"
            speed={30}
            className="font-mono text-xs tracking-widest uppercase font-semibold"
            style={{ color: 'var(--cobalt)' }}
          />
          <div className="h-px w-12" style={{ backgroundColor: 'var(--border)' }} />
        </div>

        {/* Heading */}
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none mb-12"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          TECHNICAL
          <br />
          STACK
        </h2>

        {/* Skills matrix — exactly as in Concept 02 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2px',
            background: 'var(--border)',
            border: '1px solid var(--border)',
          }}
        >
          {SKILL_COLUMNS.map((col) => (
            <div
              key={col.label}
              className="p-6 sm:p-8"
              style={{
                background: 'var(--surface)',
                position: 'relative',
              }}
            >
              {/* Category label — Unbounded headline with cobalt bottom border */}
              <div
                className="font-black tracking-wide mb-5 pb-3 text-2xl sm:text-3xl"
                style={{
                  fontFamily: 'var(--font-display)',
                  borderBottom: `2px solid var(--cobalt)`,
                  color: 'var(--text)',
                }}
              >
                {col.label}
              </div>

              {/* Skills list with Concept 02 square dots */}
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {col.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.45rem 0',
                      fontSize: '0.9rem',
                      color: 'var(--text)',
                      borderBottom: i < col.items.length - 1 ? '1px solid var(--border)' : 'none',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '5px',
                        height: '5px',
                        flexShrink: 0,
                        background: DOT_COLORS[item.dot] || DOT_COLORS.muted,
                      }}
                    />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
