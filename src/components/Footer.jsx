import React from 'react'
import CipherReveal from './animations/CipherReveal'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="border-t py-12 w-full mt-20"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface-raised)'
      }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div style={{ color: 'var(--text-secondary)' }}>
          <CipherReveal
            text="Aaditya Dakhore"
            as="span"
            className="font-semibold"
            style={{ color: 'var(--text)' }}
            speed={25}
            trigger="view"
          />{' '}
          · 2025 · Engineered with React & WebGL
        </div>

        <div className="flex items-center gap-6">
          <span style={{ color: 'var(--text-muted)' }}>
            Concept 02 Constructivist
          </span>

          <button
            onClick={scrollToTop}
            className="hover:underline cursor-pointer transition-colors"
            style={{ color: 'var(--cobalt)' }}
          >
            [ Back to Top ↑ ]
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
