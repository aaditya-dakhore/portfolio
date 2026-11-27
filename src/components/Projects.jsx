import React, { useState, useEffect, useRef } from 'react'
import TuxCardMascot from './TuxCardMascot'

const PROJECTS = [
  {
    num: '01',
    title: 'TrueCheck-backend',
    category: 'Backend & AI Microservice',
    description: 'High-throughput barcode food ingredient analysis engine. Interfaces with OpenFoodFacts API, aggregates nutritional taxonomy, processes real-time LLM inference via Groq AI, and securely syncs metadata to Firebase.',
    tags: ['Python', 'Flask', 'Groq AI', 'Firebase', 'REST API', 'OpenFoodFacts'],
    github: 'https://github.com/rookie17/TrueCheck-backend',
    live: null
  },
  {
    num: '02',
    title: 'tux-pet-js',
    category: 'Interactive Desktop Mascot',
    description: 'Lightweight desktop mascot companion featuring Tux the Linux penguin, GNU, and Ferris. Extended fork of Neko.js with cursor-reactive velocity vectors, idle behavior loops, and physics-based boundary collision in JS/C++.',
    tags: ['JavaScript', 'C++', 'DOM Animation', 'Physics', 'Open Source'],
    github: 'https://github.com/aaditya-dakhore/tux-pet-js',
    live: 'https://aaditya-dakhore.github.io/tux-pet-js/'
  },
  {
    num: '03',
    title: 'Smart Food Shopping App',
    category: 'Android & IoT Security',
    description: 'Collaborative capstone system combining native Android mobile architecture with IoT hardware authentication for encrypted, tamper-evident parcel pickup and contactless locker unlocking.',
    tags: ['Android', 'Java', 'IoT', 'Hardware Auth', 'Firebase', 'REST'],
    github: null,
    live: null
  },
  {
    num: '04',
    title: 'habitquest',
    category: 'Gamified Android Application',
    description: 'Role-playing game productivity engine that converts real-world habits into XP, equipment upgrades, and boss encounters. Designed with offline SQLite persistence and custom Android UI/XML components.',
    tags: ['Android', 'Java/XML', 'SQLite', 'Game Mechanics', 'Material UI'],
    github: null,
    live: null
  },
  {
    num: 'N',
    title: 'many more...',
    category: 'Archive & Lab',
    description: 'Continuous experiments, security tools, automation scripts, and learning repositories built across my journey.',
    tags: ['Open Source', 'Security Scripts', 'Automation', 'GitHub'],
    github: 'https://github.com/aaditya-dakhore?tab=repositories',
    live: null
  }
]

export function Projects() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  const tuxCardRef = useRef(null)
  const mobileTuxCardRef = useRef(null)
  const [scrollFraction, setScrollFraction] = useState(0)
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false)

  useEffect(() => {
    const checkMode = () => {
      const isMobile = window.innerWidth < 768
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setIsMobileOrReduced(isMobile || prefersReduced)
    }

    checkMode()
    window.addEventListener('resize', checkMode)
    return () => window.removeEventListener('resize', checkMode)
  }, [])

  useEffect(() => {
    if (isMobileOrReduced) return

    let animationFrameId
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight
      if (totalScrollable <= 0) return

      const progress = -rect.top / totalScrollable
      const clamped = Math.max(0, Math.min(1, progress))
      setScrollFraction(clamped)
    }

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = requestAnimationFrame(handleScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobileOrReduced])

  // Current project index for indicator (0 to 3)
  const activeIndex = Math.min(
    Math.floor(scrollFraction * PROJECTS.length),
    PROJECTS.length - 1
  )

  // Mobile / Reduced motion layout: standard responsive stack
  if (isMobileOrReduced) {
    return (
      <section id="projects" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs tracking-widest uppercase font-semibold" style={{ color: 'var(--cobalt)' }}>
            [02] · PROJECTS
          </span>
          <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-12" style={{ fontFamily: 'var(--font-display)' }}>
          Works
        </h2>

        <div className="space-y-6">
          {PROJECTS.map((project) => {
            const isTux = project.title === 'tux-pet-js'
            return (
              <div
                key={project.num}
                ref={isTux ? mobileTuxCardRef : null}
                className="p-6 rounded-2xl construct-card relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)'
                }}
              >
                {/* Mobile Tux Mascot if tux-pet-js */}
                {isTux && <TuxCardMascot containerRef={mobileTuxCardRef} />}
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-black" style={{ fontFamily: 'var(--font-display)', color: 'var(--cobalt)' }}>
                  {project.num}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--surface-raised)', color: 'var(--text-muted)' }}>
                  {project.category}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed mb-6 font-normal" style={{ color: 'var(--text-secondary)' }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2 py-1 rounded"
                    style={{
                      backgroundColor: 'var(--surface-raised)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-medium hover:underline"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    <span>{project.num === 'N' ? 'Explore All Repositories' : 'View GitHub'}</span>
                    <span>↗</span>
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-medium hover:underline ml-4"
                    style={{ color: 'var(--orange)' }}
                  >
                    <span>Live Demo</span>
                    <span>↗</span>
                  </a>
                )}
              </div>
            </div>
          )
        })}
        </div>
        </div>
      </section>
    )
  }

  // Desktop Horizontal Sticky Scroll
  // Outer container height = 100vh * (4 cards + 1) = 500vh
  const totalCards = PROJECTS.length
  // Track movement: each card is 520px wide + 32px gap
  const cardWidth = 540
  const cardGap = 32
  const totalTrackWidth = (cardWidth + cardGap) * totalCards
  // Translate from 0 to -(totalTrackWidth - windowWidth + padding)
  const maxShift = Math.max(0, totalTrackWidth - 600)
  const currentTranslateX = -scrollFraction * maxShift

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${(totalCards + 1) * 100}vh` }}
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-12 px-6 sm:px-8 lg:px-12 max-w-[1400px] mx-auto"
      >
        {/* Sticky Header with Counter */}
        <div className="w-full flex items-end justify-between border-b pb-6" style={{ borderColor: 'var(--border)' }}>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs tracking-widest uppercase font-semibold" style={{ color: 'var(--cobalt)' }}>
                [02] · PROJECTS
              </span>
              <div className="h-px w-12" style={{ backgroundColor: 'var(--border)' }} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Works
            </h2>
          </div>

          {/* Dynamic Counter */}
          <div className="text-right font-mono">
            <span className="text-2xl font-bold" style={{ color: 'var(--cobalt)' }}>
              {PROJECTS[activeIndex].num}
            </span>
            <span className="text-base text-gray-400"> /N</span>
            <div className="text-[10px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Horizontal Archive
            </div>
          </div>
        </div>

        {/* Horizontal Track Area */}
        <div className="w-full my-auto overflow-hidden py-4">
          <div
            ref={trackRef}
            className="flex items-center gap-8 transition-transform duration-100 ease-out will-change-transform"
            style={{
              transform: `translate3d(${currentTranslateX}px, 0, 0)`
            }}
          >
            {PROJECTS.map((project, idx) => {
              const isCurrent = idx === activeIndex
              const isTux = project.title === 'tux-pet-js'
              return (
                <div
                  key={project.num}
                  ref={isTux ? tuxCardRef : null}
                  className="rounded-2xl p-8 flex flex-col justify-between flex-shrink-0 transition-all duration-300 construct-card relative overflow-hidden"
                  style={{
                    width: `${cardWidth}px`,
                    minHeight: '380px',
                    backgroundColor: 'var(--surface)',
                    border: `1px solid ${isCurrent ? 'var(--cobalt-border)' : 'var(--border)'}`,
                    boxShadow: isCurrent ? '0 16px 40px rgba(0,0,0,0.08)' : 'none'
                  }}
                >
                  {/* Interactive Tux Mascot bounded inside this card */}
                  {isTux && <TuxCardMascot containerRef={tuxCardRef} />}

                  {/* Top line accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                    style={{
                      backgroundColor: isCurrent ? 'var(--cobalt)' : 'transparent'
                    }}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="text-3xl font-black"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: isCurrent ? 'var(--cobalt)' : 'var(--text-muted)'
                        }}
                      >
                        {project.num}
                      </span>
                      <span
                        className="text-xs font-mono px-2.5 py-1 rounded"
                        style={{
                          backgroundColor: 'var(--surface-raised)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className="text-2xl font-bold mb-4"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="text-sm leading-relaxed font-normal"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--surface-raised)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium hover:underline"
                          style={{ color: 'var(--cobalt)' }}
                        >
                          <span>{project.num === 'N' ? 'Explore All Repositories' : 'View GitHub'}</span>
                          <span>↗</span>
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium hover:underline"
                          style={{ color: 'var(--orange)' }}
                        >
                          <span>Live Deployment</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Progress bar along bottom of sticky view */}
        <div className="w-full">
          <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
            <div
              className="h-full rounded-full transition-all duration-75"
              style={{
                width: `${scrollFraction * 100}%`,
                backgroundColor: 'var(--cobalt)'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
