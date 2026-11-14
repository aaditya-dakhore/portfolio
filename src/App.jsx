import React, { useState } from 'react'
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
  const [introSeen, setIntroSeen] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio_intro_seen') === 'true'
    } catch {
      return false
    }
  })

  const isDark = theme === 'dark'
  const currentGrid = isDark ? gridConfig.dark : gridConfig.light

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--text)] transition-colors duration-250 relative">
      {/* Intro Terminal Modal (types once per session, ESC/click to dismiss) */}
      {!introSeen && <Terminal onDone={() => setIntroSeen(true)} />}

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
    </div>
  )
}
