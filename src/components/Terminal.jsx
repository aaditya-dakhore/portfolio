import React, { useEffect, useState, useRef, useCallback } from 'react'

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'projects',
  'skills',
  'resume',
  'contact',
  'theme',
  'clear',
  'exit'
]

export function Terminal({ isOpen = true, onClose, onToggleTheme, initialMode = 'intro' }) {
  const [lines, setLines] = useState([])
  const [currentPrompt, setCurrentPrompt] = useState('')
  const [userInput, setUserInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [isInteractive, setIsInteractive] = useState(initialMode === 'interactive')
  const [isFadingOut, setIsFadingOut] = useState(false)
  const inputRef = useRef(null)
  const terminalBodyRef = useRef(null)
  const isDoneRef = useRef(false)
  const closeTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  const finish = useCallback(() => {
    if (isDoneRef.current) return
    isDoneRef.current = true
    try {
      sessionStorage.setItem('portfolio_intro_seen', 'true')
    } catch {
      // ignore
    }
    setIsFadingOut(true)
    closeTimerRef.current = setTimeout(() => {
      onClose?.()
    }, 300)
  }, [onClose])

  // Scroll to bottom on lines change
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight
    }
  }, [lines, currentPrompt])

  // Lock body scroll while terminal modal is open
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  // Auto focus input when in interactive mode
  useEffect(() => {
    if (isInteractive && isOpen) {
      inputRef.current?.focus()
    }
  }, [isInteractive, isOpen])

  // Run intro sequence if in intro mode
  useEffect(() => {
    if (initialMode === 'interactive') {
      setIsInteractive(true)
      setLines([
        { cmd: 'system --status', out: 'Terminal ready. Type "help" for available commands.' }
      ])
      return
    }

    try {
      if (sessionStorage.getItem('portfolio_intro_seen') === 'true') {
        finish()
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
        { cmd: 'ls ./projects/', out: 'tux-pet-js  TrueCheck-backend  enterprise-network-project  habitquest' },
        { cmd: './launch-portfolio.sh', out: '[OK] Initializing... ████████████████████' }
      ])
      const timer = setTimeout(() => {
        finish()
      }, 700)
      return () => clearTimeout(timer)
    }

    // Typewriter Sequence
    const steps = [
      { cmd: 'whoami', output: 'aaditya-dakhore', pauseAfter: 280 },
      { cmd: 'cat about.txt', output: 'B.Tech CSE student. Systems programming, security, and open-source.', pauseAfter: 350 },
      { cmd: 'ls ./projects/', output: 'tux-pet-js  TrueCheck-backend  enterprise-network-project  habitquest', pauseAfter: 300 },
      { cmd: './launch-portfolio.sh', output: '[OK] Initializing Portfolio... ████████████████████', pauseAfter: 450 }
    ]

    let cancelled = false
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

    const runSequence = async () => {
      await sleep(200)
      for (const step of steps) {
        if (cancelled) return

        let typed = ''
        for (let i = 0; i < step.cmd.length; i++) {
          if (cancelled) return
          typed += step.cmd[i]
          setCurrentPrompt(typed)
          await sleep(24 + Math.random() * 20)
        }

        await sleep(150)
        if (cancelled) return

        setLines(prev => [...prev, { cmd: step.cmd, out: step.output }])
        setCurrentPrompt('')
        await sleep(step.pauseAfter)
      }

      await sleep(250)
      if (!cancelled) {
        finish()
      }
    }

    runSequence()

    return () => {
      cancelled = true
    }
  }, [finish, initialMode])

  // Keydown listener for Escape to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') {
        finish()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [finish, isOpen])

  const executeCommand = (cmdText) => {
    const trimmed = cmdText.trim()
    if (!trimmed) return

    setHistory((prev) => [...prev, trimmed])
    setHistoryIndex(-1)

    const parts = trimmed.split(' ')
    const cmd = parts[0].toLowerCase()

    let output = ''

    switch (cmd) {
      case 'help':
        output = `Available Commands:
  whoami     - Display operator credentials
  about      - Bio and focus areas
  projects   - List featured systems & repositories
  skills     - Technical matrix & tools
  resume     - Open softcopy PDF in new tab
  contact    - Communication endpoints
  theme      - Toggle light/dark interface
  clear      - Clear terminal screen
  exit       - Close terminal window`
        break

      case 'whoami':
        output = 'Aaditya Dakhore — B.Tech CSE (TMU \'27) · Systems & Security Builder · Nagpur, India'
        break

      case 'about':
        output = 'B.Tech CSE student focused on backend APIs (Python/Flask), Linux administration, and network security labs.'
        break

      case 'projects':
      case 'ls':
        output = `Featured Works:
  [01] TrueCheck-backend    - Python/Flask/Groq AI food analysis engine
  [02] tux-pet-js           - Desktop companion mascot in JS/C++ (with active card physics)
  [03] enterprise-network-project - Multi-branch Cisco Packet Tracer network with VLANs & ACLs
  [04] habitquest           - RPG gamified productivity with SQLite
  [N]  many more...         - github.com/aaditya-dakhore?tab=repositories`
        break

      case 'skills':
        output = `Core Stack:
  • Languages: Python, Java, C++, JavaScript, HTML/CSS, Bash
  • Security: CCNA: ITN, HTB Junior Analyst Track, Wireshark, Nmap, Burp Suite
  • Tools: Git/GitHub, Flask, Firebase, Android SDK, Packet Tracer
  • Platforms: Linux, Android, Windows`
        break

      case 'resume':
      case 'cv':
        output = 'Opening /resume.pdf...'
        window.open('/resume.pdf', '_blank', 'noopener,noreferrer')
        break

      case 'contact':
        output = 'Email: aaditya.dakhore.work@gmail.com | Location: Nagpur, MH, IN'
        break

      case 'theme':
        onToggleTheme?.()
        output = '[OK] Theme toggled.'
        break

      case 'clear':
        setLines([])
        setUserInput('')
        return

      case 'exit':
      case 'quit':
        finish()
        return

      default:
        output = `Command not recognized: '${cmd}'. Type "help" to see available commands.`
        break
    }

    setLines((prev) => [...prev, { cmd: trimmed, out: output }])
    setUserInput('')
  }

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(userInput)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const trimmed = userInput.trim().toLowerCase()
      if (trimmed) {
        const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(trimmed))
        if (match) setUserInput(match)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(nextIdx)
        setUserInput(history[nextIdx] || '')
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1
        if (nextIdx >= history.length) {
          setHistoryIndex(-1)
          setUserInput('')
        } else {
          setHistoryIndex(nextIdx)
          setUserInput(history[nextIdx] || '')
        }
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      onClick={finish}
      className={`fixed inset-0 z-terminal flex items-center justify-center p-4 transition-opacity duration-300 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.76)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 'var(--z-terminal)'
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Terminal"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl transition-all"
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
            <button
              type="button"
              className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={finish}
              aria-label="Close terminal"
              title="Close Terminal (ESC)"
            />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>
          <span
            className="text-xs tracking-wider font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            bash — aaditya@portfolio:~ [v2.5]
          </span>
          <div className="flex items-center gap-2">
            {!isInteractive && (
              <button
                type="button"
                onClick={() => setIsInteractive(true)}
                className="text-[11px] px-2 py-0.5 rounded cursor-pointer transition-colors font-bold"
                style={{
                  color: 'var(--cobalt)',
                  border: '1px solid var(--cobalt-border)',
                  backgroundColor: 'var(--cobalt-dim)'
                }}
              >
                Interactive [CLI]
              </button>
            )}
            <button
              type="button"
              onClick={finish}
              className="text-xs px-2 py-0.5 rounded cursor-pointer transition-colors"
              style={{
                color: 'var(--text-muted)',
                border: '1px solid var(--terminal-border)'
              }}
            >
              [ESC]
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div
          ref={terminalBodyRef}
          onClick={() => inputRef.current?.focus()}
          className="p-5 text-sm leading-relaxed overflow-y-auto max-h-[70vh] cursor-text"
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
                className="mt-1 pl-4 text-xs md:text-sm font-normal whitespace-pre-wrap leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.out}
              </div>
            </div>
          ))}

          {/* Typing sequence prompt if still running intro */}
          {!isInteractive && currentPrompt && (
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
          )}

          {/* Interactive Input Form */}
          {isInteractive && (
            <div className="flex items-center gap-2 mt-2">
              <span className="font-semibold" style={{ color: 'var(--cobalt)' }}>
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                aria-label="Terminal command input"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="type 'help'..."
                className="flex-1 bg-transparent border-none outline-none font-mono text-sm"
                style={{ color: 'var(--terminal-text)' }}
                autoComplete="off"
                spellCheck="false"
              />
              <span
                className="inline-block w-2 h-4 terminal-blink"
                style={{ backgroundColor: 'var(--orange)' }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Terminal
