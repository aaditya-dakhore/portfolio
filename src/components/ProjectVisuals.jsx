import React, { useState } from 'react'
import TuxCardMascot from './TuxCardMascot'

/* 01. TrueCheck-backend — Clean Score & Ingredient Strip */
function TrueCheckVisual() {
  const samples = [
    {
      name: 'Oat & Honey Granola',
      ean: '8901491101837',
      score: 78,
      items: [
        { label: 'Whole Oats', tag: 'Clean', ok: true },
        { label: 'Honey', tag: 'Moderate', ok: true },
        { label: 'Invert Syrup', tag: 'Added Sugar', ok: false }
      ]
    },
    {
      name: 'Sparkling Cola Zero',
      ean: '5449000131805',
      score: 41,
      items: [
        { label: 'Carbonated Water', tag: 'Clean', ok: true },
        { label: 'Aspartame', tag: 'Sweetener', ok: false },
        { label: 'Phosphoric Acid', tag: 'Acidifier', ok: false }
      ]
    },
    {
      name: 'Raw Almonds',
      ean: '8906010500412',
      score: 96,
      items: [
        { label: '100% Almonds', tag: 'Whole Food', ok: true },
        { label: 'Additives', tag: 'None', ok: true },
        { label: 'Preservatives', tag: 'None', ok: true }
      ]
    }
  ]

  const [idx, setIdx] = useState(0)
  const item = samples[idx]

  return (
    <div className="p-4 border space-y-3" style={{ backgroundColor: 'var(--canvas)', borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{item.name}</div>
          <div className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>EAN {item.ean}</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span
              className="text-2xl font-bold font-mono leading-none"
              style={{ color: item.score >= 75 ? '#10b981' : item.score >= 50 ? 'var(--cobalt)' : 'var(--orange)' }}
            >
              {item.score}
            </span>
            <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>/100</span>
          </div>
          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % samples.length)}
            className="px-2.5 py-1 font-mono text-[11px] border cursor-pointer hover:opacity-80 transition-opacity"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text)' }}
          >
            Next Scan ↻
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {item.items.map((ing) => (
          <div
            key={ing.label}
            className="px-3 py-2 border"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface)' }}
          >
            <div className="text-xs font-medium truncate" style={{ color: 'var(--text)' }}>{ing.label}</div>
            <div className="font-mono text-[10px] mt-0.5" style={{ color: ing.ok ? '#10b981' : 'var(--orange)' }}>
              {ing.tag}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 02. tux-pet-js — Tux runs freely across the entire card */
function TuxVisual({ containerRef }) {
  return (
    <>
      <TuxCardMascot containerRef={containerRef} />
      <div
        className="px-4 py-3 border flex flex-wrap items-center justify-between gap-2 font-mono text-xs"
        style={{ backgroundColor: 'var(--canvas)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        <span>Move cursor to chase · Click mascot to switch (Tux / Ferris / GNU / Gopher)</span>
        <span style={{ color: 'var(--orange)' }}>Interactive Sprite</span>
      </div>
    </>
  )
}

/* 03. enterprise-network-project — Packet Tracer Topology with Animated Packets */
function EnterpriseNetworkVisual() {
  const flows = [
    {
      id: 'staff',
      label: 'Staff → Branch-A',
      color: '#10b981',
      status: 'PERMITTED',
      path: 'M 210 122 L 210 42 L 75 90',
      dropAtEnd: false
    },
    {
      id: 'guest',
      label: 'Guest → Servers (ACL)',
      color: '#ef4444',
      status: 'DROPPED AT HQ-R1',
      path: 'M 210 122 L 210 46',
      dropAtEnd: true
    },
    {
      id: 'mgmt',
      label: 'Mgmt SSH → Branch-B',
      color: 'var(--cobalt)',
      status: 'SSH v2 ENCRYPTED',
      path: 'M 210 122 L 210 42 L 345 90',
      dropAtEnd: false
    }
  ]

  const [activeFlowId, setActiveFlowId] = useState('staff')
  const activeFlow = flows.find((f) => f.id === activeFlowId) || flows[0]

  return (
    <div className="p-3.5 border space-y-2.5" style={{ backgroundColor: 'var(--canvas)', borderColor: 'var(--border)' }}>
      {/* Packet Tracer Logical Workspace Canvas */}
      <div
        className="border relative overflow-hidden"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--surface)',
          backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
          backgroundSize: '14px 14px'
        }}
      >
        <svg viewBox="0 0 420 154" className="w-full h-auto block" aria-label="Cisco Packet Tracer logical topology">
          {/* Serial WAN Links (Packet Tracer Red) */}
          <line x1="210" y1="42" x2="75" y2="90" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="5 3" />
          <line x1="210" y1="42" x2="345" y2="90" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="5 3" />

          {/* Ethernet Trunk / Access Links (Packet Tracer Black/Slate with Green Link Lights) */}
          <line x1="210" y1="42" x2="210" y2="122" stroke="var(--text-muted)" strokeWidth="1.8" />
          <line x1="75" y1="90" x2="75" y2="128" stroke="var(--text-muted)" strokeWidth="1.5" />
          <line x1="345" y1="90" x2="345" y2="128" stroke="var(--text-muted)" strokeWidth="1.5" />

          {/* Link Status Triangles (Green Up) */}
          <polygon points="206,60 214,60 210,54" fill="#10b981" />
          <polygon points="206,104 214,104 210,110" fill="#10b981" />
          <circle cx="98" cy="82" r="2.5" fill="#10b981" />
          <circle cx="322" cy="82" r="2.5" fill="#10b981" />

          {/* Animated Packet Envelope */}
          <g key={activeFlow.id}>
            <animateMotion dur="2.1s" repeatCount="indefinite" path={activeFlow.path} />
            <rect x="-9" y="-6" width="18" height="12" rx="1.5" fill={activeFlow.color} stroke="#ffffff" strokeWidth="1" />
            <polyline points="-9,-6 0,1 9,-6" fill="none" stroke="#ffffff" strokeWidth="1" />
          </g>

          {/* Drop Indicator at HQ-R1 when Guest ACL triggers */}
          {activeFlow.dropAtEnd && (
            <g transform="translate(210, 56)">
              <circle r="7" fill="#ef4444" opacity="0.2">
                <animate attributeName="r" values="6;12;6" dur="2.1s" repeatCount="indefinite" />
              </circle>
              <text x="14" y="4" fill="#ef4444" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700">
                ACL DROP
              </text>
            </g>
          )}

          {/* HQ-R1 (Cisco Router Symbol) */}
          <g transform="translate(210, 36)">
            <circle r="15" fill="var(--cobalt)" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M -7 -3 L 7 -3 M 4 -6 L 7 -3 L 4 0 M 7 3 L -7 3 M -4 0 L -7 3 L -4 6" stroke="#ffffff" strokeWidth="1.3" fill="none" />
            <text x="0" y="-20" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">
              HQ-R1
            </text>
          </g>

          {/* BranchA-R1 (Cisco Router Symbol) */}
          <g transform="translate(75, 90)">
            <circle r="13" fill="var(--cobalt)" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M -6 -2.5 L 6 -2.5 M 3.5 -5 L 6 -2.5 L 3.5 0 M 6 2.5 L -6 2.5 M -3.5 0 L -6 2.5 L -3.5 5" stroke="#ffffff" strokeWidth="1.2" fill="none" />
            <text x="-18" y="3" textAnchor="end" fill="var(--text)" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600">
              BranchA-R1
            </text>
          </g>

          {/* BranchB-R1 (Cisco Router Symbol) */}
          <g transform="translate(345, 90)">
            <circle r="13" fill="var(--cobalt)" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M -6 -2.5 L 6 -2.5 M 3.5 -5 L 6 -2.5 L 3.5 0 M 6 2.5 L -6 2.5 M -3.5 0 L -6 2.5 L -3.5 5" stroke="#ffffff" strokeWidth="1.2" fill="none" />
            <text x="18" y="3" textAnchor="start" fill="var(--text)" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600">
              BranchB-R1
            </text>
          </g>

          {/* HQ-SW1 (Cisco Switch Symbol) */}
          <g transform="translate(210, 124)">
            <rect x="-20" y="-10" width="40" height="20" rx="2" fill="var(--orange)" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M -11 -3 L 11 -3 M 11 3 L -11 3" stroke="#ffffff" strokeWidth="1.3" />
            <text x="0" y="22" textAnchor="middle" fill="var(--text)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600">
              HQ-SW1 (VLAN 10·20·30·40·99)
            </text>
          </g>

          {/* BranchA-SW1 */}
          <g transform="translate(75, 130)">
            <rect x="-15" y="-8" width="30" height="16" rx="2" fill="var(--surface-raised)" stroke="var(--cobalt)" strokeWidth="1.3" />
            <text x="0" y="19" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">
              BranchA-SW1
            </text>
          </g>

          {/* BranchB-SW1 */}
          <g transform="translate(345, 130)">
            <rect x="-15" y="-8" width="30" height="16" rx="2" fill="var(--surface-raised)" stroke="var(--cobalt)" strokeWidth="1.3" />
            <text x="0" y="19" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">
              BranchB-SW1
            </text>
          </g>
        </svg>
      </div>

      {/* Simulation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {flows.map((f) => {
            const selected = f.id === activeFlowId
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFlowId(f.id)}
                className="px-2.5 py-1 font-mono text-[10.5px] border cursor-pointer transition-colors"
                style={{
                  borderColor: selected ? f.color : 'var(--border)',
                  backgroundColor: selected ? 'var(--surface)' : 'transparent',
                  color: selected ? f.color : 'var(--text-muted)'
                }}
              >
                {f.label}
              </button>
            )
          })}
        </div>
        <span className="font-mono text-[10.5px] font-semibold" style={{ color: activeFlow.color }}>
          {activeFlow.status}
        </span>
      </div>
    </div>
  )
}

/* 04. habitquest — Clean Interactive Habit & XP Card */
function HabitQuestVisual() {
  const [habits, setHabits] = useState([
    { id: 1, title: '45m Packet Tracer Lab', xp: 40, done: true },
    { id: 2, title: '2 HTB Academy Modules', xp: 60, done: false },
    { id: 3, title: 'Daily Git Commit', xp: 25, done: false }
  ])

  const totalXp = 620 + habits.reduce((s, h) => s + (h.done ? h.xp : 0), 0)
  const pct = Math.min(100, Math.round((totalXp / 800) * 100))

  const toggle = (id) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)))
  }

  return (
    <div className="p-4 border space-y-3" style={{ backgroundColor: 'var(--canvas)', borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="font-semibold" style={{ color: 'var(--orange)' }}>Level 12 · 14d Streak</span>
        <span style={{ color: 'var(--text-muted)' }}>{totalXp} / 800 XP</span>
      </div>

      <div className="h-2 w-full overflow-hidden" style={{ backgroundColor: 'var(--surface-raised)' }}>
        <div className="h-full transition-all duration-300" style={{ width: `${pct}%`, backgroundColor: 'var(--orange)' }} />
      </div>

      <div className="space-y-1.5">
        {habits.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => toggle(h.id)}
            className="w-full flex items-center justify-between px-3 py-2 border text-left font-mono text-xs cursor-pointer transition-colors"
            style={{
              borderColor: h.done ? 'var(--cobalt-border)' : 'var(--border-subtle)',
              backgroundColor: h.done ? 'var(--cobalt-dim)' : 'var(--surface)'
            }}
          >
            <span className={h.done ? 'line-through opacity-75' : ''} style={{ color: 'var(--text)' }}>
              [{h.done ? 'x' : ' '}] {h.title}
            </span>
            <span style={{ color: 'var(--orange)' }}>+{h.xp} XP</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* N. many more... — Clean Repository List */
function ArchiveTreeVisual() {
  const repos = [
    { name: 'zThread', lang: 'Java', desc: 'Linux-native event runtime for Java', url: 'https://github.com/aaditya-dakhore/zThread' },
    { name: 'CipherX', lang: 'Python', desc: 'Encryption & cryptographic utilities', url: 'https://github.com/aaditya-dakhore/CipherX' },
    { name: 'AtheleteX', lang: 'Python', desc: 'Performance tracking backend', url: 'https://github.com/aaditya-dakhore/AtheleteX' },
    { name: 'is-a-dev-register', lang: 'JS', desc: 'Subdomain registration config', url: 'https://github.com/aaditya-dakhore/is-a-dev-register' }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {repos.map((r) => (
        <a
          key={r.name}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 border hover:opacity-85 transition-opacity flex flex-col justify-between gap-1"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--canvas)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--text)' }}>{r.name}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--cobalt)' }}>{r.lang} ↗</span>
          </div>
          <span className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{r.desc}</span>
        </a>
      ))}
    </div>
  )
}

export function ProjectVisual({ project, cardRef }) {
  switch (project.num) {
    case '01':
      return <TrueCheckVisual />
    case '02':
      return <TuxVisual containerRef={cardRef} />
    case '03':
      return <EnterpriseNetworkVisual />
    case '04':
      return <HabitQuestVisual />
    default:
      return <ArchiveTreeVisual />
  }
}
