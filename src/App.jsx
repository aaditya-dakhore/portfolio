import React, { useState, useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Terminal from './components/Terminal'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Lab from './components/Lab'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PacmanRail from './components/PacmanRail'
import CursorGrid from './components/CursorGrid'
import gridConfig from './config/gridConfig'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [introSeen, setIntroSeen] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio_intro_seen') === 'true'
    } catch {
      return false
    }
  })

  // Global hotkey: press ~ or ` to toggle interactive terminal
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing inside an input or textarea
      const target = e.target
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return
      }

      if (e.key === '`' || e.key === '~') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const isDark = theme === 'dark'
  const currentGrid = isDark ? gridConfig.dark : gridConfig.light

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--text)] transition-colors duration-250 relative">
      {/* Initial Intro Terminal Modal (types once per session) */}
      {!introSeen && (
        <Terminal
          isOpen={true}
          onClose={() => setIntroSeen(true)}
          onToggleTheme={toggleTheme}
          initialMode="intro"
        />
      )}

      {/* Interactive Terminal Modal (Triggered by hotkey ~ or bottom button) */}
      {introSeen && terminalOpen && (
        <Terminal
          isOpen={true}
          onClose={() => setTerminalOpen(false)}
          onToggleTheme={toggleTheme}
          initialMode="interactive"
        />
      )}

      {/* Global Background Grid — consistent across the entire website */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        <CursorGrid
          cellSize={gridConfig.cellSize}
          color={currentGrid.color}
          gridColor={currentGrid.gridColor}
          gridOpacity={currentGrid.gridOpacity}
          maxOpacity={currentGrid.maxOpacity}
          fillOpacity={gridConfig.fillOpacity}
          radius={gridConfig.radius}
          holdTime={gridConfig.holdTime}
          fadeDuration={gridConfig.fadeDuration}
          spotlight={gridConfig.spotlight}
          clickPulse={gridConfig.clickPulse}
          pulseSpeed={gridConfig.pulseSpeed}
          lightMode={!isDark}
          edgeFade={0.0}
          intro={false}
          className="w-full h-full"
        />
      </div>

      {/* Foreground content stack */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Nav theme={theme} onToggleTheme={toggleTheme} />
        <PacmanRail />
        <main>
          <Hero theme={theme} />
          <About />
          <Projects />
          <Lab />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Terminal Quick Launcher [~] — Upper Right Corner, Increased Size */}
      <button
        type="button"
        onClick={() => setTerminalOpen(true)}
        className="fixed top-6 right-5 sm:right-8 z-40 inline-flex items-center gap-2.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-mono font-bold transition-all hover:scale-105 active:scale-95 shadow-xl backdrop-blur-md cursor-pointer"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1.5px solid var(--border)',
          color: 'var(--cobalt)',
        }}
        title="Toggle Interactive Terminal (Press ~)"
        aria-label="Toggle Interactive Terminal"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="tracking-wide">[&gt;_ CLI]</span>
        <span
          className="text-xs px-2 py-0.5 rounded font-mono font-bold"
          style={{
            backgroundColor: 'var(--surface-raised)',
            color: 'var(--text-muted)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          ~
        </span>
      </button>

      {/* Vercel Telemetry */}
      <Analytics />
      <SpeedInsights />
    </div>
  )
}
