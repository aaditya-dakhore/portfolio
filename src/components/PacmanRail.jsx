import React, { useEffect, useRef, useState, useCallback } from 'react'

const SECTIONS = [
  { id: 'hero',     label: 'Hero' },
  { id: 'about',    label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab',      label: 'Lab' },
  { id: 'skills',   label: 'Skills' },
  { id: 'contact',  label: 'Contact' },
]

export function PacmanRail() {
  const [scrollProgress, setScrollProgress] = useState(0) // 0 to SECTIONS.length - 1
  const [scrollDir, setScrollDir] = useState('down')
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const lastScrollY = useRef(0)
  const isReduced = useRef(false)

  // Measure reduced motion
  useEffect(() => {
    isReduced.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  }, [])

  // Calculate current section and fractional progress based on real DOM section positions
  const updatePosition = useCallback(() => {
    const scrollY = window.scrollY
    const vh = window.innerHeight

    // Track scroll direction
    if (Math.abs(scrollY - lastScrollY.current) > 3) {
      setScrollDir(scrollY > lastScrollY.current ? 'down' : 'up')
      lastScrollY.current = scrollY
    }

    // Trigger point is around 35% from the top of the viewport
    const triggerY = scrollY + vh * 0.35

    const offsets = SECTIONS.map(sec => {
      const el = document.getElementById(sec.id)
      if (!el) return 0
      return el.getBoundingClientRect().top + scrollY
    })

    // Find fractional index between 0 and SECTIONS.length - 1
    let frac = 0
    const lastIdx = offsets.length - 1

    for (let i = 0; i < lastIdx; i++) {
      if (triggerY >= offsets[i] && triggerY < offsets[i + 1]) {
        const span = Math.max(1, offsets[i + 1] - offsets[i])
        frac = i + (triggerY - offsets[i]) / span
        break
      } else if (i === lastIdx - 1 && triggerY >= offsets[lastIdx]) {
        frac = lastIdx
      }
    }

    // Clamp
    frac = Math.max(0, Math.min(lastIdx, frac))
    setScrollProgress(frac)
  }, [])

  useEffect(() => {
    updatePosition()
    window.addEventListener('scroll', updatePosition, { passive: true })
    window.addEventListener('resize', updatePosition, { passive: true })
    return () => {
      window.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)
    }
  }, [updatePosition])

  // Scroll to section
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: isReduced.current ? 'auto' : 'smooth' })
    }
  }

  // Clicking Pac-Man advances to next section, or back to top if at end
  const handlePacmanClick = () => {
    const nextIdx = (Math.floor(scrollProgress + 0.15) + 1) % SECTIONS.length
    scrollToSection(SECTIONS[nextIdx].id)
  }

  const TRACK_HEIGHT = 280 // px
  const PACMAN_SIZE = 26   // px
  const PELLET_COUNT = SECTIONS.length
  const step = TRACK_HEIGHT / (PELLET_COUNT - 1)

  // Current Y position of Pacman on the rail
  const pacmanY = scrollProgress * step

  return (
    <nav
      id="section-nav"
      aria-label="Section Navigation"
      className="hidden min-[900px]:flex flex-col items-center fixed select-none pointer-events-auto"
      style={{
        right: '24px',
        top: '50%',
        transform: 'translateY(-50%)',
        height: `${TRACK_HEIGHT}px`,
        width: '40px',
        zIndex: 'var(--z-rail)',
      }}
    >
      {/* Background Rail Track Line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] rounded-full pointer-events-none"
        style={{
          height: `${TRACK_HEIGHT}px`,
          backgroundColor: 'var(--rail-track)',
        }}
      >
        {/* Filled active track segment */}
        <div
          className="w-full rounded-full transition-all duration-75"
          style={{
            height: `${pacmanY}px`,
            backgroundColor: 'var(--rail-fill)',
          }}
        />
      </div>

      {/* Food Pellets / Section Dots */}
      <ol className="relative w-full h-full m-0 p-0 list-none">
        {SECTIONS.map((sec, idx) => {
          const pelletY = idx * step
          // Eaten if Pac-Man is at or past this pellet (with small threshold)
          const isEaten = scrollProgress >= idx - 0.08
          const isCurrent = Math.abs(scrollProgress - idx) < 0.35
          const isHovered = hoveredIndex === idx

          return (
            <li
              key={sec.id}
              style={{
                position: 'absolute',
                top: `${pelletY}px`,
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              <button
                type="button"
                onClick={() => scrollToSection(sec.id)}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                aria-label={`Jump to ${sec.label}`}
                className="relative flex items-center justify-center p-2 rounded-full cursor-pointer focus:outline-none group"
                style={{ width: '32px', height: '32px', background: 'none', border: 'none' }}
              >
                {/* Hover / Active Section Label Tooltip */}
                <span
                  className="absolute right-9 font-mono text-[10px] tracking-widest uppercase px-2 py-1 rounded shadow-md whitespace-nowrap pointer-events-none transition-all duration-200"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: isCurrent ? 'var(--cobalt)' : 'var(--text-secondary)',
                    border: `1px solid ${isCurrent ? 'var(--cobalt-border)' : 'var(--border)'}`,
                    opacity: isHovered || isCurrent ? 1 : 0,
                    transform: isHovered || isCurrent ? 'translateX(0)' : 'translateX(6px)',
                  }}
                >
                  {sec.label}
                </span>

                {/* Food Pellet Dot (Smooth vector dot, not pixelated) */}
                <div
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: isCurrent ? '10px' : '7px',
                    height: isCurrent ? '10px' : '7px',
                    backgroundColor: isCurrent ? 'var(--cobalt)' : 'var(--text-muted)',
                    opacity: isEaten ? 0 : 1,
                    transform: isEaten
                      ? 'scale(0)'
                      : isHovered
                      ? 'scale(1.5)'
                      : 'scale(1)',
                    boxShadow: isCurrent
                      ? '0 0 8px var(--cobalt)'
                      : 'none',
                  }}
                />
              </button>
            </li>
          )
        })}
      </ol>

      {/* Smooth Pac-Man Character (Follows scroll, eats pellets, faces travel direction) */}
      <button
        type="button"
        onClick={handlePacmanClick}
        aria-label="Next section"
        title="Next section"
        className="absolute left-1/2 -translate-x-1/2 cursor-pointer focus:outline-none flex items-center justify-center transition-transform duration-75 ease-out group"
        style={{
          top: `${pacmanY}px`,
          marginTop: `-${PACMAN_SIZE / 2}px`,
          width: `${PACMAN_SIZE}px`,
          height: `${PACMAN_SIZE}px`,
          background: 'none',
          border: 'none',
          padding: 0,
          zIndex: 4,
        }}
      >
        {/* Rotation container: 90deg (down) or 270deg (up) */}
        <div
          className="w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `rotate(${scrollDir === 'down' ? '90deg' : '270deg'})`,
          }}
        >
          {/* Smooth vector Pac-Man SVG with animated chomp jaws */}
          <svg
            width={PACMAN_SIZE}
            height={PACMAN_SIZE}
            viewBox="0 0 24 24"
            className="overflow-visible"
            style={{ fill: 'var(--pacman-fill)' }}
          >
            {/* Top Jaw */}
            <path
              className="pacman-jaw-top"
              d="M 12 12 L 23.5 12 A 11.5 11.5 0 0 0 0.5 12 Z"
            />
            {/* Bottom Jaw */}
            <path
              className="pacman-jaw-bottom"
              d="M 12 12 L 0.5 12 A 11.5 11.5 0 0 0 23.5 12 Z"
            />
            {/* Eye (Sleek cutout in top jaw) */}
            <circle
              cx="12"
              cy="6"
              r="1.8"
              style={{ fill: 'var(--canvas)' }}
            />
          </svg>
        </div>
      </button>
    </nav>
  )
}

export default PacmanRail
