import React, { useEffect } from 'react'

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    // Lock body scroll while modal is open
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[300] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.72)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Aaditya Dakhore Resume"
    >
      {/* Modal Dialog Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl my-auto animate-in fade-in zoom-in-95 duration-200"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          color: 'var(--text)',
        }}
      >
        {/* Top Control Bar */}
        <div
          className="flex items-center justify-between px-5 py-3.5 border-b select-none shrink-0"
          style={{
            backgroundColor: 'var(--surface-raised)',
            borderColor: 'var(--border)',
          }}
        >
          {/* Left Title / Badge */}
          <div className="flex items-center gap-2.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: 'var(--orange)' }}
            />
            <span
              className="text-xs font-mono font-bold tracking-widest uppercase"
              style={{ color: 'var(--text)' }}
            >
              Curriculum Vitae · Aaditya Dakhore
            </span>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Open in New Tab */}
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-medium transition-colors"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
              title="Open full resume in a new tab"
            >
              <span>New Tab</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>

            {/* Print / Save PDF */}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--cobalt-dim)',
                border: '1px solid var(--cobalt-border)',
                color: 'var(--cobalt)',
              }}
              title="Print or Save as PDF"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Print / PDF</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition-colors"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Close resume modal"
              title="Close (ESC)"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Resume Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 font-sans">
          {/* Header */}
          <div className="border-b pb-6" style={{ borderColor: 'var(--cobalt)' }}>
            <h1
              className="text-3xl sm:text-4xl font-black tracking-tight mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              AADITYA DAKHORE
            </h1>
            <p
              className="text-xs sm:text-sm font-mono font-semibold tracking-wide mb-4"
              style={{ color: 'var(--cobalt)' }}
            >
              B.Tech CSE · Cybersecurity & Software Engineering Student
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
              <span>📍 Nagpur, Maharashtra, India</span>
              <span>·</span>
              <a href="mailto:aadidakhore17@gmail.com" className="hover:underline" style={{ color: 'var(--cobalt)' }}>
                aadidakhore17@gmail.com
              </a>
              <span>·</span>
              <a href="tel:+919766871022" className="hover:underline">
                +91 97668 71022
              </a>
              <span>·</span>
              <a href="https://linkedin.com/in/aaditya-dakhore" target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn ↗
              </a>
              <span>·</span>
              <a href="https://github.com/aaditya-dakhore" target="_blank" rel="noopener noreferrer" className="hover:underline">
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Profile */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
                [01]
              </span>
              <h2 className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Profile Summary
              </h2>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Computer Science student with hands-on experience in Python, Flask, REST APIs, Linux, and Android development.
              Currently pursuing practical cybersecurity training through HTB Academy's Junior Cybersecurity Analyst path.
              Seeking an internship where I can contribute to backend development, security operations, and cloud-based systems
              while continuing to grow as a software engineer.
            </p>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
                [02]
              </span>
              <h2 className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Education
              </h2>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <div className="font-bold text-sm sm:text-base">B.Tech – Computer Science & Engineering</div>
                  <div className="text-xs font-mono" style={{ color: 'var(--cobalt)' }}>
                    Teerthankar Mahaveer University · CGPA: 7.2 / 10.0
                  </div>
                </div>
                <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  2024 – 2027
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <div className="font-bold text-sm sm:text-base">Diploma – Computer Engineering</div>
                  <div className="text-xs font-mono" style={{ color: 'var(--cobalt)' }}>
                    Government Polytechnic, Murtizapur · Distinction Awarded
                  </div>
                </div>
                <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  2021 – 2024
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
                [03]
              </span>
              <h2 className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Technical Skills
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                className="p-3.5 rounded-lg border text-xs"
                style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--border)' }}
              >
                <div className="font-mono font-bold text-[11px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--cobalt)' }}>
                  Languages & Tools
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  Python, Bash, Linux, Git, Flask, Firebase, Android (Java/XML)
                </div>
              </div>

              <div
                className="p-3.5 rounded-lg border text-xs"
                style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--border)' }}
              >
                <div className="font-mono font-bold text-[11px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--cobalt)' }}>
                  Cybersecurity
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  HTB Academy (Junior Cybersecurity Analyst Path - Active), Linux Fundamentals, Cisco CCNA: ITN Certified
                </div>
              </div>

              <div
                className="p-3.5 rounded-lg border text-xs"
                style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--border)' }}
              >
                <div className="font-mono font-bold text-[11px] uppercase tracking-wider mb-1.5" style={{ color: 'var(--cobalt)' }}>
                  Engineering Concepts
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  Computer Networking, REST APIs, SIEM basics, Android App Security & Lifecycle Testing
                </div>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
                [04]
              </span>
              <h2 className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Selected Projects
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm sm:text-base">TrueCheck – Barcode Ingredient Analysis App</span>
                  <a
                    href="https://github.com/rookie17/TrueCheck-backend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono hover:underline"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    GitHub ↗
                  </a>
                </div>
                <div className="text-xs font-mono mb-2" style={{ color: 'var(--text-muted)' }}>
                  Flask · OpenFoodFacts API · Groq API · Firebase
                </div>
                <ul className="text-xs leading-relaxed space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
                  <li>Built application backend that scans product barcodes and retrieves structured ingredient taxonomy via OpenFoodFacts API.</li>
                  <li>Integrated Groq API for rapid LLM-powered nutritional analysis, generating ingredient health flags and overall product score.</li>
                  <li>Architected custom ingredients profile database with structured fields (category, processing level, health warnings).</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm sm:text-base">tux-pet-js – Desktop Interactive Mascot</span>
                  <a
                    href="https://github.com/aaditya-dakhore/tux-pet-js"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono hover:underline"
                    style={{ color: 'var(--cobalt)' }}
                  >
                    GitHub ↗
                  </a>
                </div>
                <div className="text-xs font-mono mb-2" style={{ color: 'var(--text-muted)' }}>
                  JavaScript · C++ · DOM Animation · Physics
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Extended desktop mascot companion featuring Tux the Linux penguin with cursor-reactive velocity vectors and boundary physics.
                </p>
              </div>

              <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm sm:text-base">Smart Food Shopping App – Capstone Project</span>
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>Team Lead</span>
                </div>
                <div className="text-xs font-mono mb-2" style={{ color: 'var(--text-muted)' }}>
                  Android · Java · IoT Hardware Authentication
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Led development team integrating native Android mobile architecture with IoT hardware authentication for smart delivery and contactless locker unlocking.
                </p>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
                [05]
              </span>
              <h2 className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Work Experience
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <div className="font-bold text-sm sm:text-base">Android Development Intern</div>
                  <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    Mountreach Solution Pvt. Ltd. · 2023
                  </div>
                </div>
                <ul className="text-xs leading-relaxed space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
                  <li>Resolved Android application bugs reported by student users, reducing error recurrence across target devices.</li>
                  <li>Developed and improved UI components for smoother app navigation and more intuitive workflows.</li>
                  <li>Conducted compatibility audits across diverse Android OS versions and hardware screen form factors.</li>
                </ul>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <div className="font-bold text-sm sm:text-base">Intern</div>
                  <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    UEF Edtech Pvt. Ltd. · 2023
                  </div>
                </div>
                <ul className="text-xs leading-relaxed space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
                  <li>Collaborated with engineering peers on technical group projects and software problem-solving tasks.</li>
                  <li>Applied academic computer science fundamentals to industry scenarios during the internship curriculum.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase" style={{ color: 'var(--cobalt)' }}>
                [06]
              </span>
              <h2 className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Achievements & Activities
              </h2>
            </div>
            <ul className="text-xs leading-relaxed space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>Diploma with Distinction:</strong> Awarded by Government Polytechnic, Murtizapur (2021–2024).</li>
              <li><strong>Competitive Athletics:</strong> Runner-up on Chess Team · Winner on Table Tennis Team (2023–24).</li>
              <li><strong>Cybersecurity Labs:</strong> Actively completing the Hack The Box Junior Cybersecurity Analyst curriculum and laboratory challenges.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeModal
