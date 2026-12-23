import React, { useState, useEffect, useRef } from 'react'
import TuxCardMascot from './TuxCardMascot'
import CipherReveal from './animations/CipherReveal'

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
    title: 'enterprise-network-project',
    category: 'Network Architecture & Security',
    description: 'Segmented multi-branch enterprise network (HQ + 2 branches, ~100 users) built in Cisco Packet Tracer. Configured 5 VLANs with router-on-a-stick, VLSM IPv4/IPv6 addressing, static/default routing, DHCP, SSH-only hardened access, port security, and extended ACLs.',
    tags: ['Cisco Packet Tracer', 'VLANs', 'VLSM', 'IPv4/IPv6', 'Extended ACLs', 'SSH', 'Port Security'],
    github: 'https://github.com/aaditya-dakhore/enterprise-network-project',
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

  // Current project index for indicator (0 to 4)
  const activeIndex = Math.min(
    Math.floor(scrollFraction * PROJECTS.length),
    PROJECTS.length - 1
  )

  // Mobile / Reduced motion layout: Concept 02 card typography stack
  if (isMobileOrReduced) {
    return (
      <section id="projects" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 mb-3">
            <CipherReveal
              text="[02] · PROJECTS"
              as="span"
              className="font-mono text-xs tracking-widest uppercase font-semibold"
              style={{ color: 'var(--cobalt)' }}
              speed={28}
              trigger="view"
            />
            <div className="h-px flex-1 max-w-[80px]" style={{ backgroundColor: 'var(--border)' }} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-12" style={{ fontFamily: 'var(--font-display)' }}>
            Works
          </h2>

          <div className="space-y-8">
            {PROJECTS.map((project, idx) => {
              const isTux = project.title === 'tux-pet-js'
              const accentColor = idx % 2 === 0 ? 'var(--cobalt)' : 'var(--orange)'
              return (
                <article
                  key={project.num}
                  ref={isTux ? mobileTuxCardRef : null}
                  className="p-8 construct-card relative overflow-hidden flex flex-col justify-between transition-all"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)'
                  }}
                >
                  {/* Concept 02 4px Top Accent Bar (alternating cobalt / orange) */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ backgroundColor: accentColor }}
                  />

                  {/* Mobile Tux Mascot if tux-pet-js */}
                  {isTux && <TuxCardMascot containerRef={mobileTuxCardRef} />}

                  <div>
                    {/* project-id typography */}
                    <div
                      className="font-mono text-[10.5px] uppercase tracking-[0.15em] mb-4"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      [PROJECT_{project.num}] · {project.category}
                    </div>

                    {/* project-name typography: Anton headline */}
                    <div
                      className="text-3xl sm:text-4xl font-normal tracking-[0.01em] uppercase leading-none mb-3"
                      style={{ fontFamily: 'var(--font-headline)', color: 'var(--text)' }}
                    >
                      {project.title}
                    </div>

                    {/* project-desc typography: Space Grotesk */}
                    <p
                      className="text-[15px] leading-[1.65] font-normal mb-6"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* project-tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2.5 py-1 font-mono text-[10.5px] tracking-[0.08em]"
                          style={{
                            backgroundColor: 'var(--cobalt-dim)',
                            color: 'var(--cobalt)',
                            border: '1px solid rgba(29, 78, 216, 0.15)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* project-link */}
                    <div className="flex items-center gap-5 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] uppercase pb-0.5 border-b hover:opacity-80 transition-opacity"
                          style={{ color: 'var(--cobalt)', borderColor: 'var(--cobalt)' }}
                        >
                          <span>{project.num === 'N' ? 'Explore All Repositories' : 'View on GitHub'}</span>
                          <span>→</span>
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] uppercase pb-0.5 border-b hover:opacity-80 transition-opacity"
                          style={{ color: 'var(--orange)', borderColor: 'var(--orange)' }}
                        >
                          <span>Live Demo</span>
                          <span>→</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  // Desktop Horizontal Sticky Scroll — Exact Concept 02 Geometry & Typography
  const totalCards = PROJECTS.length
  // Concept 02 card width = 380px, gap = 32px (2rem)
  const cardWidth = 380
  const cardGap = 32
  const totalTrackWidth = (cardWidth + cardGap) * totalCards
  // Translate from 0 across total travel
  const maxShift = Math.max(0, totalTrackWidth - 550)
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
              <CipherReveal
                text="[02] · PROJECTS"
                as="span"
                className="font-mono text-xs tracking-widest uppercase font-semibold"
                style={{ color: 'var(--cobalt)' }}
                speed={28}
                trigger="view"
              />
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
        <div className="w-full my-auto overflow-hidden py-6">
          <div
            ref={trackRef}
            className="flex items-stretch gap-8 transition-transform duration-100 ease-out will-change-transform"
            style={{
              transform: `translate3d(${currentTranslateX}px, 0, 0)`
            }}
          >
            {PROJECTS.map((project, idx) => {
              const isCurrent = idx === activeIndex
              const isTux = project.title === 'tux-pet-js'
              const accentColor = idx % 2 === 0 ? 'var(--cobalt)' : 'var(--orange)'
              return (
                <article
                  key={project.num}
                  ref={isTux ? tuxCardRef : null}
                  className="p-8 flex flex-col justify-between flex-shrink-0 transition-all duration-300 construct-card relative overflow-hidden"
                  style={{
                    width: `${cardWidth}px`,
                    minHeight: '440px',
                    backgroundColor: 'var(--surface)',
                    border: `1px solid ${isCurrent ? 'var(--cobalt-border)' : 'var(--border)'}`,
                    boxShadow: isCurrent ? '0 12px 36px rgba(29, 78, 216, 0.12)' : '0 4px 16px rgba(0,0,0,0.03)',
                    transform: isCurrent ? 'translateY(-4px)' : 'none'
                  }}
                >
                  {/* Concept 02 4px Top Accent Bar (alternating cobalt / orange) */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                    style={{ backgroundColor: accentColor }}
                  />

                  {/* Interactive Tux Mascot bounded inside this card */}
                  {isTux && <TuxCardMascot containerRef={tuxCardRef} />}

                  <div>
                    {/* project-id typography */}
                    <div
                      className="font-mono text-[10.5px] uppercase tracking-[0.15em] mb-4"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      [PROJECT_{project.num}] · {project.category}
                    </div>

                    {/* project-name typography: Anton headline */}
                    <div
                      className="text-4xl font-normal tracking-[0.01em] uppercase leading-none mb-3"
                      style={{ fontFamily: 'var(--font-headline)', color: 'var(--text)' }}
                    >
                      {project.title}
                    </div>

                    {/* project-desc typography: Space Grotesk */}
                    <p
                      className="text-[15px] leading-[1.65] font-normal mb-6"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-auto border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    {/* project-tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2.5 py-1 font-mono text-[10.5px] tracking-[0.08em]"
                          style={{
                            backgroundColor: 'var(--cobalt-dim)',
                            color: 'var(--cobalt)',
                            border: '1px solid rgba(29, 78, 216, 0.15)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* project-link */}
                    <div className="flex items-center gap-5">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] uppercase pb-0.5 border-b hover:opacity-80 transition-opacity"
                          style={{ color: 'var(--cobalt)', borderColor: 'var(--cobalt)' }}
                        >
                          <span>{project.num === 'N' ? 'Explore All Repositories' : 'View on GitHub'}</span>
                          <span>→</span>
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] uppercase pb-0.5 border-b hover:opacity-80 transition-opacity"
                          style={{ color: 'var(--orange)', borderColor: 'var(--orange)' }}
                        >
                          <span>Live Demo</span>
                          <span>→</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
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
