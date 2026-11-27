import React, { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { id: 'about', label: 'About', coord: '[01]' },
  { id: 'projects', label: 'Projects', coord: '[02]' },
  { id: 'lab', label: 'Lab', coord: '[03]' },
  { id: 'skills', label: 'Skills', coord: '[04]' },
  { id: 'contact', label: 'Contact', coord: '[05]' },
]

export function Nav({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'projects', 'lab', 'skills', 'contact']
    const observers = []

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observers.push(el)
      }
    })

    return () => {
      observers.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className="fixed top-6 left-1/2 -translate-x-1/2 z-nav w-[calc(100%-2rem)] max-w-fit"
        style={{ zIndex: 'var(--z-nav)' }}
      >
        <nav
          className="flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300"
          style={{
            backgroundColor: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--glass-shadow)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)'
          }}
        >
          {/* Brand Pixel Avatar */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center justify-center p-0.5 rounded-full transition-transform hover:scale-105 active:scale-95"
            aria-label="Aaditya Dakhore Home"
            title="Aaditya Dakhore"
          >
            <img
              src="/pixel_avatar_favicon.png"
              alt="Aaditya Dakhore"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border"
              style={{
                imageRendering: 'pixelated',
                borderColor: 'var(--cobalt)'
              }}
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: isActive ? 'var(--text)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--cobalt-dim)' : 'transparent',
                    border: isActive ? '1px solid var(--cobalt-border)' : '1px solid transparent'
                  }}
                >
                  <span
                    className="text-[10px] font-mono tracking-tight"
                    style={{ color: 'var(--cobalt)', opacity: isActive ? 1 : 0.75 }}
                  >
                    {item.coord}
                  </span>
                  <span>{item.label}</span>
                </a>
              )
            })}

            {/* Resume Link in Header — redirects to softcopy PDF */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95 ml-1 no-underline"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--orange)',
                backgroundColor: 'var(--orange-dim)',
                border: '1px solid rgba(249, 87, 56, 0.35)',
              }}
              aria-label="Open Resume Softcopy (PDF)"
              title="Open Resume Softcopy (PDF)"
            >
              <span className="text-[10px] font-mono tracking-tight" style={{ color: 'var(--orange)' }}>
                [CV]
              </span>
              <span>Resume</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </div>

          {/* Vertical Divider */}
          <div
            className="w-px h-5 mx-0.5"
            style={{ backgroundColor: 'var(--border)' }}
          />

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-all hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)'
            }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text)'
            }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-4 top-20 rounded-2xl p-4 shadow-2xl transition-all"
          style={{
            backgroundColor: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            zIndex: 'var(--z-nav)'
          }}
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                  style={{
                    color: isActive ? 'var(--text)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--cobalt-dim)' : 'transparent',
                    border: isActive ? '1px solid var(--cobalt-border)' : '1px solid transparent'
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    className="text-xs font-mono"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    {item.coord}
                  </span>
                </a>
              )
            })}

            {/* Mobile Resume Link — redirects to softcopy PDF */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer mt-1 no-underline"
              style={{
                color: 'var(--orange)',
                backgroundColor: 'var(--orange-dim)',
                border: '1px solid rgba(249, 87, 56, 0.35)',
              }}
            >
              <span>Resume</span>
              <span className="text-xs font-mono" style={{ color: 'var(--orange)' }}>
                [PDF] ↗
              </span>
            </a>
          </div>
        </div>
      )}
    </>
  )
}

export default Nav
