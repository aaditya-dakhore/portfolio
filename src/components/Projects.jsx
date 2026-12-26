import React, { useState, useEffect, useRef } from 'react'
import { PROJECTS_DATA } from '../config/projectsData'
import { ProjectVisual } from './ProjectVisuals'
import ScrollStack, { ScrollStackItem } from './animations/ScrollStack'
import CipherReveal from './animations/CipherReveal'

function ProjectTags({ tags }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-block px-2 py-0.5 font-mono text-[10px] tracking-[0.08em]"
          style={{
            backgroundColor: 'var(--cobalt-dim)',
            color: 'var(--cobalt)',
            border: '1px solid var(--cobalt-border)'
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function ProjectLinks({ project }) {
  return (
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
  )
}

export function Projects() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false)
  const stackRef = useRef(null)
  const tuxCardRef = useRef(null)
  const mobileTuxCardRef = useRef(null)
  const indexItemRefs = useRef([])

  useEffect(() => {
    const checkMode = () => {
      const isSmall = window.innerWidth < 1024
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setIsMobileOrReduced(isSmall || prefersReduced)
    }

    checkMode()
    window.addEventListener('resize', checkMode)
    return () => window.removeEventListener('resize', checkMode)
  }, [])

  useEffect(() => {
    if (isMobileOrReduced) return
    const el = indexItemRefs.current[activeIdx]
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [activeIdx, isMobileOrReduced])

  const handleSelectProject = (idx) => {
    setActiveIdx(idx)
    stackRef.current?.scrollToIndex(idx)
  }

  // Mobile / Reduced Motion layout: stacked cards with full interactive visuals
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
            {PROJECTS_DATA.map((project) => {
              const isTux = project.num === '02'
              const accent = project.accent === 'orange' ? 'var(--orange)' : 'var(--cobalt)'
              return (
                <article
                  key={project.num}
                  ref={isTux ? mobileTuxCardRef : null}
                  className="p-6 sm:p-8 construct-card relative overflow-hidden flex flex-col justify-between gap-6"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)'
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: accent }} />

                  <div className="space-y-4 relative z-10">
                    <div
                      className="font-mono text-[10.5px] uppercase tracking-[0.15em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.num} · {project.category}
                    </div>

                    <div
                      className="text-3xl sm:text-4xl font-normal tracking-[0.01em] uppercase leading-none"
                      style={{ fontFamily: 'var(--font-headline)', color: 'var(--text)' }}
                    >
                      {project.title}
                    </div>

                    <p
                      className="text-[15px] leading-[1.65] font-normal"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>

                    <ProjectVisual project={project} cardRef={mobileTuxCardRef} />
                  </div>

                  <div
                    className="pt-4 border-t flex flex-wrap items-center justify-between gap-4 relative z-10"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <ProjectTags tags={project.tags} />
                    <ProjectLinks project={project} />
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  // Desktop Split-Screen + Window-Driven ScrollStack
  return (
    <section id="projects" className="py-24 border-t w-full" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Sticky, Clickable & Auto-Synced Project Index */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-5">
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
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  Works
                </h2>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--cobalt)' }}>{PROJECTS_DATA[activeIdx]?.num}</strong> /N
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 max-h-[65vh] overflow-y-auto pr-1">
              {PROJECTS_DATA.map((p, idx) => {
                const selected = idx === activeIdx
                const accent = p.accent === 'orange' ? 'var(--orange)' : 'var(--cobalt)'
                return (
                  <button
                    key={p.num}
                    ref={(el) => {
                      indexItemRefs.current[idx] = el
                    }}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleSelectProject(idx)}
                    className="text-left p-4 border transition-all cursor-pointer relative"
                    style={{
                      backgroundColor: selected ? 'var(--surface)' : 'transparent',
                      borderColor: selected ? accent : 'var(--border)',
                      opacity: selected ? 1 : 0.65,
                      transform: selected ? 'translateX(4px)' : 'none'
                    }}
                  >
                    {selected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: accent }} />
                    )}
                    <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: accent }}>
                      {p.num} · {p.category}
                    </div>
                    <div
                      className="text-2xl uppercase mt-1 leading-none"
                      style={{ fontFamily: 'var(--font-headline)', color: 'var(--text)' }}
                    >
                      {p.title}
                    </div>
                  </button>
                )
              })}
            </div>
          </aside>

          {/* RIGHT: Window-Driven ScrollStack */}
          <div className="lg:col-span-8 relative">
            <ScrollStack
              ref={stackRef}
              useWindowScroll={true}
              itemDistance={140}
              itemStackDistance={22}
              stackPosition="12%"
              itemScale={0.04}
              baseScale={0.86}
              dimAmount={0.18}
              holdDistance={220}
              smoothScroll={true}
              snap={true}
              onActiveChange={setActiveIdx}
            >
              {PROJECTS_DATA.map((project) => {
                const isTux = project.num === '02'
                const accent = project.accent === 'orange' ? 'var(--orange)' : 'var(--cobalt)'
                return (
                  <ScrollStackItem
                    key={project.num}
                    ref={isTux ? tuxCardRef : null}
                    itemClassName="flex flex-col justify-between gap-6 relative overflow-hidden construct-card"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)'
                    }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: accent }} />

                    <div className="space-y-4 relative z-10">
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.15em]" style={{ color: 'var(--text-muted)' }}>
                        {project.num} · {project.category}
                      </div>

                      <h3
                        className="text-3xl sm:text-4xl uppercase leading-none"
                        style={{ fontFamily: 'var(--font-headline)', color: 'var(--text)' }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-sm leading-relaxed max-w-2xl"
                        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                      >
                        {project.description}
                      </p>

                      <ProjectVisual project={project} cardRef={tuxCardRef} />
                    </div>

                    <div
                      className="pt-4 border-t flex flex-wrap items-center justify-between gap-4 relative z-10"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <ProjectTags tags={project.tags} />
                      <ProjectLinks project={project} />
                    </div>
                  </ScrollStackItem>
                )
              })}
            </ScrollStack>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
