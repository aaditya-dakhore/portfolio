import React, { useEffect, useState, useRef, useCallback } from 'react'

export function Terminal({ onDone }) {
  const [lines, setLines] = useState([])
  const [currentPrompt, setCurrentPrompt] = useState('')
  const [isFadingOut, setIsFadingOut] = useState(false)
  const isDoneRef = useRef(false)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  const finish = useCallback(() => {
    if (isDoneRef.current) return
    isDoneRef.current = true
    try {
      sessionStorage.setItem('portfolio_intro_seen', 'true')
    } catch {
      // ignore
    }
    setIsFadingOut(true)
    setTimeout(() => {
      onDoneRef.current?.()
    }, 400)
  }, [])

  useEffect(() => {
    try {
      if (sessionStorage.getItem('portfolio_intro_seen') === 'true') {
        onDoneRef.current?.()
        return
      }
    } catch {
      // ignore
    }

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setLines([
        { cmd: 'whoami', out: 'aaditya-dakhore' },
        { cmd: 'cat about.txt', out: 'B.Tech CSE student. Building projects, learning security, figuring things out as I go.' },
        { cmd: 'ls ./projects/', out: 'tux-pet-js  TrueCheck-backend  habitquest  oddsHawk' },
        { cmd: './launch-portfolio.sh', out: '[OK] Initializing... ████████████████████' }
      ])
      const timer = setTimeout(() => {
        finish()
      }, 800)
      return () => clearTimeout(timer)
    }

    // Dismiss with Escape key
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finish()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    // Typewriter Sequence
    const steps = [
      {
        cmd: 'whoami',
        output: 'aaditya-dakhore',
        pauseAfter: 350
      },
      {
        cmd: 'cat about.txt',
        output: 'B.Tech CSE student. Building projects, learning security, figuring things out as I go.',
        pauseAfter: 450
      },
      {
        cmd: 'ls ./projects/',
        output: 'tux-pet-js  TrueCheck-backend  habitquest  oddsHawk',
        pauseAfter: 400
      },
      {
        cmd: './launch-portfolio.sh',
        output: '[OK] Initializing... ████████████████████',
        pauseAfter: 500
      }
    ]

    let cancelled = false

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

    const runSequence = async () => {
      await sleep(250)
      for (const step of steps) {
        if (cancelled) return

        // Type command
        let typed = ''
        for (let i = 0; i < step.cmd.length; i++) {
          if (cancelled) return
          typed += step.cmd[i]
          setCurrentPrompt(typed)
          await sleep(28 + Math.random() * 22)
        }

        await sleep(180)
        if (cancelled) return

        // Push completed line and clear prompt
        setLines(prev => [...prev, { cmd: step.cmd, out: step.output }])
        setCurrentPrompt('')
        await sleep(step.pauseAfter)
      }

      await sleep(350)
      if (!cancelled) {
        finish()
      }
    }

    runSequence()

    return () => {
      cancelled = true
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [finish])

  return (
    <div
      onClick={finish}
      className={`fixed inset-0 z-terminal flex items-center justify-center p-4 transition-opacity duration-400 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.72)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 'var(--z-terminal)'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-xl overflow-hidden shadow-2xl transition-all"
        style={{
          backgroundColor: 'var(--terminal-bg)',
          border: '1px solid var(--terminal-border)',
          fontFamily: 'var(--font-mono)'
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center justify-between px-4 py-3 select-none"
          style={{
            backgroundColor: 'var(--terminal-bar)',
            borderBottom: '1px solid var(--terminal-border)'
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/80 cursor-pointer" onClick={finish} title="Close" />
            <div className="w-3 h-3 rounded-full bg-amber-400/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
          </div>
          <span
            className="text-xs tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            bash — aaditya@portfolio:~
          </span>
          <button
            onClick={finish}
            className="text-xs px-2 py-0.5 rounded cursor-pointer transition-colors"
            style={{
              color: 'var(--text-muted)',
              border: '1px solid var(--terminal-border)'
            }}
          >
            [ESC] skip
          </button>
        </div>

        {/* Terminal Body */}
        <div
          className="p-5 text-sm leading-relaxed overflow-y-auto max-h-[70vh]"
          style={{ color: 'var(--terminal-text)' }}
        >
          {lines.map((item, index) => (
            <div key={index} className="mb-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold" style={{ color: 'var(--cobalt)' }}>
                  $
                </span>
                <span className="font-medium" style={{ color: 'var(--terminal-text)' }}>
                  {item.cmd}
                </span>
              </div>
              <div
                className="mt-1 pl-4 text-xs md:text-sm font-normal"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.out}
              </div>
            </div>
          ))}

          {/* Current active typing prompt */}
          <div className="flex items-center gap-2">
            <span className="font-semibold" style={{ color: 'var(--cobalt)' }}>
              $
            </span>
            <span style={{ color: 'var(--terminal-text)' }}>
              {currentPrompt}
            </span>
            <span
              className="inline-block w-2 h-4 terminal-blink"
              style={{ backgroundColor: 'var(--orange)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Terminal
